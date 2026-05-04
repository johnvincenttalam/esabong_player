import { Card } from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";
import type { BoutResult } from "@/types";

export function ResultsHistory() {
  const results = useGameStore((s) => s.results);
  const { strings, formatNumber } = useI18n();

  return (
    <Card>
      <p className="text-[11px] uppercase tracking-wider text-textSecondary mb-3">
        {strings.history.title}
      </p>

      {results.length === 0 ? (
        <p className="text-xs text-textSecondary">{strings.history.empty}</p>
      ) : (
        <ul className="space-y-1.5">
          {results.map((r) => (
            <ResultRow
              key={r.id}
              result={r}
              strings={strings}
              formatNumber={formatNumber}
            />
          ))}
        </ul>
      )}
    </Card>
  );
}

function ResultRow({
  result,
  strings,
  formatNumber,
}: {
  result: BoutResult;
  strings: ReturnType<typeof useI18n>["strings"];
  formatNumber: (n: number) => string;
}) {
  const winnerCls = !result.winner
    ? "text-textSecondary"
    : result.winner === "rojo"
      ? "text-danger-400"
      : "text-primary-400";

  const winnerLabel = !result.winner
    ? "—"
    : result.winner === "rojo"
      ? strings.gallo.rojoShort
      : strings.gallo.verdeShort;

  const net = result.payout - result.stake;
  const netCls =
    result.outcome === "win"
      ? "text-primary-400"
      : result.outcome === "cashout"
        ? net >= 0
          ? "text-accent"
          : "text-accent/80"
        : result.outcome === "lose"
          ? "text-danger-400"
          : "text-textSecondary";
  const netSign = net > 0 ? "+" : net < 0 ? "-" : "±";

  return (
    <li className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-white/[0.02] border border-muted/30 text-sm">
      <div className="flex items-center gap-2 min-w-0">
        <span className="w-6 h-6 rounded-md bg-white/5 text-textSecondary flex items-center justify-center text-[11px] font-bold tabular-nums">
          {strings.history.boutShort}
          {result.boutNumber}
        </span>
        <span className={`text-xs uppercase tracking-wider ${winnerCls}`}>
          {winnerLabel}
        </span>
        {result.outcome === "cashout" && (
          <Badge tone="accent">{strings.history.cashoutTag}</Badge>
        )}
        {result.outcome === "noBet" && (
          <Badge tone="neutral">{strings.history.noBetTag}</Badge>
        )}
      </div>
      <div className="text-right">
        {result.stake > 0 ? (
          <>
            <p className={`text-xs font-semibold tabular-nums ${netCls}`}>
              {netSign}
              {formatNumber(Math.abs(net))}
            </p>
            <p className="text-[10px] text-textSecondary tabular-nums">
              {formatNumber(result.stake)} → {formatNumber(result.payout)}
            </p>
          </>
        ) : (
          <p className="text-[11px] text-textSecondary">
            {strings.result.noBet}
          </p>
        )}
      </div>
    </li>
  );
}
