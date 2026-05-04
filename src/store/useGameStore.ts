import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  BoutResult,
  FightCard,
  GalloColor,
  Pool,
  SettlementOutcome,
} from "@/types";
import {
  INITIAL_BALANCE,
  ROUND_SECONDS,
  calculateCashOutValue,
  calculateMultiplier,
  pickRandomWinner,
  projectMultiplier,
  validateBet,
  type ValidationErrorCode,
} from "@/utils/gameLogic";
import { initialFightCard, initialPools } from "@/data/fightCard";

interface GameState {
  balance: number;
  fightCard: FightCard;
  pools: Record<string, Pool>;
  currentBoutIndex: number;
  selectedColor: GalloColor | null;
  betAmount: number;
  stakeLocked: number;
  lockedMultiplier: number | null;
  isLocked: boolean;
  hasBetPlaced: boolean;
  isCashedOut: boolean;
  cashOutValue: number | null;
  timer: number;
  errorCode: ValidationErrorCode | null;
  results: BoutResult[];
  lastResult: BoutResult | null;

  selectColor: (color: GalloColor) => void;
  setBetAmount: (amount: number) => void;
  placeBet: () => void;
  cashOut: () => void;
  tickTimer: () => void;
  lockGame: () => void;
  settleGame: () => void;
  advanceBout: () => void;
  resetCard: () => void;
  simulateCrowdTick: () => void;
  clearError: () => void;
  creditBalance: (amount: number) => void;
  debitBalance: (amount: number) => boolean;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
  balance: INITIAL_BALANCE,
  fightCard: initialFightCard,
  pools: initialPools,
  currentBoutIndex: 0,
  selectedColor: null,
  betAmount: 0,
  stakeLocked: 0,
  lockedMultiplier: null,
  isLocked: false,
  hasBetPlaced: false,
  isCashedOut: false,
  cashOutValue: null,
  timer: ROUND_SECONDS,
  errorCode: null,
  results: [],
  lastResult: null,

  selectColor: (color) => {
    if (get().isLocked || get().hasBetPlaced) return;
    set({ selectedColor: color, errorCode: null });
  },

  setBetAmount: (amount) => {
    if (get().isLocked || get().hasBetPlaced) return;
    const clean = Number.isFinite(amount) && amount >= 0 ? amount : 0;
    set({ betAmount: clean, errorCode: null });
  },

  placeBet: () => {
    const {
      selectedColor,
      betAmount,
      balance,
      isLocked,
      pools,
      fightCard,
      currentBoutIndex,
    } = get();
    const v = validateBet({
      selectedColor,
      amount: betAmount,
      balance,
      isLocked,
    });
    if (!v.ok) {
      set({ errorCode: v.code });
      return;
    }
    const bout = fightCard.bouts[currentBoutIndex];
    if (!bout || !selectedColor) return;

    const pool = pools[bout.id];
    const lockedMultiplier = projectMultiplier(pool, selectedColor, betAmount);
    const updatedPool: Pool = {
      ...pool,
      [selectedColor]: pool[selectedColor] + betAmount,
    };

    set({
      balance: balance - betAmount,
      stakeLocked: betAmount,
      lockedMultiplier,
      hasBetPlaced: true,
      errorCode: null,
      pools: { ...pools, [bout.id]: updatedPool },
    });
  },

  cashOut: () => {
    const {
      hasBetPlaced,
      isLocked,
      isCashedOut,
      lockedMultiplier,
      stakeLocked,
      selectedColor,
      pools,
      fightCard,
      currentBoutIndex,
      balance,
    } = get();
    if (
      !hasBetPlaced ||
      isLocked ||
      isCashedOut ||
      lockedMultiplier === null ||
      !selectedColor
    ) {
      return;
    }
    const bout = fightCard.bouts[currentBoutIndex];
    if (!bout) return;
    const pool = pools[bout.id];
    if (!pool) return;

    const value = calculateCashOutValue({
      pool,
      side: selectedColor,
      stake: stakeLocked,
      lockedMultiplier,
    });

    const updatedPool: Pool = {
      ...pool,
      [selectedColor]: Math.max(0, pool[selectedColor] - stakeLocked),
    };

    set({
      balance: balance + value,
      isCashedOut: true,
      cashOutValue: value,
      pools: { ...pools, [bout.id]: updatedPool },
    });
  },

  tickTimer: () => {
    const { timer, isLocked, fightCard, currentBoutIndex } = get();
    const status = fightCard.bouts[currentBoutIndex]?.status;
    if (isLocked || status === "settled") return;
    if (timer <= 1) {
      const updated = patchBoutStatus(fightCard, currentBoutIndex, "locked");
      set({ timer: 0, isLocked: true, fightCard: updated });
    } else {
      set({ timer: timer - 1 });
    }
  },

  lockGame: () => {
    const { fightCard, currentBoutIndex } = get();
    const updated = patchBoutStatus(fightCard, currentBoutIndex, "locked");
    set({ isLocked: true, timer: 0, fightCard: updated });
  },

  settleGame: () => {
    const {
      fightCard,
      currentBoutIndex,
      selectedColor,
      stakeLocked,
      hasBetPlaced,
      isCashedOut,
      cashOutValue,
      lockedMultiplier,
      balance,
      results,
    } = get();

    const bout = fightCard.bouts[currentBoutIndex];
    if (!bout) return;

    const winner = pickRandomWinner();

    let outcome: SettlementOutcome;
    let payout: number;
    let balanceDelta: number;

    if (isCashedOut) {
      outcome = "cashout";
      payout = cashOutValue ?? 0;
      balanceDelta = 0;
    } else if (!hasBetPlaced || !selectedColor || lockedMultiplier === null) {
      outcome = "noBet";
      payout = 0;
      balanceDelta = 0;
    } else if (selectedColor === winner) {
      outcome = "win";
      payout = Math.round(stakeLocked * lockedMultiplier);
      balanceDelta = payout;
    } else {
      outcome = "lose";
      payout = 0;
      balanceDelta = 0;
    }

    const result: BoutResult = {
      id: newResultId(),
      boutId: bout.id,
      boutNumber: bout.number,
      winner,
      userPick: hasBetPlaced ? selectedColor : null,
      outcome,
      stake: hasBetPlaced ? stakeLocked : 0,
      payout,
      lockedMultiplier,
      settledAt: new Date().toISOString(),
    };

    const updated: FightCard = {
      ...fightCard,
      bouts: fightCard.bouts.map((b, i) =>
        i === currentBoutIndex ? { ...b, status: "settled", winner } : b,
      ),
    };

    set({
      fightCard: updated,
      isLocked: true,
      lastResult: result,
      results: [...results, result],
      balance: balance + balanceDelta,
    });
  },

  advanceBout: () => {
    const { fightCard, currentBoutIndex } = get();
    const next = currentBoutIndex + 1;
    if (next >= fightCard.bouts.length) {
      return;
    }
    const updated: FightCard = {
      ...fightCard,
      bouts: fightCard.bouts.map((b, i) =>
        i === next ? { ...b, status: "live" } : b,
      ),
    };
    set({
      fightCard: updated,
      currentBoutIndex: next,
      selectedColor: null,
      betAmount: 0,
      stakeLocked: 0,
      lockedMultiplier: null,
      isLocked: false,
      hasBetPlaced: false,
      isCashedOut: false,
      cashOutValue: null,
      timer: ROUND_SECONDS,
      errorCode: null,
      lastResult: null,
    });
  },

  resetCard: () => {
    const fresh: FightCard = {
      ...initialFightCard,
      bouts: initialFightCard.bouts.map((b, i) => ({
        ...b,
        status: i === 0 ? "live" : "scheduled",
        winner: null,
      })),
    };
    set({
      balance: INITIAL_BALANCE,
      fightCard: fresh,
      pools: { ...initialPools },
      currentBoutIndex: 0,
      selectedColor: null,
      betAmount: 0,
      stakeLocked: 0,
      lockedMultiplier: null,
      isLocked: false,
      hasBetPlaced: false,
      isCashedOut: false,
      cashOutValue: null,
      timer: ROUND_SECONDS,
      errorCode: null,
      results: [],
      lastResult: null,
    });
  },

  simulateCrowdTick: () => {
    const { fightCard, currentBoutIndex, pools, isLocked } = get();
    const bout = fightCard.bouts[currentBoutIndex];
    if (!bout || bout.status !== "live" || isLocked) return;

    const pool = pools[bout.id];
    if (!pool) return;

    const heavy: GalloColor = pool.rojo >= pool.verde ? "rojo" : "verde";
    const target: GalloColor =
      Math.random() < 0.6 ? heavy : heavy === "rojo" ? "verde" : "rojo";
    const amount = Math.round(50 + Math.random() * 250);

    set({
      pools: {
        ...pools,
        [bout.id]: { ...pool, [target]: pool[target] + amount },
      },
    });
  },

  clearError: () => set({ errorCode: null }),

  creditBalance: (amount: number) => {
    if (!Number.isFinite(amount) || amount <= 0) return;
    set((s) => ({ balance: s.balance + Math.round(amount) }));
  },

  debitBalance: (amount: number) => {
    if (!Number.isFinite(amount) || amount <= 0) return false;
    const rounded = Math.round(amount);
    const balance = get().balance;
    if (rounded > balance) return false;
    set({ balance: balance - rounded });
    return true;
  },
    }),
    {
      name: "pulseplay-game",
      version: 2,
      partialize: (state) => ({
        balance: state.balance,
        results: state.results,
      }),
      migrate: (persisted: unknown, version: number) => {
        const state = (persisted as { results?: BoutResult[] }) ?? {};
        if (version < 2 && Array.isArray(state.results)) {
          state.results = state.results.map((r) => ({
            ...r,
            id: r.id ?? newResultId(),
            settledAt: r.settledAt ?? new Date().toISOString(),
          }));
        }
        return state;
      },
    },
  ),
);

function patchBoutStatus(
  card: FightCard,
  index: number,
  status: FightCard["bouts"][number]["status"],
): FightCard {
  return {
    ...card,
    bouts: card.bouts.map((b, i) => (i === index ? { ...b, status } : b)),
  };
}

function newResultId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `r_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function useCurrentCashOutValue(): number | null {
  return useGameStore((s) => {
    if (
      !s.hasBetPlaced ||
      s.isLocked ||
      s.isCashedOut ||
      s.lockedMultiplier === null ||
      !s.selectedColor
    ) {
      return null;
    }
    const bout = s.fightCard.bouts[s.currentBoutIndex];
    if (!bout) return null;
    const pool = s.pools[bout.id];
    if (!pool) return null;
    return calculateCashOutValue({
      pool,
      side: s.selectedColor,
      stake: s.stakeLocked,
      lockedMultiplier: s.lockedMultiplier,
    });
  });
}

export function useCurrentMultiplier(side: GalloColor | null): number | null {
  return useGameStore((s) => {
    if (!side) return null;
    const bout = s.fightCard.bouts[s.currentBoutIndex];
    if (!bout) return null;
    const pool = s.pools[bout.id];
    if (!pool) return null;
    return calculateMultiplier(pool, side);
  });
}
