import { describe, expect, it } from "vitest";
import fixtures from "./swisseph-fixtures.json";
import { angles, computeChart, lahiri, localToUtc, nakshatraOf, navamsaSign, norm, tropicalLon, vimshottari } from "../src/lib/astro.js";
import { isRealDate } from "../src/lib/dates.js";

const gap = (a, b) => Math.abs(norm(a - b + 180) - 180);
const MINUTE = 1 / 60; // one arcminute, in degrees

describe("positions against Swiss Ephemeris (60 charts, 8 cities, 1930-2035)", () => {
  it("tropical longitudes agree to one arcminute", () => {
    for (const f of fixtures) for (const [id, lon] of Object.entries(f.tropical)) {
      expect(gap(tropicalLon(id, new Date(f.utc)), lon), `${id} ${f.utc}`).toBeLessThan(MINUTE);
    }
  });
  it("Lahiri ayanamsa agrees to two arcseconds", () => {
    for (const f of fixtures) expect(Math.abs(lahiri(new Date(f.utc)) - f.ayan), f.utc).toBeLessThan(2 / 3600);
  });
  it("ascendant and midheaven agree to two arcminutes", () => {
    for (const f of fixtures) {
      const a = angles(new Date(f.utc), f.lat, f.lon);
      expect(gap(a.asc, f.asc), `${f.city} ${f.utc}`).toBeLessThan(2 * MINUTE);
      expect(gap(a.mc, f.mc), `${f.city} ${f.utc}`).toBeLessThan(2 * MINUTE);
    }
  });
  it("sidereal positions, lagna and retrograde flags agree", () => {
    for (const f of fixtures) {
      const d = new Date(f.utc);
      const chart = computeChart({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes(), tz: "UTC", lat: f.lat, lon: f.lon });
      expect(gap(chart.vedic.lagna, f.sidAsc), `lagna ${f.utc}`).toBeLessThan(2 * MINUTE);
      for (const b of chart.vedic.bodies) {
        if (b.id === "ketu") continue;
        expect(gap(b.lon, f.sidereal[b.id]), `${b.id} ${f.utc}`).toBeLessThan(MINUTE);
        if (b.id !== "rahu") expect(b.retro, `${b.id} retro ${f.utc}`).toBe(f.retro[b.id]);
      }
    }
  });
});

describe("the mistakes in the old app stay fixed", () => {
  const at = (month, day, hour = 12) => computeChart({ year: 1990, month, day, hour, minute: 0, tz: "Asia/Kolkata", lat: 19.07, lon: 72.88 });
  const body = (chart, id) => chart.western.bodies.find((b) => b.id === id);
  it("early February is Aquarius and early March is Pisces", () => {
    expect(body(at(2, 5), "sun").sign).toBe(10);
    expect(body(at(3, 5), "sun").sign).toBe(11);
  });
  it("a midnight birth is not treated as noon", () => {
    expect(at(6, 15, 0).western.asc).not.toBeCloseTo(at(6, 15, 12).western.asc, 0);
  });
  it("the birth place changes the rising sign", () => {
    const base = { year: 1990, month: 6, day: 15, hour: 8, minute: 0 };
    const mumbai = computeChart({ ...base, tz: "Asia/Kolkata", lat: 19.07, lon: 72.88 });
    const zagreb = computeChart({ ...base, tz: "Europe/Zagreb", lat: 45.81, lon: 15.98 });
    expect(gap(mumbai.western.asc, zagreb.western.asc)).toBeGreaterThan(1);
  });
});

describe("time zones", () => {
  const iso = (t, tz) => localToUtc(t, tz).toISOString();
  it("India is +5:30, and +6:30 during the 1942-45 war time", () => {
    expect(iso({ year: 1990, month: 7, day: 15, hour: 5, minute: 30 }, "Asia/Kolkata")).toBe("1990-07-15T00:00:00.000Z");
    expect(iso({ year: 1943, month: 7, day: 15, hour: 6, minute: 30 }, "Asia/Kolkata")).toBe("1943-07-15T00:00:00.000Z");
  });
  it("Croatia uses summer time in July but not in January", () => {
    expect(iso({ year: 2000, month: 7, day: 1, hour: 2, minute: 0 }, "Europe/Zagreb")).toBe("2000-07-01T00:00:00.000Z");
    expect(iso({ year: 2000, month: 1, day: 1, hour: 1, minute: 0 }, "Europe/Zagreb")).toBe("2000-01-01T00:00:00.000Z");
  });
});

describe("Vedic divisions", () => {
  it("nakshatra and pada", () => {
    expect(nakshatraOf(0)).toEqual({ index: 0, pada: 1, lord: "ketu" });
    expect(nakshatraOf(359.99)).toEqual({ index: 26, pada: 4, lord: "mercury" });
    expect(nakshatraOf(45).index).toBe(3); // 15° Taurus is Rohini
    expect(nakshatraOf(45).lord).toBe("moon");
  });
  it("navamsa starts from the right sign for each element", () => {
    expect([0, 30, 60, 90].map(navamsaSign)).toEqual([0, 9, 6, 3]); // Aries, Capricorn, Libra, Cancer
  });
  it("dasha starts with the nakshatra lord's balance and spans the sequence", () => {
    const birth = new Date(Date.UTC(2000, 0, 1));
    const d = vimshottari(360 / 27 / 2, birth); // halfway through Ashwini: 3.5 years of Ketu left
    expect(d[0].lord).toBe("ketu");
    expect((d[0].end - birth) / (365.25 * 86400000)).toBeCloseTo(3.5, 6);
    expect(d.map((x) => x.lord)).toEqual(["ketu", "venus", "sun", "moon", "mars", "rahu", "jupiter", "saturn", "mercury"]);
    expect(d[1].sub).toHaveLength(9);
    expect(d[1].sub[8].end.getTime()).toBeCloseTo(d[1].end.getTime(), -2);
    expect(d[0].sub[0].start.getTime()).toBe(birth.getTime());
  });
});

describe("input limits", () => {
  it("rejects dates that do not exist", () => {
    expect(isRealDate(2001, 2, 29)).toBe(false);
    expect(isRealDate(2000, 2, 29)).toBe(true);
    expect(isRealDate(1990, 4, 31)).toBe(false);
    expect(isRealDate(1899, 1, 1)).toBe(false);
  });
  it("leaves out time-dependent results when the birth time is unknown", () => {
    const c = computeChart({ year: 1990, month: 7, day: 15, timeKnown: false, tz: "Asia/Kolkata", lat: 19, lon: 73 });
    expect(c.vedic.lagna).toBeNull();
    expect(c.vedic.dasha).toBeNull();
    expect(c.western.asc).toBeNull();
    expect(c.vedic.bodies.find((b) => b.id === "moon").house).toBe(1);
  });
});
