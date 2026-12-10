import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badges, MODULE_ICON, PageHeader, ProgressBar } from "@/components/ui.jsx";
import { LEVEL_QUIZ_IDS } from "@/data/quizzes.js";
import { localized, useLang } from "@/lib/i18n.js";
import { LESSONS, MODULES, lessonsOf } from "@/lib/lessons.js";
import { useStore } from "@/lib/store.js";

export default function Path() {
  const { t, lang } = useLang();
  const { done, quizzes } = useStore();
  const doneCount = LESSONS.filter((l) => done[l.slug]).length;
  const passedPaths = MODULES.filter((m) => quizzes[m]).length;

  // Carry on in the science of the lesson finished last; otherwise begin at the beginning.
  const latest = LESSONS.filter((l) => done[l.slug]).sort((a, b) => done[b.slug] - done[a.slug])[0];
  const next = (latest && lessonsOf(latest.module).find((l) => !done[l.slug])) || LESSONS.find((l) => !done[l.slug]);

  return (
    <>
      <PageHeader title={t("path.title")} subtitle={t("path.subtitle")} />

      <section className="panel rounded-2xl p-5 md:p-6">
        <ProgressBar done={doneCount} total={LESSONS.length} />
        {next ? (
          <Link to={`/lesson/${next.slug}`} className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-border px-4 py-3.5 transition-colors hover:border-primary/60">
            <span>
              <span className="block text-sm text-muted-foreground">{latest ? t("path.nextUp") : t("nav.start")}</span>
              <span className="text-[17px]">{localized(next, "title", lang)}</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          </Link>
        ) : <p className="mt-4 text-primary">{t("path.allDone")}</p>}
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((key) => {
          const Icon = MODULE_ICON[key];
          const items = lessonsOf(key);
          return (
            <Link key={key} to={`/path/${key}`} className="panel flex flex-col rounded-2xl p-5 transition-colors hover:border-primary/50">
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <h2 className="flex-1 font-heading text-2xl leading-tight">{t(`sciences.${key}.name`)}</h2>
                {quizzes[key] && <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" role="img" aria-label={t("path.passed")} />}
              </div>
              <p className="mb-5 mt-2 leading-relaxed text-muted-foreground">{t(`sciences.${key}.desc`)}</p>
              <div className="mt-auto"><ProgressBar done={items.filter((l) => done[l.slug]).length} total={items.length} /></div>
            </Link>
          );
        })}
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-3xl font-light">{t("path.levelQuizzes")}</h2>
        <p className="mt-1 text-muted-foreground">{t("path.levelQuizzesSub")}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {LEVEL_QUIZ_IDS.map((id, i) => (
            <li key={id}>
              <Link to={`/quiz/${id}`} className="panel flex h-full items-center justify-between gap-2 rounded-xl px-4 py-3.5 hover:border-primary/50">
                <span><span className="block text-sm text-muted-foreground">{t("common.level")} {i + 1}</span>{t(`levels.l${i + 1}.name`)}</span>
                {quizzes[id] ? <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" role="img" aria-label={t("path.passed")} /> : <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 font-heading text-3xl font-light">{t("path.badges")}</h2>
        <Badges lessons={doneCount} paths={passedPaths} />
      </section>
    </>
  );
}
