import type { GalloColor, Pool } from "@/types";

export const HOUSE_CUT = 0.05;
export const CASHOUT_FACTOR = 0.92;
export const INITIAL_BALANCE = 1000;
export const ROUND_SECONDS = 20;

export type ValidationErrorCode =
  | "locked"
  | "selectOption"
  | "positiveAmount"
  | "exceedsBalance";

export type ValidationResult =
  | { ok: true }
  | { ok: false; code: ValidationErrorCode };

export function validateBet(params: {
  selectedColor: GalloColor | null;
  amount: number;
  balance: number;
  isLocked: boolean;
}): ValidationResult {
  const { selectedColor, amount, balance, isLocked } = params;

  if (isLocked) return { ok: false, code: "locked" };
  if (!selectedColor) return { ok: false, code: "selectOption" };
  if (!Number.isFinite(amount) || amount <= 0) {
    return { ok: false, code: "positiveAmount" };
  }
  if (amount > balance) return { ok: false, code: "exceedsBalance" };
  return { ok: true };
}

export function poolTotal(pool: Pool): number {
  return pool.rojo + pool.verde;
}

export function poolShare(pool: Pool, side: GalloColor): number {
  const total = poolTotal(pool);
  if (total <= 0) return 0.5;
  return pool[side] / total;
}

export function calculateMultiplier(
  pool: Pool,
  side: GalloColor,
  houseCut: number = HOUSE_CUT,
): number {
  const sidePool = pool[side];
  if (sidePool <= 0) return 0;
  return (poolTotal(pool) * (1 - houseCut)) / sidePool;
}

export function calculatePayout(
  pool: Pool,
  side: GalloColor,
  stake: number,
  houseCut: number = HOUSE_CUT,
): number {
  return Math.round(stake * calculateMultiplier(pool, side, houseCut));
}

export function projectMultiplier(
  pool: Pool,
  side: GalloColor,
  addedStake: number,
  houseCut: number = HOUSE_CUT,
): number {
  if (addedStake <= 0) return calculateMultiplier(pool, side, houseCut);
  const projected: Pool = {
    rojo: pool.rojo + (side === "rojo" ? addedStake : 0),
    verde: pool.verde + (side === "verde" ? addedStake : 0),
  };
  return calculateMultiplier(projected, side, houseCut);
}

export function calculateCashOutValue(params: {
  pool: Pool;
  side: GalloColor;
  stake: number;
  lockedMultiplier: number;
  cashoutFactor?: number;
  houseCut?: number;
}): number {
  const {
    pool,
    side,
    stake,
    lockedMultiplier,
    cashoutFactor = CASHOUT_FACTOR,
    houseCut = HOUSE_CUT,
  } = params;
  const currentMultiplier = calculateMultiplier(pool, side, houseCut);
  if (currentMultiplier <= 0) return 0;
  const value = stake * (lockedMultiplier / currentMultiplier) * cashoutFactor;
  return Math.max(0, Math.round(value));
}

export function pickRandomWinner(): GalloColor {
  return Math.random() < 0.5 ? "rojo" : "verde";
}
