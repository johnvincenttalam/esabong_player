import { AnimatePresence, motion } from "framer-motion";
import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";

export function ResultDisplay() {
  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);
  const lastResult = useGameStore((s) => s.lastResult);
  const errorCode = useGameStore((s) => s.errorCode);
  const isCashedOut = useGameStore((s) => s.isCashedOut);
  const cashOutValue = useGameStore((s) => s.cashOutValue);
  const stakeLocked = useGameStore((s) => s.stakeLocked);
  const { strings, formatNumber } = useI18n();

  const errorMessage = errorCode ? strings.errors[errorCode] : null;
  const bout = fightCard.bouts[currentBoutIndex];

  // Pre-settlement cash-out banner (after cashOut, before settle)
  const showCashOutBanner =
    isCashedOut && !lastResult && cashOutValue !== null;

  const winnerName =
    lastResult?.winner && bout ? bout.gallos[lastResult.winner].name : null;
  const winnerColorLabel =
    lastResult?.winner === "rojo"
      ? strings.gallo.rojoShort
      : lastResult?.winner === "verde"
        ? strings.gallo.verdeShort
        : null;
  const winnerCls =
    lastResult?.winner === "rojo" ? "text-danger-400" : "text-primary-400";

  const headlineCls = (() => {
    if (!lastResult) return "text-textPrimary";
    switch (lastResult.outcome) {
      case "win":
        return "text-primary-400";
      case "lose":
        return "text-danger-400";
      case "cashout":
        return "text-accent";
      case "noBet":
      default:
        return "text-textPrimary";
    }
  })();

  const headlineText = (() => {
    if (!lastResult) return "";
    switch (lastResult.outcome) {
      case "win":
        return strings.result.won;
      case "lose":
        return strings.result.lost;
      case "cashout":
        return strings.result.cashedOut;
      case "noBet":
      default:
        return strings.result.noBet;
    }
  })();

  const cardBorderCls = (() => {
    if (!lastResult) return "";
    switch (lastResult.outcome) {
      case "win":
        return "border-primary/40 bg-primary/10";
      case "lose":
        return "border-danger/40 bg-danger/10";
      case "cashout":
        return "border-accent/40 bg-accent/10";
      case "noBet":
      default:
        return "border-muted/40 bg-white/[0.02]";
    }
  })();

  return (
    <AnimatePresence mode="wait">
      {errorMessage && (
        <motion.div
          key={`error-${errorCode}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="rounded-2xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger-400"
        >
          {errorMessage}
        </motion.div>
      )}

      {showCashOutBanner && (
        <motion.div
          key="cashout-banner"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-textSecondary">
                {strings.result.cashedOut}
              </p>
              <p className="text-base font-semibold text-accent">
                {formatNumber(cashOutValue)}{" "}
                <span className="text-xs text-textSecondary font-normal">
                  / {formatNumber(stakeLocked)}
                </span>
              </p>
            </div>
            <p className="text-[11px] text-textSecondary">
              {strings.result.cashOutHint}
            </p>
          </div>
        </motion.div>
      )}

      {lastResult && (
        <motion.div
          key={`result-${lastResult.boutId}-${lastResult.outcome}`}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className={[
            "rounded-2xl px-4 py-4 border",
            cardBorderCls,
          ].join(" ")}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-textSecondary">
                {strings.result.title}
              </p>
              <p className={`text-2xl font-display font-bold ${headlineCls}`}>
                {headlineText}
              </p>
            </div>
            {winnerName && (
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-wider text-textSecondary">
                  {strings.result.winner}
                </p>
                <p className="text-base font-semibold text-textPrimary">
                  {winnerName}
                </p>
                <p
                  className={`text-[11px] uppercase tracking-wider ${winnerCls}`}
                >
                  {winnerColorLabel}
                </p>
              </div>
            )}
          </div>
          {lastResult.stake > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-black/30 px-3 py-2">
                <p className="text-[11px] text-textSecondary">
                  {strings.result.stake}
                </p>
                <p className="font-semibold tabular-nums text-textPrimary">
                  {formatNumber(lastResult.stake)}
                </p>
              </div>
              <div className="rounded-xl bg-black/30 px-3 py-2">
                <p className="text-[11px] text-textSecondary">
                  {strings.result.payout}
                </p>
                <p
                  className={`font-semibold tabular-nums ${
                    lastResult.outcome === "win"
                      ? "text-accent"
                      : lastResult.outcome === "cashout"
                        ? "text-accent"
                        : "text-textPrimary"
                  }`}
                >
                  {formatNumber(lastResult.payout)}
                </p>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
