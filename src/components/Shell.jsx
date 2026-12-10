import { Link, NavLink, Outlet } from "react-router-dom";
import { BookOpen, Compass, Info, Moon } from "lucide-react";
import { LanguageSwitcher, Logo, StarField } from "@/components/ui.jsx";
import { useLang } from "@/lib/i18n.js";

const ITEMS = [["/path", "path", Moon], ["/learn", "learn", BookOpen], ["/tools", "tools", Compass], ["/about", "about", Info]];

/** The frame around every page except the home page: sidebar on a computer, tab bar on a phone. */
export default function Shell() {
  const { t } = useLang();
  return (
    <div className="min-h-screen">
      <a href="#main" className="btn-primary sr-only z-50 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">{t("nav.skip")}</a>
      <StarField />
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border/60 bg-background/95 px-4 py-2.5 md:hidden">
        <Logo />
        <LanguageSwitcher compact />
      </header>

      <div className="md:flex">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto border-r border-border/60 md:flex">
          <div className="px-5 py-6"><Logo /></div>
          <nav aria-label={t("nav.menu")} className="flex flex-col gap-1 px-3">
            {ITEMS.map(([to, key, Icon]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `flex min-h-11 items-center gap-3 rounded-lg px-3 text-[15px] transition-colors ${isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"}`}>
                <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />{t(`nav.${key}`)}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto border-t border-border/60 p-4"><LanguageSwitcher /></div>
        </aside>

        <main id="main" className="min-w-0 flex-1 pb-28 md:pb-10">
          <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6 md:px-10 md:py-12">
            <Outlet />
            <footer className="mt-14 border-t border-border/60 pt-5 text-sm text-muted-foreground">
              {t("footer.disclaimer")} <Link to="/about" className="text-primary underline-offset-4 hover:underline">{t("nav.about")}</Link>
            </footer>
          </div>
        </main>
      </div>

      <nav aria-label={t("nav.menu")} className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-border/70 bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
        {ITEMS.map(([to, key, Icon]) => (
          <NavLink key={to} to={to} className={({ isActive }) => `flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-center text-[11.5px] leading-tight ${isActive ? "text-primary" : "text-muted-foreground"}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />{t(`nav.${key}`)}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
