import { ConfirmButton, PageHeader } from "@/components/ui.jsx";
import { useLang } from "@/lib/i18n.js";
import { actions } from "@/lib/store.js";

export default function About() {
  const { t } = useLang();
  return (
    <div className="max-w-3xl">
      <PageHeader title={t("about.title")} />
      <div className="space-y-9 text-[17px] leading-relaxed">
        <section>
          <h2 className="mb-2 font-heading text-3xl font-light">{t("about.privacy")}</h2>
          <p className="mb-4">{t("about.privacyText")}</p>
          <ConfirmButton label={t("about.clear")} confirmLabel={t("about.clearConfirm")} doneLabel={t("about.cleared")} onConfirm={actions.clearAll} />
        </section>
        {["disclaimer", "method", "credits"].map((key) => (
          <section key={key}>
            <h2 className="mb-2 font-heading text-3xl font-light">{t(`about.${key}`)}</h2>
            <p>{t(`about.${key}Text`)}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
