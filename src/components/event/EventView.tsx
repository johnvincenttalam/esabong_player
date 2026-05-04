import { VideoPanel } from "@/components/event/VideoPanel";
import { InteractionPanel } from "@/components/event/InteractionPanel";
import { FightCard } from "@/components/event/FightCard";
import { ResultsHistory } from "@/components/event/ResultsHistory";
import { useTimer } from "@/hooks/useTimer";
import { useCrowdSim } from "@/hooks/useCrowdSim";

export function EventView() {
  useTimer();
  useCrowdSim();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-5">
      <div className="flex flex-col gap-4">
        <VideoPanel />
        <FightCard />
        <ResultsHistory />
      </div>
      <div>
        <InteractionPanel />
      </div>
    </div>
  );
}
