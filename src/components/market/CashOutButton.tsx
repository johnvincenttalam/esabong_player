import { motion } from "framer-motion";
import { useGameStore, useCurrentCashOutValue } from "@/store/useGameStore";
import { useI18n } from "@/i18n";

export function CashOutButton() {
  const cashOut = useGameStore((s) => s.cashOut);
  const stakeLocked = useGameStore((s) => s.stakeLocked);
  const value = useCurrentCashOutValue();
  const { strings, formatNumber } = useI18n();

  if (value === null) return null;

  const delta = value - stakeLocked;
  const deltaCls =
    delta > 0
      ? "text-primary-400"
      : delta < 0
        ? "text-danger-400"
        : "text-textSecondary";
  const deltaSign = delta > 0 ? "+" : delta < 0 ? "" : "±";

  return (
    <motion.button
      type="button"
      onClick={cashOut}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={[
        "w-full inline-flex items-center justify-between gap-2",
        "rounded-full px-5 py-3",
        "bg-accent/10 hover:bg-accent/15 border border-accent/40",
        "text-accent transition-colors duration-150",
      ].join(" ")}
    >
      <span className="flex items-baseline gap-2">
        <span className="text-sm font-semibold uppercase tracking-wider">
          {strings.actions.cashOut}
        </span>
      </span>
      <span className="flex items-baseline gap-2 tabular-nums">
        <span className={`text-[11px] ${deltaCls}`}>
          {deltaSign}
          {formatNumber(Math.abs(delta))}
        </span>
        <span className="text-base font-bold text-accent">
          {formatNumber(value)}
        </span>
      </span>
    </motion.button>
  );
}
