import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth, useAuthStore } from "@/store/useAuthStore";
import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";

export function UserMenu() {
  const { user, isAuthenticated } = useAuth();
  const signOut = useAuthStore((s) => s.signOut);
  const balance = useGameStore((s) => s.balance);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { strings, formatNumber } = useI18n();

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!isAuthenticated || !user) {
    return (
      <Link
        to="/sign-in"
        className="px-3 py-1.5 rounded-2xl text-sm font-semibold bg-primary text-white hover:bg-primary-400 transition-colors"
      >
        {strings.nav.signIn}
      </Link>
    );
  }

  const initials = user.name
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const firstName = user.name.split(/\s+/)[0];

  function handleSignOut() {
    setOpen(false);
    signOut();
    navigate("/sign-in", { replace: true });
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="group flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
      >
        <span
          className={[
            "w-8 h-8 rounded-full bg-accent/15 border border-accent/40",
            "flex items-center justify-center text-accent text-xs font-bold",
            "transition-colors group-hover:bg-accent/20",
          ].join(" ")}
        >
          {initials || "—"}
        </span>
        <span className="hidden sm:inline-flex items-center gap-1.5">
          <span
            className={[
              "text-xs font-medium transition-colors",
              open
                ? "text-textPrimary"
                : "text-textSecondary group-hover:text-textPrimary",
            ].join(" ")}
          >
            {firstName}
          </span>
          <svg
            aria-hidden
            className={[
              "w-3 h-3 transition-transform duration-200",
              open ? "rotate-180 text-textPrimary" : "text-textSecondary",
            ].join(" ")}
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 5l3 3 3-3" />
          </svg>
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-64 rounded-2xl bg-surface border border-muted/40 shadow-elevate overflow-hidden z-20"
          >
            <div className="px-4 py-3 border-b border-muted/40">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center text-accent text-sm font-bold shrink-0">
                  {initials || "—"}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-textPrimary truncate">
                    {user.name}
                  </p>
                  <p className="text-[11px] text-textSecondary truncate">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/wallet"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors border-b border-muted/40"
            >
              <span className="text-[11px] uppercase tracking-wider text-textSecondary">
                {strings.walletPage.balanceLabel}
              </span>
              <span className="text-sm font-bold tabular-nums text-textPrimary">
                {formatNumber(balance)}
                <span className="text-[10px] text-textSecondary font-normal ml-1">
                  {strings.wallet.currencyShort}
                </span>
              </span>
            </Link>

            <div className="md:hidden border-b border-muted/40">
              <MenuLink
                to="/my-bets"
                onClick={() => setOpen(false)}
                label={strings.nav.openBets}
              />
              <MenuLink
                to="/history"
                onClick={() => setOpen(false)}
                label={strings.nav.history}
              />
              <MenuLink
                to="/wallet"
                onClick={() => setOpen(false)}
                label={strings.nav.wallet}
              />
            </div>

            <MenuLink
              to="/account"
              onClick={() => setOpen(false)}
              label={strings.nav.account}
            />
            <MenuLink
              to="/account/limits"
              onClick={() => setOpen(false)}
              label={strings.nav.limits}
            />

            <button
              type="button"
              onClick={handleSignOut}
              className="block w-full text-left px-4 py-2.5 text-sm text-danger-400 hover:bg-danger/10 transition-colors border-t border-muted/40"
            >
              {strings.nav.signOut}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MenuLink({
  to,
  onClick,
  label,
}: {
  to: string;
  onClick: () => void;
  label: string;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block px-4 py-2.5 text-sm text-textPrimary hover:bg-white/5 transition-colors"
    >
      {label}
    </Link>
  );
}
