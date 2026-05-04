import { Button } from "@/components/shared/Button";
import { useGameStore } from "@/store/useGameStore";
import { useSelfExclusionStatus } from "@/store/useLimitsStore";
import { useI18n } from "@/i18n";
import { CashOutButton } from "@/components/market/CashOutButton";
import { isDebugMode } from "@/utils/debugMode";

export function ActionButtons() {
  const placeBet = useGameStore((s) => s.placeBet);
  const settleGame = useGameStore((s) => s.settleGame);
  const advanceBout = useGameStore((s) => s.advanceBout);
  const lockGame = useGameStore((s) => s.lockGame);

  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);
  const isLocked = useGameStore((s) => s.isLocked);
  const hasBetPlaced = useGameStore((s) => s.hasBetPlaced);
  const isCashedOut = useGameStore((s) => s.isCashedOut);
  const lastResult = useGameStore((s) => s.lastResult);
  const selectedColor = useGameStore((s) => s.selectedColor);
  const betAmount = useGameStore((s) => s.betAmount);
  const balance = useGameStore((s) => s.balance);
  const selfExclusion = useSelfExclusionStatus();
  const { strings } = useI18n();

  const bout = fightCard.bouts[currentBoutIndex];
  const isLastBout = currentBoutIndex >= fightCard.bouts.length - 1;
  const isSettled = bout?.status === "settled";

  const canPlace =
    !selfExclusion.active &&
    !isLocked &&
    !hasBetPlaced &&
    !!selectedColor &&
    betAmount > 0 &&
    betAmount <= balance;

  const canCashOut = hasBetPlaced && !isLocked && !isCashedOut;

  if (isSettled) {
    return (
      <div className="grid grid-cols-1 gap-2">
        <Button
          size="lg"
          variant="primary"
          onClick={advanceBout}
          disabled={isLastBout}
        >
          {isLastBout ? strings.actions.cardComplete : strings.actions.nextBout}
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-2">
      {canCashOut ? (
        <CashOutButton />
      ) : (
        <Button
          size="lg"
          variant="primary"
          onClick={placeBet}
          disabled={!canPlace}
        >
          {hasBetPlaced
            ? isCashedOut
              ? strings.actions.cashedOut
              : strings.actions.entryPlaced
            : strings.actions.placeEntry}
        </Button>
      )}
      {isDebugMode && (
        <div className="grid grid-cols-2 gap-2">
          <Button
            size="md"
            variant="secondary"
            onClick={lockGame}
            disabled={isLocked}
            title={strings.actions.lockNowTitle}
          >
            {strings.actions.lockNow}
          </Button>
          <Button
            size="md"
            variant="secondary"
            onClick={settleGame}
            disabled={!!lastResult}
            title={strings.actions.settleDevTitle}
          >
            {strings.actions.settleDev}
          </Button>
        </div>
      )}
    </div>
  );
}
