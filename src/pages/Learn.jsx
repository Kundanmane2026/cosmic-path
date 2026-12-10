import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/ui.jsx";
import { localized, useLang } from "@/lib/i18n.js";
import { MODULES, lessonsOf } from "@/lib/lessons.js";
import { useStore } from "@/lib/store.js";

export default function Learn() {
  const { t, lang } = useLang();
  const { done } = useStore();
  return (
    <>
      <PageHeader title={t("learn.title")} subtitle={t("learn.subtitle")} />
      <div className="space-y-10">
        {MODULES.map((module) => (
          <section key={module}>
            <h2 className="mb-3 font-heading text-3xl font-light">{t(`sciences.${module}.name`)}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {lessonsOf(module).map((lesson) => (
                <Link key={lesson.slug} to={`/lesson/${lesson.slug}`} className="panel rounded-xl p-4 transition-colors hover:border-primary/50">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{t("common.level")} {lesson.level}</span>
                    {done[lesson.slug] && <Check className="h-4 w-4 text-primary" role="img" aria-label={t("lesson.completed")} />}
                  </div>
                  <h3 className="mt-1 text-[17px] font-medium leading-snug">{localized(lesson, "title", lang)}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{localized(lesson, "summary", lang)}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
