import { useState } from "react";
import { Modal } from "@/components/shared/Modal";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/Input";
import { useWalletStore } from "@/store/useWalletStore";
import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";

interface WithdrawModalProps {
  open: boolean;
  onClose: () => void;
}

const MIN_AMOUNT = 100;

export function WithdrawModal({ open, onClose }: WithdrawModalProps) {
  const balance = useGameStore((s) => s.balance);
  const withdraw = useWalletStore((s) => s.withdraw);
  const [amount, setAmount] = useState(0);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { strings, formatNumber } = useI18n();

  function reset() {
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
    if (amount < MIN_AMOUNT) {
      setError(strings.withdraw.minAmount);
      return;
    }
    if (amount > balance) {
      setError(strings.withdraw.exceedsBalance);
      return;
    }
    const r = withdraw({ amount });
    if (!r.ok) {
      setError(
        r.reason === "insufficient"
          ? strings.withdraw.exceedsBalance
          : strings.withdraw.minAmount,
      );
      return;
    }
    setSuccess(true);
  }

  const exceeds = amount > balance;

  return (
    <Modal open={open} onClose={handleClose} title={strings.withdraw.title}>
      {success ? (
        <SuccessView
          title={strings.withdraw.successTitle}
          hint={strings.withdraw.successHint}
          amount={amount}
          currency={strings.wallet.currencyShort}
          formatNumber={formatNumber}
          onClose={handleClose}
        />
      ) : (
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl bg-black/30 border border-muted/40 px-4 py-3">
            <p className="text-[11px] uppercase tracking-wider text-textSecondary">
              {strings.withdraw.available}
            </p>
            <p className="text-2xl font-bold text-textPrimary tabular-nums">
              {formatNumber(balance)}{" "}
              <span className="text-xs text-textSecondary font-normal">
                {strings.wallet.currencyShort}
              </span>
            </p>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-wider text-textSecondary mb-2">
              {strings.withdraw.amountLabel}
            </p>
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
              invalid={exceeds}
            />
            <div className="flex justify-end mt-2">
              <button
                type="button"
                onClick={() => {
                  setAmount(balance);
                  setError(null);
                }}
                className="text-[11px] text-accent hover:text-accent-300"
              >
                {strings.bet.max} ({formatNumber(balance)})
              </button>
            </div>
            {error && (
              <p className="text-xs text-danger-400 mt-2">{error}</p>
            )}
          </div>

          <div className="rounded-2xl bg-accent/10 border border-accent/30 px-4 py-3">
            <p className="text-[11px] text-accent-300 leading-relaxed">
              {strings.withdraw.kycNotice}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" onClick={handleClose}>
              {strings.withdraw.cancel}
            </Button>
            <Button
              variant="primary"
              onClick={handleConfirm}
              disabled={amount < MIN_AMOUNT || exceeds}
            >
              {strings.withdraw.confirm}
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
      <div className="w-12 h-12 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center text-accent text-2xl font-bold mb-3">
        ✓
      </div>
      <p className="text-base font-semibold text-textPrimary">{title}</p>
      <p className="text-sm text-textSecondary mt-1">{hint}</p>
      <p className="text-3xl font-bold text-accent tabular-nums mt-3">
        −{formatNumber(amount)}{" "}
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
