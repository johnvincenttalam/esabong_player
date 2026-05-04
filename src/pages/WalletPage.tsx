import { useMemo, useState } from "react";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { Badge } from "@/components/shared/Badge";
import { DepositModal } from "@/components/wallet/DepositModal";
import { WithdrawModal } from "@/components/wallet/WithdrawModal";
import { useGameStore } from "@/store/useGameStore";
import {
  useWalletStore,
  type WalletTransaction,
  type DepositMethod,
} from "@/store/useWalletStore";
import { useI18n } from "@/i18n";

type FilterKey = "all" | "deposit" | "withdraw";

export function WalletPage() {
  const balance = useGameStore((s) => s.balance);
  const transactions = useWalletStore((s) => s.transactions);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [depositOpen, setDepositOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const { strings, formatNumber, locale } = useI18n();

  const totals = useMemo(() => {
    let deposits = 0;
    let withdrawals = 0;
    for (const tx of transactions) {
      if (tx.type === "deposit") deposits += tx.amount;
      else withdrawals += tx.amount;
    }
    return { deposits, withdrawals };
  }, [transactions]);

  const filtered = useMemo(() => {
    if (filter === "all") return transactions;
    return transactions.filter((t) => t.type === filter);
  }, [transactions, filter]);

  return (
    <div className="flex flex-col gap-5 max-w-[900px] mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold text-textPrimary">
          {strings.walletPage.title}
        </h1>
        <p className="text-sm text-textSecondary mt-1">
          {strings.walletPage.subtitle}
        </p>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-textSecondary">
              {strings.walletPage.balanceLabel}
            </p>
            <p className="text-4xl font-display font-bold text-textPrimary tabular-nums mt-1">
              {formatNumber(balance)}{" "}
              <span className="text-base text-textSecondary font-normal">
                {strings.wallet.currencyShort}
              </span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="primary" onClick={() => setDepositOpen(true)}>
              {strings.walletPage.depositCta}
            </Button>
            <Button
              variant="secondary"
              onClick={() => setWithdrawOpen(true)}
              disabled={balance <= 0}
            >
              {strings.walletPage.withdrawCta}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-5">
          <SummaryTile
            label={strings.walletPage.totalDeposits}
            value={`+${formatNumber(totals.deposits)}`}
            valueCls="text-primary-400"
          />
          <SummaryTile
            label={strings.walletPage.totalWithdrawals}
            value={`−${formatNumber(totals.withdrawals)}`}
            valueCls="text-accent"
          />
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] uppercase tracking-wider text-textSecondary">
            {strings.walletPage.activityTitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          <FilterTab
            active={filter === "all"}
            onClick={() => setFilter("all")}
            label={strings.walletPage.filterAll}
            count={transactions.length}
          />
          <FilterTab
            active={filter === "deposit"}
            onClick={() => setFilter("deposit")}
            label={strings.walletPage.filterDeposits}
            count={
              transactions.filter((t) => t.type === "deposit").length
            }
          />
          <FilterTab
            active={filter === "withdraw"}
            onClick={() => setFilter("withdraw")}
            label={strings.walletPage.filterWithdrawals}
            count={
              transactions.filter((t) => t.type === "withdraw").length
            }
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm text-textSecondary py-6 text-center">
            {strings.walletPage.empty}
          </p>
        ) : (
          <ul className="space-y-2">
            {filtered.map((tx) => (
              <TxRow
                key={tx.id}
                tx={tx}
                strings={strings}
                formatNumber={formatNumber}
                locale={locale}
              />
            ))}
          </ul>
        )}
      </Card>

      <DepositModal
        open={depositOpen}
        onClose={() => setDepositOpen(false)}
      />
      <WithdrawModal
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
      />
    </div>
  );
}

function SummaryTile({
  label,
  value,
  valueCls,
}: {
  label: string;
  value: string;
  valueCls: string;
}) {
  return (
    <div className="rounded-2xl bg-white/[0.02] border border-muted/30 px-3 py-3">
      <p className="text-[10px] uppercase tracking-wider text-textSecondary">
        {label}
      </p>
      <p className={`text-lg font-bold tabular-nums mt-0.5 ${valueCls}`}>
        {value}
      </p>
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
        "px-3 py-1.5 rounded-2xl text-xs font-semibold transition-colors border",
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

function TxRow({
  tx,
  strings,
  formatNumber,
  locale,
}: {
  tx: WalletTransaction;
  strings: ReturnType<typeof useI18n>["strings"];
  formatNumber: (n: number) => string;
  locale: string;
}) {
  const isDeposit = tx.type === "deposit";
  const sign = isDeposit ? "+" : "−";
  const amountCls = isDeposit ? "text-primary-400" : "text-accent";
  const typeLabel = isDeposit
    ? strings.txTypes.deposit
    : strings.txTypes.withdraw;

  const date = new Date(tx.createdAt);
  const dateLabel = date.toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <li className="flex items-center justify-between gap-3 px-3 py-3 rounded-2xl bg-white/[0.02] border border-muted/30">
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={[
            "w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold shrink-0",
            isDeposit
              ? "bg-primary/15 text-primary-400 border border-primary/30"
              : "bg-accent/15 text-accent border border-accent/30",
          ].join(" ")}
        >
          {isDeposit ? "↓" : "↑"}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-textPrimary">
            {typeLabel}
            {tx.method && (
              <span className="text-textSecondary font-normal ml-2 text-xs uppercase tracking-wider">
                · {methodLabel(tx.method)}
              </span>
            )}
          </p>
          <p className="text-[11px] text-textSecondary tabular-nums">
            {dateLabel}
          </p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1 shrink-0">
        <p className={`text-base font-bold tabular-nums ${amountCls}`}>
          {sign}
          {formatNumber(tx.amount)}
        </p>
        <Badge tone={tx.status === "completed" ? "primary" : "accent"}>
          {tx.status === "completed"
            ? strings.walletPage.statusCompleted
            : strings.walletPage.statusPending}
        </Badge>
      </div>
    </li>
  );
}

function methodLabel(method: DepositMethod): string {
  switch (method) {
    case "oxxo":
      return "OXXO";
    case "spei":
      return "SPEI";
    case "card":
      return "Card";
  }
}
