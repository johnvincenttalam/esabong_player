import { motion } from "framer-motion";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";
import { computeStats } from "@/utils/stats";

export function SessionSummary() {
  const results = useGameStore((s) => s.results);
  const resetCard = useGameStore((s) => s.resetCard);
  const { strings, formatNumber } = useI18n();

  const stats = computeStats(results);
  const isProfit = stats.netPnL > 0;
  const isFlat = stats.netPnL === 0;

  const headlineCls = isProfit
    ? "text-primary-400"
    : isFlat
      ? "text-textPrimary"
      : "text-danger-400";

  const netSign = stats.netPnL > 0 ? "+" : stats.netPnL < 0 ? "-" : "±";
  const winRatePct = Math.round(stats.winRate * 100);

  const streakLabel = (() => {
    if (stats.currentStreak.count === 0) return null;
    if (stats.currentStreak.type === "win") {
      return `${stats.currentStreak.count}× ${strings.stats.streakWin}`;
    }
    return `${stats.currentStreak.count}× ${strings.stats.streakLose}`;
  })();
  const streakCls =
    stats.currentStreak.type === "win" ? "text-primary-400" : "text-danger-400";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 280, damping: 25 }}
    >
      <Card>
        <div className="flex items-baseline justify-between mb-1">
          <p className="text-[11px] uppercase tracking-wider text-textSecondary">
            {strings.summary.eyebrow}
          </p>
          <p className="text-[11px] text-textSecondary tabular-nums">
            {stats.bouts} {strings.summary.boutsLabel}
          </p>
        </div>
        <p className="text-xl font-bold text-textPrimary mb-3">
          {strings.summary.headline}
        </p>

        <div className="rounded-2xl bg-black/30 border border-muted/40 px-4 py-3 mb-4">
          <p className="text-[11px] uppercase tracking-wider text-textSecondary">
            {strings.summary.netLabel}
          </p>
          <p className={`text-3xl font-display font-bold tabular-nums ${headlineCls}`}>
            {netSign}
            {formatNumber(Math.abs(stats.netPnL))}{" "}
            <span className="text-sm text-textSecondary font-normal">
              {strings.wallet.currencyShort}
            </span>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4 text-center">
          <StatTile
            label={strings.summary.wins}
            value={stats.wins}
            valueCls="text-primary-400"
          />
          <StatTile
            label={strings.summary.losses}
            value={stats.losses}
            valueCls="text-danger-400"
          />
          <StatTile
            label={strings.summary.cashouts}
            value={stats.cashouts}
            valueCls="text-accent"
          />
        </div>

        <div className="space-y-1.5 text-sm mb-4">
          <SummaryRow
            label={strings.summary.winRate}
            value={`${winRatePct}%`}
          />
          <SummaryRow
            label={strings.summary.biggestWin}
            value={
              stats.biggestWin > 0
                ? `+${formatNumber(stats.biggestWin)}`
                : "—"
            }
            valueCls={stats.biggestWin > 0 ? "text-primary-400" : ""}
          />
          {stats.worstLoss > 0 && (
            <SummaryRow
              label={strings.summary.worstLoss}
              value={`-${formatNumber(stats.worstLoss)}`}
              valueCls="text-danger-400"
            />
          )}
          {streakLabel && (
            <SummaryRow
              label={strings.summary.streak}
              value={streakLabel}
              valueCls={streakCls}
            />
          )}
          <SummaryRow
            label={strings.summary.totalStaked}
            value={formatNumber(stats.totalStaked)}
          />
        </div>

        <Button
          size="lg"
          variant="primary"
          onClick={resetCard}
          className="w-full"
        >
          {strings.summary.newCard}
        </Button>
      </Card>
    </motion.div>
  );
}

function StatTile({
  label,
  value,
  valueCls = "",
}: {
  label: string;
  value: number;
  valueCls?: string;
}) {
  return (
    <div className="rounded-xl bg-white/[0.02] border border-muted/30 px-2 py-2">
      <p className="text-[10px] uppercase tracking-wider text-textSecondary">
        {label}
      </p>
      <p className={`text-lg font-bold tabular-nums ${valueCls}`}>{value}</p>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  valueCls = "",
}: {
  label: string;
  value: string;
  valueCls?: string;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-textSecondary">{label}</span>
      <span className={`tabular-nums font-semibold text-textPrimary ${valueCls}`}>
        {value}
      </span>
    </div>
  );
}
