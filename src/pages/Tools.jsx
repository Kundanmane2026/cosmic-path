import { Link } from "react-router-dom";
import { Hash, Moon, Scroll } from "lucide-react";
import { PageHeader } from "@/components/ui.jsx";
import { useLang } from "@/lib/i18n.js";

const TOOLS = [["birth-chart", "chart", Moon], ["tarot", "tarot", Scroll], ["numerology", "numerology", Hash]];

export default function Tools() {
  const { t } = useLang();
  return (
    <>
      <PageHeader title={t("tools.title")} subtitle={t("tools.subtitle")} />
      <div className="grid gap-4 md:grid-cols-3">
        {TOOLS.map(([to, key, Icon]) => (
          <Link key={to} to={`/tools/${to}`} className="panel rounded-2xl p-6 transition-colors hover:border-primary/50">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/25 bg-primary/5 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span>
            <h2 className="mt-4 font-heading text-2xl">{t(`tools.${key}`)}</h2>
            <p className="mt-1.5 leading-relaxed text-muted-foreground">{t(`tools.${key}Desc`)}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
