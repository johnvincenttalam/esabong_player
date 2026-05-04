import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type SelfExclusionPeriod = "24h" | "7d" | "30d" | "indefinite";

export interface SelfExclusion {
  active: boolean;
  period: SelfExclusionPeriod | null;
  startedAt: string | null;
  expiresAt: string | null;
}

interface LimitsState {
  depositLimitDaily: number | null;
  lossLimitDaily: number | null;
  sessionMinutes: number | null;
  selfExclusion: SelfExclusion;

  setDepositLimit: (n: number | null) => void;
  setLossLimit: (n: number | null) => void;
  setSessionLimit: (n: number | null) => void;
  selfExclude: (period: SelfExclusionPeriod) => void;
  clearSelfExclusion: () => void;
}

const PERIOD_HOURS: Record<Exclude<SelfExclusionPeriod, "indefinite">, number> = {
  "24h": 24,
  "7d": 24 * 7,
  "30d": 24 * 30,
};

const initialSelfExclusion: SelfExclusion = {
  active: false,
  period: null,
  startedAt: null,
  expiresAt: null,
};

export const useLimitsStore = create<LimitsState>()(
  persist(
    (set) => ({
      depositLimitDaily: null,
      lossLimitDaily: null,
      sessionMinutes: null,
      selfExclusion: initialSelfExclusion,

      setDepositLimit: (n) => set({ depositLimitDaily: cleanNum(n) }),
      setLossLimit: (n) => set({ lossLimitDaily: cleanNum(n) }),
      setSessionLimit: (n) => set({ sessionMinutes: cleanNum(n) }),

      selfExclude: (period) => {
        const startedAt = new Date().toISOString();
        const expiresAt =
          period === "indefinite"
            ? null
            : new Date(Date.now() + PERIOD_HOURS[period] * 3600 * 1000).toISOString();
        set({
          selfExclusion: { active: true, period, startedAt, expiresAt },
        });
      },

      clearSelfExclusion: () => set({ selfExclusion: initialSelfExclusion }),
    }),
    { name: "pulseplay-limits", version: 1 },
  ),
);

function cleanNum(n: number | null): number | null {
  if (n === null) return null;
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.round(n);
}

export interface SelfExclusionStatus {
  active: boolean;
  period: SelfExclusionPeriod | null;
  expiresAt: string | null;
}

export function useSelfExclusionStatus(): SelfExclusionStatus {
  const selfExclusion = useLimitsStore((s) => s.selfExclusion);
  const clear = useLimitsStore((s) => s.clearSelfExclusion);

  const expired =
    selfExclusion.active &&
    selfExclusion.expiresAt !== null &&
    new Date(selfExclusion.expiresAt).getTime() <= Date.now();

  useEffect(() => {
    if (expired) clear();
  }, [expired, clear]);

  return {
    active: selfExclusion.active && !expired,
    period: selfExclusion.period,
    expiresAt: selfExclusion.expiresAt,
  };
}
