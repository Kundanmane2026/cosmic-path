import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Compass, ListChecks, Moon } from "lucide-react";
import { ChartOrb } from "@/components/Zodiac.jsx";
import { LanguageSwitcher, Logo, MODULE_ICON, StarField, usePageTitle } from "@/components/ui.jsx";
import { useLang } from "@/lib/i18n.js";

const MODULES = Object.keys(MODULE_ICON);
const H2 = "mt-3 font-heading text-4xl font-light leading-tight md:text-5xl";

export default function Home() {
  const { t } = useLang();
  usePageTitle("");
  return (
    <div className="min-h-screen">
      <a href="#main" className="btn-primary sr-only z-50 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">{t("nav.skip")}</a>
      <StarField />
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 md:px-6">
          <Logo />
          <nav aria-label={t("nav.menu")} className="hidden items-center gap-7 text-sm text-muted-foreground lg:flex">
            <a href="#sciences" className="hover:text-foreground">{t("nav.sciences")}</a>
            <a href="#levels" className="hover:text-foreground">{t("nav.path")}</a>
            <a href="#how" className="hover:text-foreground">{t("nav.how")}</a>
            <Link to="/tools" className="hover:text-foreground">{t("nav.tools")}</Link>
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitcher compact />
            <Link to="/path" className="btn-primary hidden sm:inline-flex">{t("nav.start")}</Link>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 md:grid-cols-2 md:px-6 md:pb-24 md:pt-16">
          <div className="animate-fade-up">
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1 className="mt-4 font-heading text-[2.7rem] font-light leading-[1.08] sm:text-6xl">{t("hero.titleA")} <span className="gold-text block">{t("hero.titleB")}</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{t("hero.sub")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/path" className="btn-primary min-h-12 px-7 text-base">{t("hero.cta1")}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/tools/birth-chart" className="btn-outline min-h-12 px-6 text-base">{t("hero.cta2")}</Link>
            </div>
            <p className="mt-7 text-sm text-muted-foreground">{t("hero.meta")}</p>
          </div>
          <ChartOrb className="mx-auto w-full max-w-xs animate-float md:max-w-md" />
        </section>

        <section id="sciences" className="border-t border-border/50 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="max-w-2xl">
              <p className="eyebrow">{t("sciences.kicker")}</p>
              <h2 className={H2}>{t("sciences.title")}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{t("sciences.sub")}</p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MODULES.map((key) => {
                const Icon = MODULE_ICON[key];
                return (
                  <Link key={key} to={`/path/${key}`} className="panel block rounded-2xl p-6 transition-colors hover:border-primary/50">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/25 bg-primary/5 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <h3 className="mt-4 font-heading text-2xl">{t(`sciences.${key}.name`)}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">{t(`sciences.${key}.desc`)}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section id="levels" className="border-t border-border/50 py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[0.85fr_1.15fr] md:px-6">
            <div>
              <p className="eyebrow">{t("levels.kicker")}</p>
              <h2 className={H2}>{t("levels.title")}</h2>
              <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{t("levels.sub")}</p>
            </div>
            <ol className="space-y-3">
              {[1, 2, 3, 4, 5].map((level) => (
                <li key={level} className="panel flex items-start gap-4 rounded-2xl px-5 py-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 text-primary">{level}</span>
                  <div>
                    <h3 className="font-heading text-xl">{t(`levels.l${level}.name`)}</h3>
                    <p className="leading-relaxed text-muted-foreground">{t(`levels.l${level}.desc`)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="how" className="border-t border-border/50 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <p className="eyebrow">{t("how.kicker")}</p>
            <h2 className={H2}>{t("how.title")}</h2>
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {[["s1", BookOpen], ["s2", Moon], ["s3", Compass], ["s4", ListChecks]].map(([key, Icon]) => (
                <div key={key} className="flex gap-4">
                  <Icon className="mt-1.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading text-2xl">{t(`how.${key}.name`)}</h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{t(`how.${key}.desc`)}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-12 max-w-3xl font-heading text-2xl font-light leading-snug md:text-3xl">{t("how.quote")}</p>
            <p className="mt-3 max-w-2xl text-muted-foreground">{t("how.audience")}</p>
          </div>
        </section>

        <section className="border-t border-border/50 px-4 py-16 text-center md:py-24">
          <h2 className="font-heading text-4xl font-light leading-tight md:text-5xl">{t("closing.title")}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">{t("closing.sub")}</p>
          <Link to="/path" className="btn-primary mt-7 min-h-12 px-8 text-base">{t("closing.cta")}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </section>
      </main>

      <footer className="border-t border-border/50 py-9">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 text-sm text-muted-foreground md:grid-cols-2 md:px-6">
          <div>
            <p className="font-heading text-lg text-foreground">Cosmic Path</p>
            <p>{t("footer.note")} {t("footer.built")}</p>
          </div>
          <div className="md:text-right">
            <p>{t("footer.disclaimer")}</p>
            <Link to="/about" className="text-primary underline-offset-4 hover:underline">{t("nav.about")}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
