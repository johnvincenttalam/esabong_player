import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useGameStore } from "@/store/useGameStore";

export type WalletTxType = "deposit" | "withdraw";
export type DepositMethod = "oxxo" | "spei" | "card";

export interface WalletTransaction {
  id: string;
  type: WalletTxType;
  method?: DepositMethod;
  amount: number;
  status: "completed" | "pending";
  createdAt: string;
}

interface WalletState {
  transactions: WalletTransaction[];
  deposit: (params: {
    amount: number;
    method: DepositMethod;
  }) => { ok: true } | { ok: false; reason: "invalid" };
  withdraw: (params: {
    amount: number;
  }) => { ok: true } | { ok: false; reason: "invalid" | "insufficient" };
  clear: () => void;
}

function newId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `tx_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export const useWalletStore = create<WalletState>()(
  persist(
    (set) => ({
      transactions: [],

      deposit: ({ amount, method }) => {
        if (!Number.isFinite(amount) || amount <= 0) {
          return { ok: false, reason: "invalid" };
        }
        const rounded = Math.round(amount);
        useGameStore.getState().creditBalance(rounded);
        const tx: WalletTransaction = {
          id: newId(),
          type: "deposit",
          method,
          amount: rounded,
          status: "completed",
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ transactions: [tx, ...s.transactions] }));
        return { ok: true };
      },

      withdraw: ({ amount }) => {
        if (!Number.isFinite(amount) || amount <= 0) {
          return { ok: false, reason: "invalid" };
        }
        const rounded = Math.round(amount);
        const ok = useGameStore.getState().debitBalance(rounded);
        if (!ok) return { ok: false, reason: "insufficient" };
        const tx: WalletTransaction = {
          id: newId(),
          type: "withdraw",
          amount: rounded,
          status: "completed",
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ transactions: [tx, ...s.transactions] }));
        return { ok: true };
      },

      clear: () => set({ transactions: [] }),
    }),
    { name: "pulseplay-wallet", version: 1 },
  ),
);
