import { Card } from "@/components/shared/Card";
import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";
import eventStream from "@/assets/event-stream.jpg";

export function VideoPanel() {
  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);
  const isLocked = useGameStore((s) => s.isLocked);
  const { strings } = useI18n();

  const bout = fightCard.bouts[currentBoutIndex];
  if (!bout) return null;

  const status = bout.status;

  const statusLabel =
    status === "settled"
      ? strings.status.settled
      : status === "locked" || isLocked
        ? strings.status.locked
        : strings.status.live;

  const statusColor =
    status === "settled"
      ? "bg-primary"
      : status === "locked" || isLocked
        ? "bg-accent text-slate-950"
        : "bg-danger";

  const boutTitle = `${strings.card.boutLabel} ${bout.number} ${strings.card.of} ${fightCard.bouts.length}`;
  const matchup = `${bout.gallos.rojo.name} vs ${bout.gallos.verde.name}`;
  const viewerCount = 1240 + bout.number * 437;

  return (
    <Card padded={false} className="overflow-hidden">
      <div className="relative aspect-video w-full bg-black">
        <img
          src={eventStream}
          alt={strings.video.streamLabel}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 via-black/30 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />

        <div className="absolute top-4 left-4 flex items-center gap-2">
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider ${statusColor} text-white shadow-soft`}
          >
            {status === "live" && !isLocked ? (
              <span className="relative inline-flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-white animate-ping" />
                <span className="relative w-2 h-2 rounded-full bg-white" />
              </span>
            ) : null}
            {statusLabel}
          </div>
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur text-[10px] text-white/80 border border-white/10">
            <svg
              aria-hidden
              viewBox="0 0 16 16"
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="8" cy="8" r="2.5" />
              <path d="M2 8c1.5-3 3.6-4.5 6-4.5S12.5 5 14 8c-1.5 3-3.6 4.5-6 4.5S3.5 11 2 8z" />
            </svg>
            <span className="tabular-nums">
              {viewerCount.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur text-[11px] text-white/85 border border-white/10">
          {boutTitle}
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-white/60">
              {strings.video.nowFighting}
            </p>
            <p className="text-base font-semibold text-white truncate drop-shadow">
              {matchup}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-white/70 shrink-0">
            <span className="px-2 py-0.5 rounded-md bg-black/50 backdrop-blur border border-white/10">
              {strings.video.quality}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-black/50 backdrop-blur border border-white/10">
              {strings.video.resolution}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
