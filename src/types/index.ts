export type GalloColor = "rojo" | "verde";

export type Pool = Record<GalloColor, number>;

export type BoutStatus = "scheduled" | "live" | "locked" | "settled";

export type SettlementOutcome = "win" | "lose" | "cashout" | "noBet";

export interface Gallo {
  color: GalloColor;
  name: string;
  weightGrams: number;
  breeder: string;
  record: { wins: number; losses: number };
}

export interface Bout {
  id: string;
  number: number;
  gallos: Record<GalloColor, Gallo>;
  status: BoutStatus;
  winner: GalloColor | null;
}

export interface FightCard {
  id: string;
  venue: string;
  city: string;
  date: string;
  bouts: Bout[];
}

export interface BoutResult {
  id: string;
  boutId: string;
  boutNumber: number;
  winner: GalloColor | null;
  userPick: GalloColor | null;
  outcome: SettlementOutcome;
  stake: number;
  payout: number;
  lockedMultiplier: number | null;
  settledAt: string;
}
