import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Award, Crown, Flame, Gem, Hand, Hash, House, Moon, Scroll, Sparkles, Star, Sun, Trophy } from "lucide-react";
import { LANGUAGES, useLang } from "@/lib/i18n.js";
import { actions, useStore } from "@/lib/store.js";

export const MODULE_ICON = { western: Moon, vedic: Sun, tarot: Scroll, numerology: Hash, palmistry: Hand, crystals: Gem, vastu: House };

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Cosmic Path` : "Cosmic Path: Zero to Guru";
  }, [title]);
}

export function Logo({ to = "/" }) {
  return (
    <Link to={to} className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40">
        <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
      </span>
      <span className="whitespace-nowrap font-heading text-xl tracking-wide" lang="en">Cosmic Path</span>
    </Link>
  );
}

export function LanguageSwitcher({ compact = false }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t("nav.language")} className="inline-flex items-center gap-0.5 rounded-full border border-border bg-black/20 p-1">
      {LANGUAGES.map((option) => (
        <button
          key={option.id}
          type="button"
          lang={option.id}
          aria-label={option.label}
          aria-pressed={lang === option.id}
          onClick={() => setLang(option.id)}
          className={`min-h-9 min-w-9 rounded-full px-2.5 text-[13px] transition-colors ${lang === option.id ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`}
        >
          {compact ? option.short : option.label}
        </button>
      ))}
    </div>
  );
}

const STARS = Array.from({ length: 70 }, (_, i) => ({ left: (i * 37 + 11) % 100, top: (i * 61 + 7) % 100, size: i % 9 === 0 ? 2.4 : i % 4 === 0 ? 1.6 : 1, delay: (i % 11) * 0.6, opacity: i % 3 === 0 ? 0.7 : 0.4 }));

export function StarField() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {STARS.map((s, i) => (
        <span key={i} className="absolute animate-twinkle rounded-full bg-white" style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, opacity: s.opacity, animationDelay: `${s.delay}s` }} />
      ))}
    </div>
  );
}

export function PageHeader({ title, subtitle }) {
  usePageTitle(title);
  return (
    <header className="mb-7">
      <h1 className="font-heading text-4xl font-light leading-tight md:text-5xl">{title}</h1>
      {subtitle && <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">{subtitle}</p>}
    </header>
  );
}

export function ProgressBar({ done, total }) {
  const { t } = useLang();
  const percent = total ? Math.round((done / total) * 100) : 0;
  return (
    <div>
      <div role="progressbar" aria-label={t("common.progress")} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-primary transition-all duration-700" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{done} / {total} {t("common.lessons")}</p>
    </div>
  );
}

const BADGES = [
  ["first", Sparkles, (lessons) => lessons >= 1], ["five", Star, (lessons) => lessons >= 5], ["seeker", Award, (_, paths) => paths >= 1],
  ["reader", Flame, (_, paths) => paths >= 3], ["practice", Trophy, (_, paths) => paths >= 5], ["guru", Crown, (_, paths) => paths >= 7],
];

export function Badges({ lessons, paths }) {
  const { t } = useLang();
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {BADGES.map(([key, Icon, test]) => {
        const [name, how] = t(`badges.${key}`);
        const earned = test(lessons, paths);
        return (
          <li key={key} className={`flex flex-col items-center gap-1 rounded-xl border px-3 py-3.5 text-center ${earned ? "border-primary/50 bg-primary/5" : "border-border"}`}>
            <Icon className={`h-5 w-5 ${earned ? "text-primary" : "text-muted-foreground/60"}`} aria-hidden="true" />
            <span className={`mt-1 text-sm ${earned ? "text-primary" : "text-foreground/80"}`}>{name}</span>
            <span className="text-xs leading-snug text-muted-foreground">{how}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** A box for the visitor's own words, kept on their device. */
export function NotesBox({ id }) {
  const { t } = useLang();
  const { notes } = useStore();
  return (
    <section className="panel mt-6 rounded-2xl p-5">
      <label htmlFor={`note-${id}`} className="font-heading text-xl">{t("common.notes")}</label>
      <textarea id={`note-${id}`} rows={5} value={notes[id] || ""} onChange={(e) => actions.saveNote(id, e.target.value)} className="field" />
      <p className="mt-2 text-sm text-muted-foreground">{t("common.notesHint")}</p>
    </section>
  );
}

/** Day / month / year boxes. value: { day, month, year } as strings. */
export function DateFields({ value, onChange, invalid }) {
  const { t } = useLang();
  const put = (key) => (e) => onChange({ ...value, [key]: key === "month" ? e.target.value : e.target.value.replace(/\D/g, "").slice(0, key === "year" ? 4 : 2) });
  return (
    <fieldset className="min-w-0">
      <legend className="label">{t("form.date")}</legend>
      <div className="grid grid-cols-[4.2rem_minmax(0,1fr)_5.4rem] gap-2">
        <input aria-label={t("form.day")} placeholder={t("form.day")} inputMode="numeric" autoComplete="bday-day" value={value.day} onChange={put("day")} aria-invalid={invalid} className="field" />
        <select aria-label={t("form.month")} autoComplete="bday-month" value={value.month} onChange={put("month")} aria-invalid={invalid} className="field">
          <option value="">{t("form.month")}</option>
          {t("months").map((name, i) => <option key={i} value={String(i + 1)}>{name}</option>)}
        </select>
        <input aria-label={t("form.year")} placeholder={t("form.year")} inputMode="numeric" autoComplete="bday-year" value={value.year} onChange={put("year")} aria-invalid={invalid} className="field" />
      </div>
    </fieldset>
  );
}

export const emptyDate = { day: "", month: "", year: "" };
export const toDateParts = (d) => ({ year: Number(d.year), month: Number(d.month), day: Number(d.day) });

/** A button that asks once more before doing something that cannot be undone. */
export function ConfirmButton({ label, confirmLabel, doneLabel, onConfirm }) {
  const [step, setStep] = useState(0);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const click = () => {
    clearTimeout(timer.current);
    if (step === 1) {
      onConfirm();
      setStep(2);
    } else {
      setStep(1);
      timer.current = setTimeout(() => setStep(0), 6000);
    }
  };
  return (
    <div aria-live="polite">
      {step === 2 ? <p className="text-primary">{doneLabel}</p> : (
        <button type="button" onClick={click} className={`btn-outline ${step === 1 ? "border-destructive text-destructive hover:border-destructive hover:text-destructive" : ""}`}>{step === 1 ? confirmLabel : label}</button>
      )}
    </div>
  );
}
