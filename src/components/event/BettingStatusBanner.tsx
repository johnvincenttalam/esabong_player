import { motion } from "framer-motion";
import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";

type BannerTone = "open" | "locked" | "settled" | "scheduled";

const TONE_STYLES: Record<
  BannerTone,
  { bar: string; text: string; dot: string; pulse: boolean }
> = {
  open: {
    bar: "bg-primary/15 border-primary/40",
    text: "text-primary-400",
    dot: "bg-primary",
    pulse: true,
  },
  locked: {
    bar: "bg-accent/10 border-accent/40",
    text: "text-accent",
    dot: "bg-accent",
    pulse: false,
  },
  settled: {
    bar: "bg-muted/20 border-muted/40",
    text: "text-textSecondary",
    dot: "bg-textSecondary",
    pulse: false,
  },
  scheduled: {
    bar: "bg-muted/20 border-muted/40",
    text: "text-textSecondary",
    dot: "bg-textSecondary",
    pulse: false,
  },
};

export function BettingStatusBanner() {
  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);
  const isLocked = useGameStore((s) => s.isLocked);
  const { strings } = useI18n();

  const bout = fightCard.bouts[currentBoutIndex];
  if (!bout) return null;

  const tone: BannerTone =
    bout.status === "settled"
      ? "settled"
      : bout.status === "scheduled"
        ? "scheduled"
        : isLocked || bout.status === "locked"
          ? "locked"
          : "open";

  const label = strings.betting[tone];
  const style = TONE_STYLES[tone];
  const boutLabel = `${strings.card.boutLabel} ${bout.number}/${fightCard.bouts.length}`;

  return (
    <div
      className={`flex items-center justify-between px-4 py-2 border-b ${style.bar}`}
    >
      <span
        className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider ${style.text}`}
      >
        <span className="relative inline-flex w-2 h-2">
          {style.pulse && (
            <motion.span
              className={`absolute inset-0 rounded-full ${style.dot}`}
              animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <span className={`relative w-2 h-2 rounded-full ${style.dot}`} />
        </span>
        {label}
      </span>
      <span className="text-[10px] uppercase tracking-wider text-textSecondary tabular-nums">
        {boutLabel}
      </span>
    </div>
  );
}
