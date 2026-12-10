import { useState } from "react";
import { DateFields, NotesBox, PageHeader, emptyDate, toDateParts } from "@/components/ui.jsx";
import { isRealDate } from "@/lib/dates.js";
import { useLang } from "@/lib/i18n.js";
import { expression, lifePath, personalYear } from "@/lib/numerology.js";
import { useStore } from "@/lib/store.js";

export default function Numerology() {
  const { t } = useLang();
  const { birth } = useStore();
  const [name, setName] = useState(birth?.name || "");
  const [date, setDate] = useState(birth ? { day: String(birth.day), month: String(birth.month), year: String(birth.year) } : emptyDate);
  const [result, setResult] = useState(null);
  const [bad, setBad] = useState(false);
  const thisYear = new Date().getFullYear();

  function submit(event) {
    event.preventDefault();
    const d = toDateParts(date);
    const ok = isRealDate(d.year, d.month, d.day);
    setBad(!ok);
    setResult(ok ? { path: lifePath(d), expression: expression(name), year: personalYear(d, thisYear) } : null);
  }

  const cards = result && [
    [t("num.lifePath"), result.path, t("num.lifePathNote")],
    [t("num.expression"), result.expression, t("num.expressionNote")],
    [`${t("num.personalYear")} ${thisYear}`, result.year, t("num.personalYearNote")],
  ];

  return (
    <>
      <PageHeader title={t("tools.numerology")} subtitle={t("tools.numerologyDesc")} />
      <form onSubmit={submit} noValidate className="panel rounded-2xl p-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block min-w-0">
            <span className="label">{t("num.name")}</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("num.nameHint")} maxLength={120} autoComplete="name" className="field" />
          </label>
          <DateFields value={date} onChange={(v) => { setDate(v); setBad(false); }} invalid={bad} />
        </div>
        <button type="submit" className="btn-primary mt-5">{t("num.calc")}</button>
        <p role="alert" className="text-destructive">{bad && <span className="mt-3 block">{t("form.badDate")}</span>}</p>
        <p className="mt-3 text-sm text-muted-foreground">{t("chart.private")}</p>
      </form>

      <div aria-live="polite">
        {cards && (
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {cards.map(([label, value, note]) => (
              <section key={label} className="panel rounded-2xl p-5">
                <h2 className="label">{label}</h2>
                <p className="mt-1 font-heading text-6xl text-primary">{value ?? "–"}</p>
                <p className="mt-2 leading-relaxed">{value ? t("numbers")[value] : t("num.addName")}</p>
                <p className="mt-2 text-sm text-muted-foreground">{note}</p>
              </section>
            ))}
          </div>
        )}
      </div>
      {result && <NotesBox id="numerology" />}
    </>
  );
}
