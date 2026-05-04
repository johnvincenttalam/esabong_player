import { NavLink } from "react-router-dom";
import { useI18n } from "@/i18n";

interface NavItem {
  to: string;
  label: string;
}

export function MainNav() {
  const { strings } = useI18n();

  const items: NavItem[] = [
    { to: "/", label: strings.nav.liveEvent },
    { to: "/my-bets", label: strings.nav.openBets },
    { to: "/history", label: strings.nav.history },
    { to: "/wallet", label: strings.nav.wallet },
  ];

  return (
    <nav className="hidden md:flex items-center gap-1">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/"}
          className={({ isActive }) =>
            [
              "px-3 py-1.5 rounded-2xl text-sm font-medium transition-colors",
              isActive
                ? "bg-white/5 text-textPrimary"
                : "text-textSecondary hover:text-textPrimary",
            ].join(" ")
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
