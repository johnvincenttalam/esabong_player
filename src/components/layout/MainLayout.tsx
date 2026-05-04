import { Link, Outlet } from "react-router-dom";
import { useI18n } from "@/i18n";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { Logo } from "@/components/shared/Logo";
import { MainNav } from "@/components/layout/MainNav";
import { UserMenu } from "@/components/layout/UserMenu";

export function MainLayout() {
  const { strings } = useI18n();

  return (
    <div className="min-h-full flex flex-col">
      <header className="px-4 sm:px-6 py-3 border-b border-muted/40 bg-bg/70 backdrop-blur sticky top-0 z-10">
        <div className="max-w-[1400px] mx-auto flex items-center gap-4">
          <Link
            to="/"
            aria-label={strings.app.brand}
            className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent/50 hover:opacity-90 transition-opacity"
          >
            <Logo size="md" />
          </Link>
          <MainNav />
          <div className="flex items-center gap-2 ml-auto">
            <div className="hidden lg:flex items-center gap-2 text-xs text-textSecondary mr-2">
              <span className="relative inline-flex w-1.5 h-1.5">
                <span className="absolute inset-0 rounded-full bg-primary/60 animate-ping" />
                <span className="relative w-1.5 h-1.5 rounded-full bg-primary" />
              </span>
              <span>{strings.app.realtimeDemo}</span>
            </div>
            <LanguageToggle />
            <UserMenu />
          </div>
        </div>
      </header>
      <main className="flex-1 px-4 sm:px-6 py-6">
        <div className="max-w-[1400px] mx-auto">
          <Outlet />
        </div>
      </main>
      <footer className="px-6 py-4 text-xs text-textSecondary/70 text-center">
        {strings.app.footer}
      </footer>
    </div>
  );
}
