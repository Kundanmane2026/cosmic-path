import { useMemo, useState } from "react";
import { BODY_GLYPHS, Kundli, SIGN_GLYPHS, Wheel } from "@/components/Zodiac.jsx";
import PlacePicker from "@/components/PlacePicker.jsx";
import { DateFields, NotesBox, PageHeader, emptyDate, toDateParts } from "@/components/ui.jsx";
import { CLASSICAL_RULERS, computeChart } from "@/lib/astro.js";
import { isRealDate } from "@/lib/dates.js";
import { useLang } from "@/lib/i18n.js";
import { placeLabel } from "@/lib/places.js";
import { actions, useStore } from "@/lib/store.js";

const pad = (n) => String(n).padStart(2, "0");
const degrees = (deg) => `${Math.floor(deg)}°${pad(Math.floor((deg % 1) * 60))}′`;

/** A saved birth that can still be charted, or null if it is damaged. */
function chartFor(birth) {
  try {
    if (!birth || !isRealDate(birth.year, birth.month, birth.day)) return null;
    const { lat, lon, tz } = birth.place;
    if (![lat, lon].every(Number.isFinite)) return null;
    if (birth.timeKnown && ![birth.hour, birth.minute].every(Number.isInteger)) return null;
    return computeChart({ ...birth, lat, lon, tz });
  } catch {
    return null;
  }
}

export default function BirthChart() {
  const { t } = useLang();
  const { birth } = useStore();
  const [editing, setEditing] = useState(false);
  const [view, setView] = useState("vedic");
  const chart = useMemo(() => chartFor(birth), [birth]);

  return (
    <>
      <PageHeader title={t("tools.chart")} subtitle={t("tools.chartDesc")} />
      {!chart || editing
        ? <BirthForm saved={chart ? birth : null} onSave={(b) => { actions.saveBirth(b); setEditing(false); window.scrollTo({ top: 0 }); }} />
        : <Summary birth={birth} chart={chart} onEdit={() => setEditing(true)} />}

      {chart && !editing && (
        <>
          <div role="group" aria-label={t("tools.chart")} className="my-6 grid grid-cols-2 gap-1 rounded-full border border-border bg-black/20 p-1 sm:inline-grid">
            {["vedic", "western"].map((id) => (
              <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)} className={`min-h-11 rounded-full px-6 text-[15px] transition-colors ${view === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{t(`chart.${id}`)}</button>
            ))}
          </div>
          {view === "vedic" ? <Vedic chart={chart} /> : <Western chart={chart} />}
          <details className="panel mt-6 rounded-2xl p-5">
            <summary className="cursor-pointer font-heading text-xl">{t("chart.houses")}</summary>
            <ol className="mt-3 grid list-inside list-decimal gap-x-6 gap-y-2 leading-relaxed sm:grid-cols-2">{t("houseMeanings").map((m) => <li key={m}>{m}</li>)}</ol>
          </details>
          <NotesBox id={`chart-${view}`} />
        </>
      )}
    </>
  );
}

// ---------- the form ----------

function BirthForm({ saved, onSave }) {
  const { t } = useLang();
  const savedPlace = saved?.place;
  const [name, setName] = useState(saved?.name || "");
  const [date, setDate] = useState(saved ? { day: String(saved.day), month: String(saved.month), year: String(saved.year) } : emptyDate);
  const [time, setTime] = useState(saved?.timeKnown ? `${pad(saved.hour)}:${pad(saved.minute)}` : "");
  const [timeKnown, setTimeKnown] = useState(saved?.timeKnown !== false);
  const [place, setPlace] = useState(savedPlace && !savedPlace.manual ? savedPlace : null);
  const [manual, setManual] = useState(Boolean(savedPlace?.manual));
  const [lat, setLat] = useState(savedPlace?.manual ? String(savedPlace.lat) : "");
  const [lon, setLon] = useState(savedPlace?.manual ? String(savedPlace.lon) : "");
  const [tz, setTz] = useState(savedPlace?.manual ? savedPlace.tz : "Asia/Kolkata");
  const [errors, setErrors] = useState({});

  function submit(event) {
    event.preventDefault();
    const d = toDateParts(date);
    const [hour, minute] = time.split(":").map(Number);
    const found = {};
    if (!isRealDate(d.year, d.month, d.day)) found.date = "form.badDate";
    if (timeKnown && !/^\d{2}:\d{2}/.test(time)) found.time = "form.badTime";
    let where = place;
    if (manual) {
      const a = Number(lat.replace(",", "."));
      const b = Number(lon.replace(",", "."));
      if (!lat.trim() || !lon.trim() || !(Math.abs(a) <= 66) || !(Math.abs(b) <= 180)) found.place = "form.badCoords";
      where = { name: `${a}, ${b}`, lat: a, lon: b, tz, manual: true };
    } else if (!place) found.place = "form.badPlace";
    setErrors(found);
    if (Object.keys(found).length) return;
    const { key, ...savedWhere } = where;
    onSave({ name: name.trim(), ...d, timeKnown, hour: timeKnown ? hour : null, minute: timeKnown ? minute : null, place: savedWhere });
  }

  return (
    <form onSubmit={submit} noValidate className="panel rounded-2xl p-5 md:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block min-w-0">
          <span className="label">{t("form.name")}</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("common.namePlaceholder")} autoComplete="name" maxLength={80} className="field" />
        </label>
        <DateFields value={date} onChange={setDate} invalid={Boolean(errors.date)} />
        <div className="min-w-0">
          <label className="block">
            <span className="label">{t("form.time")}</span>
            <input type="time" value={time} disabled={!timeKnown} onChange={(e) => setTime(e.target.value)} aria-invalid={Boolean(errors.time)} className="field disabled:opacity-40" />
          </label>
          <label className="mt-1 flex min-h-11 items-center gap-3">
            <input type="checkbox" checked={!timeKnown} onChange={(e) => setTimeKnown(!e.target.checked)} className="h-5 w-5 accent-[hsl(42_68%_64%)]" />{t("form.timeUnknown")}
          </label>
        </div>
        <div className="min-w-0">
          {manual ? (
            <div className="grid grid-cols-2 gap-2">
              <label className="min-w-0"><span className="label">{t("form.lat")}</span><input value={lat} onChange={(e) => setLat(e.target.value)} placeholder="19.07" aria-invalid={Boolean(errors.place)} className="field" /></label>
              <label className="min-w-0"><span className="label">{t("form.lon")}</span><input value={lon} onChange={(e) => setLon(e.target.value)} placeholder="72.88" aria-invalid={Boolean(errors.place)} className="field" /></label>
              <label className="col-span-2 min-w-0"><span className="label">{t("form.tz")}</span><TimeZoneSelect value={tz} onChange={setTz} /></label>
            </div>
          ) : <PlacePicker value={place} onChange={setPlace} invalid={Boolean(errors.place)} />}
          <label className="mt-1 flex min-h-11 items-center gap-3">
            <input type="checkbox" checked={manual} onChange={(e) => setManual(e.target.checked)} className="h-5 w-5 accent-[hsl(42_68%_64%)]" />{t("form.manual")}
          </label>
        </div>
      </div>
      <button type="submit" className="btn-primary mt-4 min-h-12 px-7 text-base">{t("chart.build")}</button>
      <div role="alert" className="text-destructive">{Object.values(errors).map((key) => <p key={key} className="mt-3">{t(key)}</p>)}</div>
      <p className="mt-4 text-sm text-muted-foreground">{t("chart.private")}</p>
    </form>
  );
}

function TimeZoneSelect({ value, onChange }) {
  const zones = useMemo(() => {
    const list = typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : [];
    return [...new Set(["Asia/Kolkata", value, ...list.filter((z) => z !== "Asia/Calcutta")])];
  }, [value]);
  return <select value={value} onChange={(e) => onChange(e.target.value)} className="field">{zones.map((z) => <option key={z} value={z}>{z.replaceAll("_", " ")}</option>)}</select>;
}

function Summary({ birth, chart, onEdit }) {
  const { t, lang, formatDate } = useLang();
  const day = formatDate(new Date(Date.UTC(birth.year, birth.month - 1, birth.day)), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <section className="panel flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
      <div className="min-w-0">
        {birth.name && <p className="font-heading text-2xl">{birth.name}</p>}
        <p>{day}{birth.timeKnown ? `, ${pad(birth.hour)}:${pad(birth.minute)}` : ""} · {birth.place.manual ? birth.place.name : placeLabel(birth.place, lang)}</p>
        {chart.timeKnown && <p className="text-sm text-muted-foreground">{t("chart.gmt")}: {chart.utc.toISOString().slice(0, 16).replace("T", " ")}</p>}
      </div>
      <button type="button" onClick={onEdit} className="btn-outline">{t("chart.edit")}</button>
    </section>
  );
}

// ---------- results ----------

function Notice({ children }) {
  return <p className="mb-4 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 leading-relaxed">{children}</p>;
}

function Card({ label, value, sub, children }) {
  return (
    <section className="panel rounded-2xl p-5">
      <h2 className="label">{label}</h2>
      <p className="mt-1 font-heading text-3xl leading-tight text-primary">{value}</p>
      {sub && <p className="text-muted-foreground">{sub}</p>}
      {children && <p className="mt-2 leading-relaxed">{children}</p>}
    </section>
  );
}

function Table({ head, rows }) {
  return (
    <div className="panel overflow-x-auto rounded-2xl" tabIndex={0}>
      <table className="data-table">
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, k) => <td key={k} className={k === 0 ? "font-medium" : ""}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

const H2 = ({ children }) => <h2 className="mb-3 mt-8 font-heading text-3xl font-light">{children}</h2>;

function Vedic({ chart }) {
  const { t } = useLang();
  const { vedic, warnings, timeKnown } = chart;
  const sign = (i) => t("signs")[i];
  const nak = (n) => t("nakshatras")[n.index];
  const moon = vedic.bodies.find((b) => b.id === "moon");
  const as = { house: 1, text: t("chart.ascShort"), accent: true };
  const label = (b) => ({ text: t("short")[b.id], retro: b.retro });

  return (
    <>
      {!timeKnown && <Notice>{t("chart.noTime")}</Notice>}
      {["lagnaEdge", "moonChanges", "nakshatraChanges", "polar"].filter((w) => warnings.includes(w)).map((w) => <Notice key={w}>{t(`chart.${w}`)}</Notice>)}

      <div className="grid gap-4 md:grid-cols-3">
        {timeKnown && <Card label={t("chart.lagna")} value={sign(vedic.lagnaSign)} sub={`${degrees(vedic.lagna % 30)} · ${t("chart.lord")}: ${t("planets")[CLASSICAL_RULERS[vedic.lagnaSign]]}`}>{t("signLines")[vedic.lagnaSign]}</Card>}
        <Card label={t("chart.rashi")} value={sign(moon.sign)} sub={`${t("chart.lord")}: ${t("planets")[CLASSICAL_RULERS[moon.sign]]}`}>{t("signLines")[moon.sign]}</Card>
        <Card label={t("chart.nakshatra")} value={nak(moon.nakshatra)} sub={`${timeKnown ? `${t("chart.pada")} ${moon.nakshatra.pada} · ` : ""}${t("chart.lord")}: ${t("planets")[moon.nakshatra.lord]}`} />
      </div>

      <div className={`mt-6 grid gap-6 [&>figure]:min-w-0 ${timeKnown ? "lg:grid-cols-2" : ""}`}>
        <figure>
          <figcaption className="mb-3 text-center font-heading text-2xl">{t(timeKnown ? "chart.lagnaChart" : "chart.moonChart")}</figcaption>
          <Kundli label={t(timeKnown ? "chart.lagnaChart" : "chart.moonChart")} firstSign={vedic.baseSign} items={[...(timeKnown ? [as] : []), ...vedic.bodies.map((b) => ({ house: b.house, ...label(b) }))]} />
        </figure>
        {timeKnown && (
          <figure>
            <figcaption className="mb-3 text-center font-heading text-2xl">{t("chart.navamsa")}</figcaption>
            <Kundli label={t("chart.navamsa")} firstSign={vedic.d9Lagna} items={[as, ...vedic.bodies.map((b) => ({ house: ((b.d9 - vedic.d9Lagna + 12) % 12) + 1, ...label(b) }))]} />
          </figure>
        )}
      </div>

      <H2>{t("chart.planets")}</H2>
      <Table
        head={[t("chart.planet"), t("chart.sign"), t("chart.degree"), `${t("chart.nakshatra")}${timeKnown ? ` (${t("chart.pada")})` : ""}`, t("chart.house"), t("chart.notes")]}
        rows={[
          ...(timeKnown ? [[t("chart.lagna"), sign(vedic.lagnaSign), degrees(vedic.lagna % 30), `${nak(vedic.lagnaNakshatra)} (${vedic.lagnaNakshatra.pada})`, 1, ""]] : []),
          ...vedic.bodies.map((b) => [t("planets")[b.id], sign(b.sign), degrees(b.deg), `${nak(b.nakshatra)}${timeKnown ? ` (${b.nakshatra.pada})` : ""}`, b.house, [b.retro && t("chart.retro"), b.dignity && t(`chart.${b.dignity}`)].filter(Boolean).join(", ")]),
        ]}
      />

      {vedic.dasha && <Dasha dasha={vedic.dasha} />}
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{t("chart.method")} {t("chart.ayanamsa")}: {degrees(chart.ayan)}</p>
    </>
  );
}

function Dasha({ dasha }) {
  const { t, formatDate } = useLang();
  const now = new Date();
  const running = (p) => p.start <= now && now < p.end;
  const current = dasha.find(running);
  const antar = current?.sub.find(running);
  const rows = (list) => list.map((p) => [
    running(p) ? <span key="n" className="text-primary">{t("planets")[p.lord]} <span className="ml-1 rounded-full border border-primary/50 px-2 py-0.5 text-xs">{t("chart.dashaNow")}</span></span> : t("planets")[p.lord],
    formatDate(p.start), formatDate(p.end),
  ]);
  return (
    <>
      <H2>{t("chart.dasha")}</H2>
      {current && <p className="mb-3 text-lg">{t("chart.dashaNow")}: <span className="text-primary">{t("planets")[current.lord]}</span> {t("chart.maha")}{antar && <>, <span className="text-primary">{t("planets")[antar.lord]}</span> {t("chart.antar")}</>}</p>}
      <div className="grid gap-5 [&>div]:min-w-0 lg:grid-cols-2">
        <div>
          <h3 className="mb-2 text-muted-foreground">{t("chart.maha")}</h3>
          <Table head={[t("chart.planet"), t("chart.from"), t("chart.to")]} rows={rows(dasha)} />
        </div>
        {current && (
          <div>
            <h3 className="mb-2 text-muted-foreground">{t("chart.dashaSub")}</h3>
            <Table head={[t("chart.planet"), t("chart.from"), t("chart.to")]} rows={rows(current.sub)} />
          </div>
        )}
      </div>
    </>
  );
}

function Western({ chart }) {
  const { t } = useLang();
  const { western, warnings, timeKnown } = chart;
  const find = (id) => western.bodies.find((b) => b.id === id);
  const sign = (i) => <><span className="font-symbol" aria-hidden="true">{SIGN_GLYPHS[i]}</span> {t("signs")[i]}</>;
  const name = (id) => t("nodes")[id] || t("planets")[id];
  const ascSign = timeKnown ? Math.floor(western.asc / 30) : null;

  return (
    <>
      {!timeKnown && <Notice>{t("chart.noTimeWestern")}</Notice>}
      {["risingEdge", "polar"].filter((w) => warnings.includes(w)).map((w) => <Notice key={w}>{t(`chart.${w}`)}</Notice>)}

      <div className="grid gap-4 md:grid-cols-3">
        <Card label={t("chart.sunSign")} value={sign(find("sun").sign)} sub={degrees(find("sun").deg)}>{t("signLines")[find("sun").sign]}</Card>
        <Card label={t("chart.moonSign")} value={sign(find("moon").sign)} sub={timeKnown ? degrees(find("moon").deg) : null}>{t("signLines")[find("moon").sign]}</Card>
        {timeKnown && <Card label={t("chart.rising")} value={sign(ascSign)} sub={degrees(western.asc % 30)}>{t("signLines")[ascSign]}</Card>}
      </div>

      <div className="mt-6"><Wheel label={t("chart.western")} bodies={western.bodies} asc={western.asc} mc={western.mc} aspects={western.aspects} /></div>

      <H2>{t("chart.planets")}</H2>
      <Table
        head={[t("chart.planet"), t("chart.sign"), t("chart.degree"), ...(timeKnown ? [t("chart.house")] : []), t("chart.notes")]}
        rows={western.bodies.map((b) => [<><span className="font-symbol mr-1 inline-block w-5 text-center text-primary" aria-hidden="true">{BODY_GLYPHS[b.id]}</span>{name(b.id)}</>, sign(b.sign), degrees(b.deg), ...(timeKnown ? [b.house] : []), b.retro ? t("chart.retro") : ""])}
      />

      <H2>{t("chart.aspects")}</H2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {western.aspects.slice(0, 12).map((a) => (
          <li key={a.a + a.b} className="panel flex items-baseline justify-between gap-3 rounded-xl px-4 py-2.5">
            <span>{name(a.a)} <span className="text-primary">{t(`chart.${a.type}`)}</span> {name(a.b)}</span>
            <span className="whitespace-nowrap text-sm text-muted-foreground">{t("chart.orb")} {degrees(a.orb)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-muted-foreground">{t("chart.methodWestern")}</p>
    </>
  );
}
