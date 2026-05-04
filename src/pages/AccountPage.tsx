import { useNavigate } from "react-router-dom";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { useAuth, useAuthStore } from "@/store/useAuthStore";
import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";
import { computeStats } from "@/utils/stats";

export function AccountPage() {
  const { user } = useAuth();
  const signOut = useAuthStore((s) => s.signOut);
  const balance = useGameStore((s) => s.balance);
  const results = useGameStore((s) => s.results);
  const navigate = useNavigate();
  const { strings, locale, formatNumber } = useI18n();

  const stats = computeStats(results);
  const memberSince = user
    ? new Date(user.createdAt).toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  function handleSignOut() {
    signOut();
    navigate("/sign-in", { replace: true });
  }

  const initials = user
    ? user.name
        .split(/\s+/)
        .map((p) => p[0])
        .filter(Boolean)
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "";

  const netSign = stats.netPnL > 0 ? "+" : stats.netPnL < 0 ? "-" : "±";
  const netCls =
    stats.netPnL > 0
      ? "text-primary-400"
      : stats.netPnL < 0
        ? "text-danger-400"
        : "text-textSecondary";

  return (
    <div className="flex flex-col gap-5 max-w-[700px] mx-auto">
      <h1 className="text-2xl font-display font-bold text-textPrimary">
        {strings.account.title}
      </h1>

      <Card>
        <p className="text-[11px] uppercase tracking-wider text-textSecondary mb-3">
          {strings.account.profileLabel}
        </p>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent font-bold text-lg">
            {initials || "—"}
          </div>
          <div className="min-w-0">
            <p className="text-base font-semibold text-textPrimary truncate">
              {user?.name ?? "—"}
            </p>
            <p className="text-sm text-textSecondary truncate">
              {user?.email ?? "—"}
            </p>
            <p className="text-[11px] text-textSecondary mt-0.5">
              {strings.account.memberSince} {memberSince}
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <p className="text-[11px] uppercase tracking-wider text-textSecondary mb-3">
          {strings.account.sessionLabel}
        </p>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white/[0.02] border border-muted/30 px-3 py-3">
            <p className="text-[10px] uppercase tracking-wider text-textSecondary">
              {strings.account.balanceLabel}
            </p>
            <p className="text-lg font-bold tabular-nums text-textPrimary mt-0.5">
              {formatNumber(balance)}{" "}
              <span className="text-xs text-textSecondary font-normal">
                {strings.wallet.currencyShort}
              </span>
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.02] border border-muted/30 px-3 py-3">
            <p className="text-[10px] uppercase tracking-wider text-textSecondary">
              {strings.account.netLabel}
            </p>
            <p className={`text-lg font-bold tabular-nums mt-0.5 ${netCls}`}>
              {netSign}
              {formatNumber(Math.abs(stats.netPnL))}
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <p className="text-xs text-textSecondary mb-4">
          {strings.account.placeholderNote}
        </p>
        <Button variant="secondary" onClick={handleSignOut} className="w-full">
          {strings.account.signOutCta}
        </Button>
      </Card>
    </div>
  );
}
