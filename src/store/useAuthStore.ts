import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  signIn: (params: { name: string; email: string }) => void;
  signOut: () => void;
}

function newId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      signIn: ({ name, email }) =>
        set({
          user: {
            id: newId(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            createdAt: new Date().toISOString(),
          },
        }),
      signOut: () => set({ user: null }),
    }),
    { name: "pulseplay-auth", version: 1 },
  ),
);

export function useAuth() {
  const user = useAuthStore((s) => s.user);
  return { user, isAuthenticated: !!user };
}
