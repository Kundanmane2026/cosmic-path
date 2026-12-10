import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { NotesBox, PageHeader } from "@/components/ui.jsx";
import { localized, useLang } from "@/lib/i18n.js";
import { findLesson, lessonsOf } from "@/lib/lessons.js";
import { actions, useStore } from "@/lib/store.js";
import NotFound from "@/pages/NotFound.jsx";

export default function Lesson() {
  const { slug } = useParams();
  const { t, lang } = useLang();
  const { done } = useStore();
  const lesson = findLesson(slug);
  if (!lesson) return <NotFound />;

  const siblings = lessonsOf(lesson.module);
  const next = siblings[siblings.indexOf(lesson) + 1];
  const translated = lang === "en" || Boolean(lesson[`content_${lang}`]);
  const isDone = Boolean(done[slug]);

  return (
    <article className="mx-auto max-w-3xl">
      <Link to={`/path/${lesson.module}`} className="mb-4 inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{t("lesson.toPath")}</Link>
      <p className="mb-2 text-sm text-primary">{t(`sciences.${lesson.module}.name`)} · {t("common.level")} {lesson.level} · {lesson.minutes} {t("common.minutes")}</p>
      <PageHeader title={localized(lesson, "title", lang)} subtitle={localized(lesson, "summary", lang)} />
      <div className="hairline mb-7" />
      {!translated && <p className="mb-6 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3">{t("common.englishOnly")}</p>}
      <div className="prose-lesson" lang={translated ? lang : "en"}>
        {/* The page title is the h1, so a lesson's own headings start at h2. */}
        <ReactMarkdown components={{ h1: "h2" }}>{localized(lesson, "content", lang)}</ReactMarkdown>
      </div>

      <NotesBox id={`lesson-${slug}`} />

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => actions.setLessonDone(slug, !isDone)} aria-pressed={isDone} className={isDone ? "btn-outline border-primary/50 text-primary" : "btn-primary"}>
          {isDone && <Check className="h-4 w-4" aria-hidden="true" />}{isDone ? t("lesson.completed") : t("lesson.complete")}
        </button>
        {next
          ? <Link to={`/lesson/${next.slug}`} className="btn-outline">{t("lesson.next")}: {localized(next, "title", lang)}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link>
          : <Link to={`/quiz/${lesson.module}`} className="btn-outline">{t("path.finalQuiz")}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link>}
      </div>
    </article>
  );
}
