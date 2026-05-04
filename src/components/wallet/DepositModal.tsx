import { useMemo, useState } from "react";
import { Modal } from "@/components/shared/Modal";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/Input";
import { useWalletStore, type DepositMethod } from "@/store/useWalletStore";
import { useLimitsStore, useSelfExclusionStatus } from "@/store/useLimitsStore";
import { useI18n } from "@/i18n";

interface DepositModalProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_AMOUNTS = [200, 500, 1000, 2500];
const MIN_AMOUNT = 100;

export function DepositModal({ open, onClose }: DepositModalProps) {
  const [method, setMethod] = useState<DepositMethod>("spei");
  const [amount, setAmount] = useState(0);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const deposit = useWalletStore((s) => s.deposit);
  const transactions = useWalletStore((s) => s.transactions);
  const depositLimitDaily = useLimitsStore((s) => s.depositLimitDaily);
  const selfExclusion = useSelfExclusionStatus();
  const { strings, formatNumber } = useI18n();

  const todayDeposits = useMemo(() => {
    const dayAgo = Date.now() - 24 * 3600 * 1000;
    return transactions
      .filter(
        (t) => t.type === "deposit" && new Date(t.createdAt).getTime() >= dayAgo,
      )
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const remainingLimit =
    depositLimitDaily !== null
      ? Math.max(0, depositLimitDaily - todayDeposits)
      : null;

  function reset() {
    setMethod("spei");
    setAmount(0);
    setSuccess(false);
    setError(null);
  }

  function handleClose() {
    onClose();
    setTimeout(reset, 200);
  }

  function handleConfirm() {
    setError(null);
    if (selfExclusion.active) {
      setError(strings.limitsPage.blockedDeposit);
      return;
    }
    if (amount < MIN_AMOUNT) {
      setError(strings.deposit.minAmount);
      return;
    }
    if (remainingLimit !== null && amount > remainingLimit) {
      setError(strings.limitsPage.blockedDepositLimit);
      return;
    }
    const r = deposit({ amount, method });
    if (!r.ok) {
      setError(strings.deposit.minAmount);
      return;
    }
    setSuccess(true);
  }

  const methodOptions: Array<{
    id: DepositMethod;
    title: string;
    hint: string;
    detail: string;
  }> = [
    {
      id: "spei",
      title: strings.deposit.speiTitle,
      hint: strings.deposit.speiHint,
      detail: strings.deposit.speiDetail,
    },
    {
      id: "oxxo",
      title: strings.deposit.oxxoTitle,
      hint: strings.deposit.oxxoHint,
      detail: strings.deposit.oxxoDetail,
    },
    {
      id: "card",
      title: strings.deposit.cardTitle,
      hint: strings.deposit.cardHint,
      detail: strings.deposit.cardDetail,
    },
  ];

  return (
    <Modal open={open} onClose={handleClose} title={strings.deposit.title}>
      {success ? (
        <SuccessView
          title={strings.deposit.successTitle}
          hint={strings.deposit.successHint}
          amount={amount}
          currency={strings.wallet.currencyShort}
          formatNumber={formatNumber}
          onClose={handleClose}
        />
      ) : selfExclusion.active ? (
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl bg-danger/10 border border-danger/40 px-4 py-3">
            <p className="text-sm font-semibold text-danger-400 mb-1">
              {strings.limitsPage.activeNotice}
            </p>
            <p className="text-xs text-textSecondary">
              {strings.limitsPage.blockedDeposit}
            </p>
          </div>
          <Button variant="secondary" onClick={handleClose}>
            {strings.deposit.cancel}
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-textSecondary mb-2">
              {strings.deposit.chooseMethod}
            </p>
            <div className="flex flex-col gap-2">
              {methodOptions.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={[
                    "text-left rounded-2xl px-4 py-3 border transition-colors",
                    method === m.id
                      ? "bg-accent/10 border-accent/40"
                      : "bg-white/[0.02] border-muted/40 hover:border-muted",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-textPrimary">
                      {m.title}
                    </p>
                    <p className="text-[11px] text-textSecondary">{m.hint}</p>
                  </div>
                  <p className="text-[10px] text-textSecondary mt-0.5">
                    {m.detail}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between mb-2">
              <p className="text-[11px] uppercase tracking-wider text-textSecondary">
                {strings.deposit.amountLabel}
              </p>
              {depositLimitDaily !== null && (
                <p className="text-[10px] text-textSecondary tabular-nums">
                  {strings.limitsPage.todayDeposited}:{" "}
                  <span className="text-textPrimary">
                    {formatNumber(todayDeposits)}
                  </span>
                  {" / "}
                  <span className="text-accent">
                    {formatNumber(depositLimitDaily)}
                  </span>
                </p>
              )}
            </div>
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              value={amount === 0 ? "" : amount}
              onChange={(e) => {
                const v = e.target.value;
                setAmount(v === "" ? 0 : Number(v));
                setError(null);
              }}
              placeholder="0"
              trailing={strings.wallet.currencyShort}
              invalid={
                remainingLimit !== null && amount > remainingLimit
              }
            />
            <div className="grid grid-cols-4 gap-2 mt-2">
              {QUICK_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    setAmount(amount + amt);
                    setError(null);
                  }}
                  className="px-2 py-1.5 rounded-lg text-xs font-semibold tabular-nums bg-white/5 hover:bg-accent/10 hover:border-accent/40 hover:text-accent border border-muted/40 transition-colors"
                >
                  +{amt >= 1000 ? `${amt / 1000}k` : amt}
                </button>
              ))}
            </div>
            {error && (
              <p className="text-xs text-danger-400 mt-2">{error}</p>
            )}
          </div>

          <p className="text-[11px] text-textSecondary">
            {strings.deposit.demoNote}
          </p>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" onClick={handleClose}>
              {strings.deposit.cancel}
            </Button>
            <Button
              variant="primary"
              onClick={handleConfirm}
              disabled={amount < MIN_AMOUNT}
            >
              {strings.deposit.confirm}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}

function SuccessView({
  title,
  hint,
  amount,
  currency,
  formatNumber,
  onClose,
}: {
  title: string;
  hint: string;
  amount: number;
  currency: string;
  formatNumber: (n: number) => string;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col items-center text-center py-2">
      <div className="w-12 h-12 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center text-primary-400 text-2xl font-bold mb-3">
        ✓
      </div>
      <p className="text-base font-semibold text-textPrimary">{title}</p>
      <p className="text-sm text-textSecondary mt-1">{hint}</p>
      <p className="text-3xl font-bold text-primary-400 tabular-nums mt-3">
        +{formatNumber(amount)}{" "}
        <span className="text-sm text-textSecondary font-normal">
          {currency}
        </span>
      </p>
      <Button variant="primary" onClick={onClose} className="mt-5 w-full">
        OK
      </Button>
    </div>
  );
}
