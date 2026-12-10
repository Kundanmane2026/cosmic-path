import { Link } from "react-router-dom";
import { PageHeader } from "@/components/ui.jsx";
import { useLang } from "@/lib/i18n.js";

export default function NotFound() {
  const { t } = useLang();
  return (
    <>
      <PageHeader title={t("common.notFound")} />
      <Link to="/" className="btn-primary">{t("common.goHome")}</Link>
    </>
  );
}
