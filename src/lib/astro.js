// The calculation engine behind the birth chart tool. Everything runs in the visitor's browser.
// Positions come from astronomy-engine (MIT). tests/astro.test.js checks them against Swiss Ephemeris.
import * as A from "astronomy-engine";

const DEG = Math.PI / 180;
const DAY = 86400000;
export const norm = (x) => ((x % 360) + 360) % 360;

export const WESTERN_BODIES = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto", "rahu", "ketu"];
export const VEDIC_BODIES = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "rahu", "ketu"];

// Ruling planet of each sign, Aries first.
export const CLASSICAL_RULERS = ["mars", "venus", "mercury", "moon", "sun", "mercury", "venus", "mars", "jupiter", "saturn", "saturn", "jupiter"];

// Vimshottari order and length in years.
const DASHA = [["ketu", 7], ["venus", 20], ["sun", 6], ["moon", 10], ["mars", 7], ["rahu", 18], ["jupiter", 16], ["saturn", 19], ["mercury", 17]];
const YEAR_MS = 365.25 * DAY;
const NAK = 360 / 27;

// Exaltation signs (0 = Aries); debilitation is the opposite sign. Nodes are left out: schools disagree.
const EXALT = { sun: 0, moon: 1, mars: 9, mercury: 5, jupiter: 3, venus: 11, saturn: 6 };

// ---------- time ----------

/** Offset of an IANA zone from UTC, in ms, at a given instant. Includes historical changes. */
function zoneOffset(utcMs, tz) {
  const parts = {};
  for (const p of new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric",
  }).formatToParts(new Date(utcMs))) parts[p.type] = Number(p.value);
  return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second) - Math.floor(utcMs / 1000) * 1000;
}

/** A clock time at a place, as a UTC Date. */
export function localToUtc({ year, month, day, hour, minute }, tz) {
  const wall = Date.UTC(year, month - 1, day, hour, minute);
  let utc = wall - zoneOffset(wall, tz);
  utc = wall - zoneOffset(utc, tz);
  return new Date(utc);
}

// ---------- positions ----------

const centuries = (time) => time.tt / 36525;

/** Nutation in longitude, degrees (main terms, better than 0.5 arcsecond). */
function nutationLon(T) {
  const om = (125.04452 - 1934.136261 * T) * DEG;
  const L = (280.4665 + 36000.7698 * T) * DEG;
  const l = (218.3165 + 481267.8813 * T) * DEG;
  return (-17.2 * Math.sin(om) - 1.32 * Math.sin(2 * L) - 0.23 * Math.sin(2 * l) + 0.21 * Math.sin(2 * om)) / 3600;
}

/** Lahiri (Chitrapaksha) ayanamsa, mean, in degrees. */
export function lahiri(date) {
  const T = centuries(A.MakeTime(date));
  return 23.857092 + (5028.796195 * T + 1.1054348 * T * T) / 3600;
}

const BODY = {
  mercury: A.Body.Mercury, venus: A.Body.Venus, mars: A.Body.Mars, jupiter: A.Body.Jupiter, saturn: A.Body.Saturn,
  uranus: A.Body.Uranus, neptune: A.Body.Neptune, pluto: A.Body.Pluto,
};

/** Tropical longitude of a body, true equinox of date, in degrees. */
export function tropicalLon(id, date) {
  const time = A.MakeTime(date);
  const T = centuries(time);
  if (id === "sun") return norm(A.SunPosition(time).elon);
  if (id === "moon") return norm(A.EclipticGeoMoon(time).lon);
  if (id === "rahu" || id === "ketu") {
    // Mean lunar node, the traditional choice.
    const node = 125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + (T * T * T) / 467441 + nutationLon(T);
    return norm(id === "rahu" ? node : node + 180);
  }
  const eqj = A.GeoVector(BODY[id], time, true);
  const ecl = A.RotateVector(A.Rotation_EQJ_ECT(time), eqj);
  return norm(Math.atan2(ecl.y, ecl.x) / DEG);
}

function isRetro(id, date) {
  if (id === "sun" || id === "moon" || id === "rahu" || id === "ketu") return false;
  const before = tropicalLon(id, new Date(date.getTime() - DAY / 8));
  const after = tropicalLon(id, new Date(date.getTime() + DAY / 8));
  return norm(after - before + 180) - 180 < 0;
}

/** Tropical ascendant and midheaven. */
export function angles(date, lat, lon) {
  const time = A.MakeTime(date);
  const T = centuries(time);
  const eps = (23.4392911 - 0.0130042 * T + (9.2 / 3600) * Math.cos((125.04452 - 1934.136261 * T) * DEG)) * DEG;
  const ramc = norm(A.SiderealTime(time) * 15 + lon) * DEG;
  const phi = lat * DEG;
  const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) / DEG;
  const mc = Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps)) / DEG;
  return { asc: norm(asc), mc: norm(mc) };
}

const signOf = (lon) => Math.floor(norm(lon) / 30);
const houseFrom = (sign, ascSign) => ((sign - ascSign + 12) % 12) + 1;

export function nakshatraOf(sidLon) {
  const x = norm(sidLon) / NAK;
  const index = Math.floor(x);
  return { index, pada: Math.floor((x - index) * 4) + 1, lord: DASHA[index % 9][0] };
}

/** Navamsa (D9) sign: nine equal parts per sign, counted continuously from Aries. */
export const navamsaSign = (sidLon) => Math.floor(norm(sidLon) / (30 / 9)) % 12;

function dignity(id, sign) {
  if (EXALT[id] === sign) return "exalted";
  if (EXALT[id] !== undefined && (EXALT[id] + 6) % 12 === sign) return "debilitated";
  if (CLASSICAL_RULERS[sign] === id) return "own";
  return null;
}

/** 120 years of Vimshottari periods from birth, each with its nine sub-periods. */
export function vimshottari(moonSidLon, birth) {
  const x = norm(moonSidLon) / NAK;
  const first = Math.floor(x) % 9;
  let start = birth.getTime() - (x - Math.floor(x)) * DASHA[first][1] * YEAR_MS;
  const list = [];
  for (let i = 0; i < 9; i++) {
    const [lord, years] = DASHA[(first + i) % 9];
    const end = start + years * YEAR_MS;
    const sub = [];
    let s = start;
    for (let j = 0; j < 9; j++) {
      const [subLord, subYears] = DASHA[(first + i + j) % 9];
      const e = s + ((years * subYears) / 120) * YEAR_MS;
      if (e > birth.getTime()) sub.push({ lord: subLord, start: new Date(Math.max(s, birth.getTime())), end: new Date(e) });
      s = e;
    }
    list.push({ lord, start: new Date(Math.max(start, birth.getTime())), end: new Date(end), sub });
    start = end;
  }
  return list;
}

const ASPECTS = [["conjunction", 0, 8], ["sextile", 60, 5], ["square", 90, 7], ["trine", 120, 7], ["opposition", 180, 8]];

export function aspectsOf(bodies) {
  const found = [];
  const list = bodies.filter((b) => b.id !== "rahu" && b.id !== "ketu");
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const d = norm(list[i].lon - list[j].lon);
      const sep = d > 180 ? 360 - d : d;
      for (const [type, angle, orb] of ASPECTS) {
        const off = Math.abs(sep - angle);
        if (off <= orb) found.push({ a: list[i].id, b: list[j].id, type, orb: off });
      }
    }
  }
  return found.sort((p, q) => p.orb - q.orb);
}

/**
 * The whole reading.
 * birth: { year, month, day, hour, minute, timeKnown, lat, lon, tz }
 * With timeKnown false the chart is cast for noon, and everything that needs an exact
 * time (ascendant, houses, dasha dates) is left out.
 */
export function computeChart(birth) {
  const timeKnown = birth.timeKnown !== false;
  const clock = timeKnown ? birth : { ...birth, hour: 12, minute: 0 };
  const utc = localToUtc(clock, birth.tz);
  const ayan = lahiri(utc);
  const nut = nutationLon(centuries(A.MakeTime(utc)));
  const toSid = (lon) => norm(lon - nut - ayan);

  const ang = timeKnown ? angles(utc, birth.lat, birth.lon) : null;
  const ascSign = ang ? signOf(ang.asc) : null;
  const western = {
    asc: ang?.asc ?? null,
    mc: ang?.mc ?? null,
    bodies: WESTERN_BODIES.map((id) => {
      const lon = tropicalLon(id, utc);
      const sign = signOf(lon);
      return { id, lon, sign, deg: lon % 30, retro: isRetro(id, utc), house: ang ? houseFrom(sign, ascSign) : null };
    }),
  };
  western.aspects = aspectsOf(western.bodies);

  const lagna = ang ? toSid(ang.asc) : null;
  const moonLon = toSid(tropicalLon("moon", utc));
  // With no birth time, houses are counted from the Moon (Chandra lagna).
  const base = lagna !== null ? signOf(lagna) : signOf(moonLon);
  const vedic = {
    lagna,
    lagnaSign: lagna !== null ? signOf(lagna) : null,
    lagnaNakshatra: lagna !== null ? nakshatraOf(lagna) : null,
    baseSign: base,
    d9Lagna: lagna !== null ? navamsaSign(lagna) : null,
    bodies: VEDIC_BODIES.map((id) => {
      const lon = toSid(tropicalLon(id, utc));
      const sign = signOf(lon);
      return { id, lon, sign, deg: lon % 30, retro: isRetro(id, utc), house: houseFrom(sign, base), nakshatra: nakshatraOf(lon), d9: navamsaSign(lon), dignity: dignity(id, sign) };
    }),
    dasha: timeKnown ? vimshottari(moonLon, utc) : null,
  };

  // How close the birth is to a different answer, so the page can say so.
  const edge = (lon) => Math.min(lon % 30, 30 - (lon % 30));
  const warnings = [];
  if (lagna !== null && edge(lagna) < 1) warnings.push("lagnaEdge");
  if (ang && edge(ang.asc) < 1) warnings.push("risingEdge");
  if (ang && Math.abs(birth.lat) > 66) warnings.push("polar");
  if (!timeKnown) {
    // Does the Moon change sign or nakshatra during that calendar day?
    const at = (hour, minute) => toSid(tropicalLon("moon", localToUtc({ ...birth, hour, minute }, birth.tz)));
    const [dawn, dusk] = [at(0, 0), at(23, 59)];
    if (signOf(dawn) !== signOf(dusk)) warnings.push("moonChanges");
    else if (nakshatraOf(dawn).index !== nakshatraOf(dusk).index) warnings.push("nakshatraChanges");
  }

  return { utc, ayan, timeKnown, western, vedic, warnings };
}
