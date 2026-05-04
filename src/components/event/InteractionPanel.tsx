import { Card } from "@/components/shared/Card";
import { BalanceDisplay } from "@/components/wallet/BalanceDisplay";
import { Timer } from "@/components/event/Timer";
import { BettingStatusBanner } from "@/components/event/BettingStatusBanner";
import { GalloSelector } from "@/components/market/GalloSelector";
import { BetInput } from "@/components/market/BetInput";
import { ActionButtons } from "@/components/market/ActionButtons";
import { ResultDisplay } from "@/components/event/ResultDisplay";
import { SessionSummary } from "@/components/event/SessionSummary";
import { useGameStore } from "@/store/useGameStore";

export function InteractionPanel() {
  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);

  const isLastBout = currentBoutIndex >= fightCard.bouts.length - 1;
  const isCardComplete =
    isLastBout && fightCard.bouts[currentBoutIndex]?.status === "settled";

  if (isCardComplete) {
    return (
      <div className="flex flex-col gap-4">
        <Card>
          <BalanceDisplay />
        </Card>
        <SessionSummary />
        <ResultDisplay />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <BalanceDisplay />
      </Card>

      <Card>
        <Timer />
      </Card>

      <Card padded={false}>
        <BettingStatusBanner />
        <div className="flex flex-col gap-4 p-5">
          <GalloSelector />
          <BetInput />
          <ActionButtons />
        </div>
      </Card>

      <ResultDisplay />
    </div>
  );
}
