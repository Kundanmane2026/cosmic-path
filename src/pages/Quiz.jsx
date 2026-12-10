import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, X } from "lucide-react";
import { PageHeader } from "@/components/ui.jsx";
import { QUIZZES, passMark } from "@/data/quizzes.js";
import { useLang } from "@/lib/i18n.js";
import { actions } from "@/lib/store.js";
import NotFound from "@/pages/NotFound.jsx";

export default function Quiz() {
  const { id } = useParams();
  const quiz = Object.hasOwn(QUIZZES, id) ? QUIZZES[id] : null;
  return quiz ? <QuizForm key={id} id={id} quiz={quiz} /> : <NotFound />;
}

function QuizForm({ id, quiz }) {
  const { t, lang } = useLang();
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [left, setLeft] = useState(0);
  const resultRef = useRef(null);
  const needed = passMark(quiz);
  const total = quiz.questions.length;
  const title = quiz.level ? `${t("path.levelQuiz")} ${quiz.level} · ${t(`levels.l${quiz.level}.name`)}` : `${t(`sciences.${id}.name`)} · ${t("path.finalQuiz")}`;

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  function submit(event) {
    event.preventDefault();
    const unanswered = total - Object.keys(answers).length;
    setLeft(unanswered);
    if (unanswered) return;
    const score = quiz.questions.filter(([, , right], i) => answers[i] === right).length;
    const passed = score >= needed;
    if (passed) actions.passQuiz(id, score);
    setResult({ score, passed });
  }

  function retry() {
    setAnswers({});
    setResult(null);
    window.scrollTo({ top: 0 });
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-3xl">
      <Link to={quiz.level ? "/path" : `/path/${id}`} className="mb-4 inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{quiz.level ? t("nav.path") : t("lesson.toPath")}</Link>
      <PageHeader title={title} subtitle={t("quiz.intro", { n: `${needed}/${total}` })} />
      {lang !== "en" && <p className="mb-6 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3">{t("common.quizEnglishOnly")}</p>}

      {result && (
        <div ref={resultRef} tabIndex={-1} role="status" className={`mb-6 rounded-2xl border px-5 py-4 ${result.passed ? "border-primary/60 bg-primary/10" : "border-border bg-secondary"}`}>
          <p className="font-heading text-3xl">{result.score} / {total}</p>
          <p className="mt-1">{result.passed ? t("quiz.pass") : t("quiz.fail")}</p>
        </div>
      )}

      <ol className="space-y-5">
        {quiz.questions.map(([prompt, options, right, note], i) => (
          <li key={i} lang="en" className="panel rounded-2xl p-5">
            <fieldset>
              <legend className="text-[17px] font-medium leading-snug">{i + 1}. {prompt}</legend>
              <div className="mt-3 space-y-2">
                {options.map((option, k) => {
                  const chosen = answers[i] === k;
                  const isRight = result && k === right;
                  const isWrong = result && chosen && k !== right;
                  const look = isRight || (!result && chosen) ? "border-primary/70 bg-primary/10" : isWrong ? "border-destructive/70 bg-destructive/10" : "border-border";
                  return (
                    <label key={k} className={`flex min-h-12 items-center gap-3 rounded-xl border px-4 py-2.5 leading-snug has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary ${look} ${result ? "" : "cursor-pointer hover:border-primary/50"}`}>
                      <input type="radio" name={`q${i}`} checked={chosen} disabled={Boolean(result)} onChange={() => { setAnswers({ ...answers, [i]: k }); setLeft(0); }} className="h-4 w-4 shrink-0 accent-[hsl(42_68%_64%)]" />
                      <span className="flex-1">{option}</span>
                      {isRight && <Check className="h-5 w-5 shrink-0 text-primary" role="img" aria-label={t("quiz.correct")} />}
                      {isWrong && <X className="h-5 w-5 shrink-0 text-destructive" role="img" aria-label={t("quiz.yours")} />}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            {result && <p className="mt-3 leading-relaxed text-muted-foreground">{note}</p>}
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {result ? <button type="button" onClick={retry} className="btn-outline">{t("quiz.retry")}</button> : <button type="submit" className="btn-primary">{t("quiz.submit")}</button>}
        <p role="alert" className="text-destructive">{left > 0 && t("quiz.unanswered", { n: left })}</p>
      </div>
    </form>
  );
}
