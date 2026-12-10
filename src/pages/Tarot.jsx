import { useState } from "react";
import { NotesBox, PageHeader } from "@/components/ui.jsx";
import { useLang } from "@/lib/i18n.js";
import { cardText, drawThree } from "@/lib/tarot.js";

const POSITIONS = ["past", "present", "future"];

export default function Tarot() {
  const { t } = useLang();
  const [question, setQuestion] = useState("");
  const [cards, setCards] = useState(null);
  return (
    <>
      <PageHeader title={t("tools.tarot")} subtitle={t("tools.tarotDesc")} />
      <form className="panel rounded-2xl p-5" onSubmit={(e) => { e.preventDefault(); setCards(drawThree()); }}>
        <label className="block">
          <span className="label">{t("tarot.question")}</span>
          <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder={t("tarot.questionHint")} maxLength={200} className="field" />
        </label>
        <button type="submit" className="btn-primary mt-4">{cards ? t("tarot.again") : t("tarot.draw")}</button>
      </form>

      <div aria-live="polite">
        {cards && (
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {cards.map((card, i) => {
              const text = cardText(card.index, t("cards"));
              return (
                <section key={i} className={`panel rounded-2xl p-5 ${card.reversed ? "border-accent/50" : "border-primary/35"}`}>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{t(`tarot.${POSITIONS[i]}`)}</span><span className={card.reversed ? "text-accent" : "text-primary"}>{t(card.reversed ? "tarot.reversed" : "tarot.upright")}</span>
                  </div>
                  <h2 className="mt-3 font-heading text-3xl leading-tight">{text.name}</h2>
                  <p className="text-sm text-muted-foreground">{t(text.major ? "tarot.major" : "tarot.minor")}</p>
                  <p className="mt-3 leading-relaxed">{text.meaning}</p>
                  {card.reversed && <p className="mt-2 leading-relaxed text-muted-foreground">{t("tarot.reversedNote")}</p>}
                </section>
              );
            })}
          </div>
        )}
      </div>
      {cards && <NotesBox id="tarot" />}
    </>
  );
}
