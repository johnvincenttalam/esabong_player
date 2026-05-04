import { useEffect } from "react";
import { useGameStore } from "@/store/useGameStore";

const TICK_MS = 1500;

export function useCrowdSim() {
  const isLocked = useGameStore((s) => s.isLocked);
  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);
  const simulateCrowdTick = useGameStore((s) => s.simulateCrowdTick);

  const status = fightCard.bouts[currentBoutIndex]?.status;

  useEffect(() => {
    if (isLocked || status !== "live") return;
    const id = window.setInterval(() => {
      simulateCrowdTick();
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [isLocked, status, simulateCrowdTick]);
}
