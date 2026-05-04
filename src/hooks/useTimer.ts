import { useEffect } from "react";
import { useGameStore } from "@/store/useGameStore";

export function useTimer() {
  const isLocked = useGameStore((s) => s.isLocked);
  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);
  const tickTimer = useGameStore((s) => s.tickTimer);

  const status = fightCard.bouts[currentBoutIndex]?.status;

  useEffect(() => {
    if (isLocked || status !== "live") return;
    const id = window.setInterval(() => {
      tickTimer();
    }, 1000);
    return () => window.clearInterval(id);
  }, [isLocked, status, tickTimer]);
}
