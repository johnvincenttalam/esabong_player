import type { BoutResult } from "@/types";

export type StreakType = "win" | "lose" | "none";

export interface SessionStats {
  bouts: number;
  wins: number;
  losses: number;
  cashouts: number;
  noBets: number;
  totalStaked: number;
  totalReturned: number;
  netPnL: number;
  winRate: number;
  biggestWin: number;
  worstLoss: number;
  currentStreak: { type: StreakType; count: number };
}

export const EMPTY_STATS: SessionStats = {
  bouts: 0,
  wins: 0,
  losses: 0,
  cashouts: 0,
  noBets: 0,
  totalStaked: 0,
  totalReturned: 0,
  netPnL: 0,
  winRate: 0,
  biggestWin: 0,
  worstLoss: 0,
  currentStreak: { type: "none", count: 0 },
};

function classifyOutcome(result: BoutResult): "win" | "lose" | "skip" {
  const net = result.payout - result.stake;
  if (result.outcome === "win") return "win";
  if (result.outcome === "lose") return "lose";
  if (result.outcome === "cashout") return net >= 0 ? "win" : "lose";
  return "skip";
}

export function computeStats(results: BoutResult[]): SessionStats {
  let wins = 0;
  let losses = 0;
  let cashouts = 0;
  let noBets = 0;
  let totalStaked = 0;
  let totalReturned = 0;
  let biggestWin = 0;
  let worstLoss = 0;

  for (const r of results) {
    totalStaked += r.stake;
    totalReturned += r.payout;
    const net = r.payout - r.stake;

    switch (r.outcome) {
      case "win":
        wins++;
        if (net > biggestWin) biggestWin = net;
        break;
      case "lose":
        losses++;
        if (-net > worstLoss) worstLoss = -net;
        break;
      case "cashout":
        cashouts++;
        if (net > biggestWin) biggestWin = net;
        if (net < 0 && -net > worstLoss) worstLoss = -net;
        break;
      case "noBet":
        noBets++;
        break;
    }
  }

  const decided = wins + losses + cashouts;
  const winRate = decided > 0 ? wins / decided : 0;

  let streakType: StreakType = "none";
  let streakCount = 0;
  for (let i = results.length - 1; i >= 0; i--) {
    const cls = classifyOutcome(results[i]);
    if (cls === "skip") continue;
    if (streakCount === 0) {
      streakType = cls;
      streakCount = 1;
    } else if (cls === streakType) {
      streakCount++;
    } else {
      break;
    }
  }

  return {
    bouts: results.length,
    wins,
    losses,
    cashouts,
    noBets,
    totalStaked,
    totalReturned,
    netPnL: totalReturned - totalStaked,
    winRate,
    biggestWin,
    worstLoss,
    currentStreak: { type: streakType, count: streakCount },
  };
}
