import { motion } from "framer-motion";
import { useGameStore } from "@/store/useGameStore";
import { ROUND_SECONDS } from "@/utils/gameLogic";
import { useI18n } from "@/i18n";

export function Timer() {
  const timer = useGameStore((s) => s.timer);
  const isLocked = useGameStore((s) => s.isLocked);
  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);
  const { strings } = useI18n();

  const status = fightCard.bouts[currentBoutIndex]?.status;
  const pct = Math.max(0, Math.min(1, timer / ROUND_SECONDS));
  const danger = timer <= 5 && !isLocked && status === "live";

  const label =
    status === "settled"
      ? strings.timer.settled
      : isLocked || status === "locked"
        ? strings.timer.locked
        : strings.timer.closesIn;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <p className="text-[11px] uppercase tracking-wider text-textSecondary">
          {label}
        </p>
        <motion.span
          key={timer}
          initial={{ scale: 0.95, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`tabular-nums text-2xl font-display font-bold ${
            danger ? "text-danger-400" : "text-textPrimary"
          }`}
        >
          {String(timer).padStart(2, "0")}s
        </motion.span>
      </div>
      <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${
            danger
              ? "bg-gradient-to-r from-danger to-accent"
              : "bg-gradient-to-r from-primary via-accent to-danger"
          }`}
          initial={false}
          animate={{ width: `${pct * 100}%` }}
          transition={{ ease: "linear", duration: 0.9 }}
        />
      </div>
    </div>
  );
}
