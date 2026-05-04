import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";
import { projectMultiplier } from "@/utils/gameLogic";
import { Input } from "@/components/shared/Input";

const QUICK_AMOUNTS = [50, 100, 250, 500, 1000];

export function BetInput() {
  const balance = useGameStore((s) => s.balance);
  const betAmount = useGameStore((s) => s.betAmount);
  const setBetAmount = useGameStore((s) => s.setBetAmount);
  const isLocked = useGameStore((s) => s.isLocked);
  const hasBetPlaced = useGameStore((s) => s.hasBetPlaced);
  const selectedColor = useGameStore((s) => s.selectedColor);
  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);
  const pools = useGameStore((s) => s.pools);
  const { strings, formatNumber } = useI18n();

  const disabled = isLocked || hasBetPlaced;

  const bout = fightCard.bouts[currentBoutIndex];
  const pool = bout ? pools[bout.id] : undefined;
  const projectedMultiplier =
    pool && selectedColor && betAmount > 0
      ? projectMultiplier(pool, selectedColor, betAmount)
      : null;
  const projectedPayout =
    projectedMultiplier !== null
      ? Math.round(betAmount * projectedMultiplier)
      : null;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <p className="text-[11px] uppercase tracking-wider text-textSecondary">
          {strings.bet.amountLabel}
        </p>
        <div className="flex items-center gap-3">
          {betAmount > 0 && !disabled && (
            <button
              type="button"
              onClick={() => setBetAmount(0)}
              className="text-[11px] text-textSecondary hover:text-textPrimary uppercase tracking-wider"
            >
              {strings.bet.clear}
            </button>
          )}
          <button
            type="button"
            disabled={disabled}
            onClick={() => setBetAmount(balance)}
            className="text-[11px] text-accent hover:text-accent-300 disabled:opacity-40"
          >
            {strings.bet.max} ({formatNumber(balance)})
          </button>
        </div>
      </div>

      <Input
        type="number"
        inputMode="numeric"
        min={0}
        value={betAmount === 0 ? "" : betAmount}
        onChange={(e) => {
          const v = e.target.value;
          setBetAmount(v === "" ? 0 : Number(v));
        }}
        placeholder="0"
        disabled={disabled}
        trailing={strings.wallet.currencyShort}
      />

      <div className="mt-2 grid grid-cols-5 gap-2">
        {QUICK_AMOUNTS.map((amt) => {
          const wouldExceed = betAmount + amt > balance;
          return (
            <button
              key={amt}
              type="button"
              disabled={disabled || wouldExceed}
              onClick={() => setBetAmount(betAmount + amt)}
              className={[
                "px-2 py-1.5 rounded-lg text-xs font-semibold tabular-nums",
                "bg-white/5 hover:bg-accent/10 hover:border-accent/40 hover:text-accent",
                "border border-muted/40 transition-colors",
                "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white/5 disabled:hover:border-muted/40 disabled:hover:text-textPrimary",
              ].join(" ")}
            >
              +{amt >= 1000 ? `${amt / 1000}k` : amt}
            </button>
          );
        })}
      </div>

      {projectedPayout !== null && projectedMultiplier !== null && (
        <div className="mt-3 flex items-center justify-between text-[11px]">
          <span className="text-textSecondary">{strings.bet.projectedPayout}</span>
          <span className="tabular-nums">
            <span className="text-textSecondary mr-2">
              @ {projectedMultiplier.toFixed(2)}×
            </span>
            <span className="text-accent font-semibold">
              {formatNumber(projectedPayout)}
            </span>
          </span>
        </div>
      )}
    </div>
  );
}
