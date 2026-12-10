import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, CheckCircle2, ChevronRight } from "lucide-react";
import { PageHeader, ProgressBar } from "@/components/ui.jsx";
import { localized, useLang } from "@/lib/i18n.js";
import { LEVELS, MODULES, lessonsOf } from "@/lib/lessons.js";
import { useStore } from "@/lib/store.js";
import NotFound from "@/pages/NotFound.jsx";

export default function PathModule() {
  const { module } = useParams();
  const { t, lang } = useLang();
  const { done, quizzes } = useStore();
  if (!MODULES.includes(module)) return <NotFound />;
  const lessons = lessonsOf(module);

  return (
    <>
      <Link to="/path" className="mb-4 inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{t("nav.path")}</Link>
      <PageHeader title={t(`sciences.${module}.name`)} subtitle={t(`sciences.${module}.desc`)} />
      <div className="panel mb-5 rounded-2xl p-5"><ProgressBar done={lessons.filter((l) => done[l.slug]).length} total={lessons.length} /></div>

      <div className="space-y-4">
        {LEVELS.map((level) => {
          const items = lessons.filter((l) => l.level === level);
          if (!items.length) return null;
          return (
            <section key={level} className="panel rounded-2xl p-5 md:p-6">
              <header className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 text-primary">{level}</span>
                <h2 className="font-heading text-2xl">{t(`levels.l${level}.name`)}</h2>
              </header>
              <ul className="mt-2 divide-y divide-border/60">
                {items.map((lesson) => (
                  <li key={lesson.slug}>
                    <Link to={`/lesson/${lesson.slug}`} className="flex min-h-14 items-center gap-3 py-2.5 hover:text-primary">
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${done[lesson.slug] ? "border-primary/60 bg-primary/15 text-primary" : "border-border"}`}>
                        {done[lesson.slug] && <Check className="h-3.5 w-3.5" role="img" aria-label={t("lesson.completed")} />}
                      </span>
                      <span className="flex-1 text-[17px] leading-snug">{localized(lesson, "title", lang)}</span>
                      <span className="hidden whitespace-nowrap text-sm text-muted-foreground sm:block">{lesson.minutes} {t("common.minutes")}</span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <section className="panel mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 md:p-6">
        <div>
          <h2 className="font-heading text-2xl">{t("path.finalQuiz")}</h2>
          <p className="mt-1 text-muted-foreground">{t("path.finalQuizSub")}</p>
        </div>
        <Link to={`/quiz/${module}`} className={quizzes[module] ? "btn-outline" : "btn-primary"}>
          {quizzes[module] ? <><CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />{t("path.passed")}</> : t("path.startQuiz")}
        </Link>
      </section>
    </>
  );
}
