import { motion } from "framer-motion";
import { useGameStore } from "@/store/useGameStore";
import type { Gallo, GalloColor, Pool } from "@/types";
import { useI18n } from "@/i18n";
import {
  calculateMultiplier,
  poolShare,
  poolTotal,
  projectMultiplier,
} from "@/utils/gameLogic";

interface ColorSkin {
  bgActive: string;
  border: string;
  ring: string;
  accentText: string;
  barFill: string;
}

const COLOR_SKINS: Record<GalloColor, ColorSkin> = {
  rojo: {
    bgActive: "bg-danger/10",
    border: "border-danger/60",
    ring: "bg-danger",
    accentText: "text-danger-400",
    barFill: "bg-danger",
  },
  verde: {
    bgActive: "bg-primary/10",
    border: "border-primary/60",
    ring: "bg-primary",
    accentText: "text-primary-400",
    barFill: "bg-primary",
  },
};

export function GalloSelector() {
  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);
  const pools = useGameStore((s) => s.pools);
  const selectedColor = useGameStore((s) => s.selectedColor);
  const selectColor = useGameStore((s) => s.selectColor);
  const isLocked = useGameStore((s) => s.isLocked);
  const hasBetPlaced = useGameStore((s) => s.hasBetPlaced);
  const betAmount = useGameStore((s) => s.betAmount);
  const { strings, formatNumber } = useI18n();

  const bout = fightCard.bouts[currentBoutIndex];
  if (!bout) return null;

  const pool = pools[bout.id];
  const total = pool ? poolTotal(pool) : 0;
  const disabled = isLocked || hasBetPlaced;
  const colors: GalloColor[] = ["rojo", "verde"];
  const referenceAmount = betAmount > 0 ? betAmount : 100;

  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <p className="text-[11px] uppercase tracking-wider text-textSecondary">
          {strings.options.sectionTitle}
        </p>
        {pool && (
          <p className="text-[11px] text-textSecondary tabular-nums">
            {strings.pool.totalLabel}{" "}
            <span className="text-textPrimary font-semibold">
              {formatNumber(total)}
            </span>
          </p>
        )}
      </div>

      {pool && <VolumeBar pool={pool} strings={strings} />}

      <div className="grid grid-cols-2 gap-3 mt-3">
        {colors.map((color) => {
          const gallo = bout.gallos[color];
          const skin = COLOR_SKINS[color];
          const isActive = selectedColor === color;
          const colorLabel =
            color === "rojo" ? strings.gallo.rojoShort : strings.gallo.verdeShort;
          const multiplier = pool ? calculateMultiplier(pool, color) : 0;
          const projectedM = pool
            ? projectMultiplier(pool, color, referenceAmount)
            : 0;
          const projectedReturn = Math.round(referenceAmount * projectedM);

          return (
            <motion.button
              key={color}
              type="button"
              onClick={() => selectColor(color)}
              disabled={disabled}
              whileHover={disabled ? undefined : { y: -2 }}
              whileTap={disabled ? undefined : { scale: 0.98 }}
              className={[
                "relative overflow-hidden rounded-2xl p-4 text-left",
                "border transition-colors duration-150",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                isActive
                  ? `${skin.border} ${skin.bgActive}`
                  : "border-muted/40 hover:border-muted bg-white/[0.02]",
              ].join(" ")}
            >
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider ${skin.accentText}`}
              >
                <span className={`w-2 h-2 rounded-full ${skin.ring}`} />
                {colorLabel}
              </span>

              <div className="mt-2 mb-3">
                <p
                  className={`text-3xl font-display font-black tabular-nums leading-none ${skin.accentText}`}
                >
                  {multiplier.toFixed(2)}
                  <span className="text-xl font-bold opacity-70">×</span>
                </p>
                {pool && (
                  <p className="mt-1 text-[10px] tabular-nums text-textSecondary">
                    <span>{formatNumber(referenceAmount)}</span>
                    <span className="opacity-50 mx-1">→</span>
                    <span className="text-textPrimary font-semibold">
                      {formatNumber(projectedReturn)}
                    </span>
                  </p>
                )}
              </div>

              <p className="text-base font-bold text-textPrimary leading-tight">
                {gallo.name}
              </p>
              <GalloMeta
                gallo={gallo}
                formatNumber={formatNumber}
                strings={strings}
              />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function VolumeBar({
  pool,
  strings,
}: {
  pool: Pool;
  strings: ReturnType<typeof useI18n>["strings"];
}) {
  const rojoShare = poolShare(pool, "rojo");
  const verdeShare = 1 - rojoShare;
  const rojoPct = Math.round(rojoShare * 100);
  const verdePct = 100 - rojoPct;

  return (
    <div>
      <div className="flex items-center gap-1 h-2 rounded-full overflow-hidden bg-white/5">
        <motion.div
          className="h-full bg-danger"
          initial={false}
          animate={{ width: `${rojoShare * 100}%` }}
          transition={{ ease: "easeOut", duration: 0.6 }}
        />
        <motion.div
          className="h-full bg-primary flex-1"
          initial={false}
          animate={{ width: `${verdeShare * 100}%` }}
          transition={{ ease: "easeOut", duration: 0.6 }}
        />
      </div>
      <div className="flex items-center justify-between mt-1 text-[10px] text-textSecondary">
        <span className="text-danger-400 tabular-nums">
          {strings.gallo.rojoShort} {rojoPct}%
        </span>
        <span className="text-primary-400 tabular-nums">
          {verdePct}% {strings.gallo.verdeShort}
        </span>
      </div>
    </div>
  );
}

function GalloMeta({
  gallo,
  formatNumber,
  strings,
}: {
  gallo: Gallo;
  formatNumber: (n: number) => string;
  strings: { gallo: { weightUnit: string; record: string } };
}) {
  return (
    <div className="mt-2 space-y-0.5 text-[11px] text-textSecondary leading-snug">
      <p className="truncate" title={gallo.breeder}>
        {gallo.breeder}
      </p>
      <p className="tabular-nums">
        {formatNumber(gallo.weightGrams)}
        {strings.gallo.weightUnit}
        <span className="opacity-40 mx-1.5">·</span>
        {strings.gallo.record} {gallo.record.wins}-{gallo.record.losses}
      </p>
    </div>
  );
}
