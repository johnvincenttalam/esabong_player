import { useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { Badge } from "@/components/shared/Badge";
import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";
import { computeStats } from "@/utils/stats";
import type { BoutResult, SettlementOutcome } from "@/types";

type FilterKey = "all" | "win" | "lose" | "cashout";

const FILTER_TO_OUTCOME: Record<FilterKey, SettlementOutcome | null> = {
  all: null,
  win: "win",
  lose: "lose",
  cashout: "cashout",
};

export function HistoryPage() {
  const results = useGameStore((s) => s.results);
  const { strings, formatNumber } = useI18n();
  const [filter, setFilter] = useState<FilterKey>("all");

  const stats = computeStats(results);
  const filtered = filterResults(results, filter);

  return (
    <div className="flex flex-col gap-5 max-w-[900px] mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold text-textPrimary">
          {strings.historyPage.title}
        </h1>
        <p className="text-sm text-textSecondary mt-1">
          {strings.historyPage.subtitle}
        </p>
      </div>

      {results.length === 0 ? (
        <Card>
          <div className="py-10 text-center">
            <p className="text-sm text-textSecondary mb-4">
              {strings.historyPage.empty}
            </p>
            <Link to="/">
              <Button variant="primary">
                {strings.historyPage.goLive}
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <>
          <Card>
            <p className="text-[11px] uppercase tracking-wider text-textSecondary mb-3">
              {strings.historyPage.summary}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <SummaryTile
                label={strings.summary.wins}
                value={String(stats.wins)}
                tone="primary"
              />
              <SummaryTile
                label={strings.summary.losses}
                value={String(stats.losses)}
                tone="danger"
              />
              <SummaryTile
                label={strings.summary.cashouts}
                value={String(stats.cashouts)}
                tone="accent"
              />
              <SummaryTile
                label={strings.summary.netLabel}
                value={`${stats.netPnL >= 0 ? "+" : "-"}${formatNumber(Math.abs(stats.netPnL))}`}
                tone={stats.netPnL >= 0 ? "primary" : "danger"}
              />
            </div>
          </Card>

          <div className="flex flex-wrap gap-2">
            <FilterTab
              active={filter === "all"}
              onClick={() => setFilter("all")}
              label={strings.historyPage.filterAll}
              count={results.length}
            />
            <FilterTab
              active={filter === "win"}
              onClick={() => setFilter("win")}
              label={strings.historyPage.filterWins}
              count={stats.wins}
            />
            <FilterTab
              active={filter === "lose"}
              onClick={() => setFilter("lose")}
              label={strings.historyPage.filterLosses}
              count={stats.losses}
            />
            <FilterTab
              active={filter === "cashout"}
              onClick={() => setFilter("cashout")}
              label={strings.historyPage.filterCashouts}
              count={stats.cashouts}
            />
          </div>

          <Card>
            <p className="text-[11px] uppercase tracking-wider text-textSecondary mb-3">
              {strings.historyPage.perBet}
            </p>
            {filtered.length === 0 ? (
              <p className="text-sm text-textSecondary py-4 text-center">
                {strings.historyPage.empty}
              </p>
            ) : (
              <ul className="space-y-2">
                {filtered.map((r) => (
                  <BetRow
                    key={r.id}
                    result={r}
                    strings={strings}
                    formatNumber={formatNumber}
                  />
                ))}
              </ul>
            )}
          </Card>
        </>
      )}
    </div>
  );
}

function filterResults(results: BoutResult[], filter: FilterKey): BoutResult[] {
  const target = FILTER_TO_OUTCOME[filter];
  if (target === null) return results;
  return results.filter((r) => r.outcome === target);
}

function SummaryTile({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "primary" | "danger" | "accent";
}) {
  const cls =
    tone === "primary"
      ? "text-primary-400"
      : tone === "danger"
        ? "text-danger-400"
        : "text-accent";

  return (
    <div className="rounded-2xl bg-white/[0.02] border border-muted/30 px-3 py-3">
      <p className="text-[10px] uppercase tracking-wider text-textSecondary">
        {label}
      </p>
      <p className={`text-xl font-bold tabular-nums ${cls}`}>{value}</p>
    </div>
  );
}

function FilterTab({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "px-3 py-1.5 rounded-2xl text-xs font-semibold transition-colors",
        "border",
        active
          ? "bg-accent/15 border-accent/40 text-accent"
          : "bg-white/[0.02] border-muted/40 text-textSecondary hover:text-textPrimary hover:border-muted",
      ].join(" ")}
    >
      {label}
      <span className="ml-1.5 opacity-60 tabular-nums">({count})</span>
    </button>
  );
}

function BetRow({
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

  const pickLabel = !result.userPick
    ? "—"
    : result.userPick === "rojo"
      ? strings.gallo.rojoShort
      : strings.gallo.verdeShort;

  const net = result.payout - result.stake;
  const netSign = net > 0 ? "+" : net < 0 ? "-" : "±";
  const netCls =
    result.outcome === "win"
      ? "text-primary-400"
      : result.outcome === "lose"
        ? "text-danger-400"
        : result.outcome === "cashout"
          ? "text-accent"
          : "text-textSecondary";

  return (
    <li className="flex items-center justify-between gap-3 px-3 py-3 rounded-2xl bg-white/[0.02] border border-muted/30">
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-9 h-9 rounded-xl bg-white/5 text-textSecondary flex items-center justify-center text-xs font-bold tabular-nums shrink-0">
          {strings.history.boutShort}
          {result.boutNumber}
        </span>
        <div className="min-w-0">
          <p className="text-sm text-textPrimary">
            <span className="text-textSecondary">{strings.result.winner}: </span>
            <span className={winnerCls}>{winnerLabel}</span>
            {result.userPick && (
              <>
                <span className="text-muted mx-2">·</span>
                <span className="text-textSecondary">Tu: </span>
                <span
                  className={
                    result.userPick === "rojo"
                      ? "text-danger-400"
                      : "text-primary-400"
                  }
                >
                  {pickLabel}
                </span>
              </>
            )}
          </p>
          <div className="flex items-center gap-2 mt-1">
            {result.outcome === "cashout" && (
              <Badge tone="accent">{strings.history.cashoutTag}</Badge>
            )}
            {result.outcome === "noBet" && (
              <Badge tone="neutral">{strings.history.noBetTag}</Badge>
            )}
            {result.outcome === "win" && (
              <Badge tone="primary">{strings.result.won}</Badge>
            )}
            {result.outcome === "lose" && (
              <Badge tone="danger">{strings.result.lost}</Badge>
            )}
          </div>
        </div>
      </div>
      <div className="text-right shrink-0">
        {result.stake > 0 ? (
          <>
            <p className={`text-base font-bold tabular-nums ${netCls}`}>
              {netSign}
              {formatNumber(Math.abs(net))}
            </p>
            <p className="text-[11px] text-textSecondary tabular-nums">
              {formatNumber(result.stake)} → {formatNumber(result.payout)}
            </p>
          </>
        ) : (
          <p className="text-xs text-textSecondary">{strings.result.noBet}</p>
        )}
      </div>
    </li>
  );
}
