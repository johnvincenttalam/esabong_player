import { motion } from "framer-motion";
import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";
import { computeStats } from "@/utils/stats";

export function BalanceDisplay() {
  const balance = useGameStore((s) => s.balance);
  const stakeLocked = useGameStore((s) => s.stakeLocked);
  const results = useGameStore((s) => s.results);
  const { strings, formatNumber } = useI18n();

  const stats = computeStats(results);
  const hasResults = stats.bouts > 0;
  const netCls =
    stats.netPnL > 0
      ? "text-primary-400"
      : stats.netPnL < 0
        ? "text-danger-400"
        : "text-textSecondary";
  const netSign = stats.netPnL > 0 ? "+" : stats.netPnL < 0 ? "-" : "±";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-textSecondary">
            {strings.wallet.balanceLabel}
          </p>
          <motion.p
            key={balance}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-display font-bold tabular-nums text-textPrimary"
          >
            {formatNumber(balance)}{" "}
            <span className="text-xs text-textSecondary font-normal">
              {strings.wallet.currencyShort}
            </span>
          </motion.p>
        </div>
        {stakeLocked > 0 && (
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-wider text-textSecondary">
              {strings.wallet.stakeLockedLabel}
            </p>
            <p className="text-base font-semibold text-accent tabular-nums">
              {formatNumber(stakeLocked)}
            </p>
          </div>
        )}
      </div>

      {hasResults && (
        <div className="flex items-center justify-between pt-3 border-t border-muted/40">
          <div className="flex items-center gap-2 text-[11px]">
            <span className="text-textSecondary uppercase tracking-wider">
              {strings.stats.tonight}
            </span>
            <span className="flex items-center gap-1.5 tabular-nums">
              <span className="text-primary-400">{stats.wins}W</span>
              <span className="text-muted">·</span>
              <span className="text-danger-400">{stats.losses}L</span>
              {stats.cashouts > 0 && (
                <>
                  <span className="text-muted">·</span>
                  <span className="text-accent">{stats.cashouts}C</span>
                </>
              )}
            </span>
          </div>
          <span className={`text-sm font-semibold tabular-nums ${netCls}`}>
            {netSign}
            {formatNumber(Math.abs(stats.netPnL))}
          </span>
        </div>
      )}
    </div>
  );
}
