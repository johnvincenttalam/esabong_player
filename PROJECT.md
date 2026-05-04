# eSABONG

**Live cockfighting (peleas de gallos) prediction platform — Mexico market.**

A frontend prototype that simulates a real-time event prediction product: users watch a live event, predict the winner of each bout, and place stakes against a pari-mutuel pool. No real money, no backend — every state change is local. The goal is a frontend that feels indistinguishable from a real product, ready to slot a backend underneath.

> Brand: lowercase green `e` + white `SABONG`. Briefly was "PulsePlay" during a design-system experiment on 2026-05-04, reverted same day.

---

## Tech stack

| Layer | Choice |
|---|---|
| UI | React 18, TypeScript (strict), Vite 5 |
| Styling | Tailwind CSS 3 (dark theme by default) |
| State | Zustand 4 + `persist` middleware |
| Routing | React Router DOM 6 (with v7 future flags enabled) |
| Animation | Framer Motion 11 |
| i18n | Custom Zustand-backed store (no library) |

No backend yet. All persistence is `localStorage` via Zustand `persist`.

---

## Directory structure

```
src/
├── app/
│   ├── App.tsx              # BrowserRouter + route map
│   └── providers.tsx        # Provider tree (currently passthrough)
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.tsx
│   ├── event/
│   │   ├── BettingStatusBanner.tsx   # "Bets Open / Locked / Settled" strip
│   │   ├── EventView.tsx             # Live event 2-column layout
│   │   ├── FightCard.tsx             # Tonight's card list (6 bouts)
│   │   ├── InteractionPanel.tsx      # Bet flow card OR session summary
│   │   ├── ResultDisplay.tsx         # Outcome message after settlement
│   │   ├── ResultsHistory.tsx        # Per-bout history list
│   │   ├── SessionSummary.tsx        # End-of-card stats screen
│   │   ├── Timer.tsx                 # Countdown bar + danger color
│   │   └── VideoPanel.tsx            # Live video placeholder
│   ├── layout/
│   │   ├── LanguageToggle.tsx
│   │   ├── MainLayout.tsx            # Header + outlet + footer
│   │   ├── MainNav.tsx               # Top nav (≥md)
│   │   └── UserMenu.tsx              # Avatar dropdown (mobile nav fallback)
│   ├── market/
│   │   ├── ActionButtons.tsx         # Place Bet / Cash Out / Next Bout / dev
│   │   ├── BetInput.tsx              # Amount + quick-stake chips + clear
│   │   ├── CashOutButton.tsx         # Live cash-out with delta vs stake
│   │   └── GalloSelector.tsx         # Red/Green hero multipliers + projection
│   ├── shared/
│   │   ├── Badge.tsx                 # Status pills (live/locked/etc)
│   │   ├── Button.tsx                # primary/accent/danger/secondary/ghost
│   │   ├── Card.tsx
│   │   ├── Input.tsx                 # leading/trailing slots, invalid state
│   │   ├── Logo.tsx                  # Wordmark only (icon removed)
│   │   └── Modal.tsx
│   └── wallet/
│       ├── BalanceDisplay.tsx        # Header balance with session W/L/C strip
│       ├── DepositModal.tsx          # OXXO/SPEI/Card method picker
│       └── WithdrawModal.tsx         # KYC notice + balance gate
├── data/
│   └── fightCard.ts                  # Mock 6-bout card at Palenque San Marcos
├── hooks/
│   ├── useCrowdSim.ts                # 1.5s pool ticks during live bout
│   └── useTimer.ts                   # 1s countdown during live bout
├── i18n/
│   ├── en-US.ts                      # Default locale (since 2026-05-04)
│   ├── es-MX.ts                      # Source of AppStrings type
│   └── index.ts                      # useI18nStore + useI18n hook
├── pages/
│   ├── AccountPage.tsx               # /account
│   ├── HistoryPage.tsx               # /history
│   ├── LimitsPage.tsx                # /account/limits (RG controls)
│   ├── LiveEventPage.tsx             # / (wraps EventView, self-exclusion banner)
│   ├── OpenBetsPage.tsx              # /my-bets
│   ├── SignInPage.tsx                # /sign-in (public)
│   └── WalletPage.tsx                # /wallet
├── store/
│   ├── useAuthStore.ts               # Mock user identity
│   ├── useGameStore.ts               # Bouts, pools, balance, results
│   ├── useLimitsStore.ts             # RG limits + self-exclusion
│   └── useWalletStore.ts             # Deposit/withdraw transactions
├── styles/
│   └── globals.css                   # Tailwind base + .card classes
├── types/
│   └── index.ts                      # Domain types
└── utils/
    ├── gameLogic.ts                  # Pari-mutuel math, validation
    └── stats.ts                      # Session aggregations
```

---

## Routes

All routes except `/sign-in` are gated by `ProtectedRoute` → redirect to `/sign-in` if no user.

| Route | Page | Purpose |
|---|---|---|
| `/` | `LiveEventPage` | Watch and bet on the current live bout |
| `/sign-in` | `SignInPage` | Mock auth (any name + email) or "Quick demo login" |
| `/my-bets` | `OpenBetsPage` | The active unsettled bet with locked-vs-current value |
| `/history` | `HistoryPage` | Filterable bet ledger (All / Wins / Losses / Cashouts) |
| `/wallet` | `WalletPage` | Balance hero + deposit/withdraw modals + transaction ledger |
| `/account` | `AccountPage` | Profile card, session stats, sign-out |
| `/account/limits` | `LimitsPage` | Responsible-gaming controls (limits + self-exclusion) |
| `*` | — | Redirects to `/` |

---

## Features

### Live event flow (`/`)
- Two-column layout: left is `VideoPanel` + `FightCard` + `ResultsHistory`; right is `InteractionPanel`
- Each bout has a 20-second betting window (`ROUND_SECONDS`)
- Crowd simulation ticks pool sizes every 1.5s with 60/40 weighting toward the favorite
- Status pills on the schedule (`Up Next`, `Live`, `Locked`, `Settled`)
- Self-exclusion shows a red banner above the event view and blocks Place Bet

### Bet placement (`InteractionPanel` → `BetInput` + `GalloSelector` + `ActionButtons`)
- Pick Red Rooster (Rojo) or Green Rooster (Verde)
- Enter amount or use quick-stake chips (`+50`, `+100`, `+250`, `+500`, `+1k`); chips ADD to current
- `Clear` button reveals when amount > 0
- `Max` button fills with full balance
- Live multiplier + projected payout (per side, accounting for own slippage)
- Validation surfaces translated error codes (locked / select option / positive / exceeds balance)
- "Place Bet" snapshots the multiplier (locks your odds at entry time)
- Live cash-out available before lock — shows current settle value + ± delta vs stake
- Dev-only buttons (Lock Now / Settle dev) appear when `import.meta.env.DEV`

### Pari-mutuel math (`utils/gameLogic.ts`)
- House cut: 5% (`HOUSE_CUT`)
- Multiplier per side = `total_pool × (1 - cut) / your_side_pool`
- `projectMultiplier()` includes hypothetical stake — shows post-bet odds, not pre-bet
- Cash-out math: `stake × (locked_multiplier / current_multiplier) × 0.92` (8% spread, `CASHOUT_FACTOR`)
- Random winner on settle (`pickRandomWinner` — coin flip)

### Wallet (`/wallet`)
- Balance hero with deposit/withdraw CTAs
- Two summary tiles: total deposits (green), total withdrawals (gold)
- Filterable transaction ledger (All / Deposits / Withdrawals)
- Each transaction: type icon, method label (OXXO/SPEI/Card), timestamp, status badge
- **Deposit modal**: 3-method picker (SPEI default), amount input + quick chips (`+200`, `+500`, `+1k`, `+2.5k`), min 100, success animation. Enforces daily deposit limit; shows live `X / Y deposited today` ratio when limit set
- **Withdraw modal**: balance reference card, max link, KYC notice in amber, validates against balance

### Responsible gaming (`/account/limits`)
- **Limits**: daily deposit cap, daily loss cap, session time. Each saveable + clearable. Daily deposit limit IS enforced in `DepositModal`. Loss/session limits are stored but not yet wired to the bet flow.
- **Self-exclusion**: 4 periods (24h / 7d / 30d / Indefinite). Confirm modal before commit. Once active:
  - Banner on `/`
  - Place Bet disabled
  - Deposit modal replaced with notice
  - Removal CTA gated until `expiresAt` passes; auto-clears via `useSelfExclusionStatus()` `useEffect`
- Regulator note (SEGOB) at the bottom of the page

### Auth (`/sign-in`)
- Mock — accepts any name + email, no validation
- "Quick demo login" creates a Demo User in one click
- After sign-in, redirects to the originally requested route via `location.state.from`
- User identity persisted as `pulseplay-auth` in localStorage

### Session summary
- When the last bout settles, `InteractionPanel` swaps to `SessionSummary` with: net P/L hero, 3 stat tiles (Wins / Losses / Cashouts), detail rows (win rate %, biggest win, worst loss, current streak, total staked), "New Card" CTA that calls `resetCard`

### Internationalization
- **Default locale: `en-US`** (changed from `es-MX` on 2026-05-04)
- Persisted in localStorage as `pulseplay-i18n-v2`
- Toggle in header (`LanguageToggle`)
- Cockfighting-specific Spanish kept (Gallo Rojo / Gallo Verde, palenque, criador, cartelera, peleas) — even though the brand is generic, the product is cockfighting

---

## Domain model (`types/index.ts`)

```ts
GalloColor    = "rojo" | "verde"
Pool          = Record<GalloColor, number>
BoutStatus    = "scheduled" | "live" | "locked" | "settled"
Outcome       = "win" | "lose" | "cashout" | "noBet"

Gallo         = { color, name, weightGrams, breeder, record: { wins, losses } }
Bout          = { id, number, gallos: Record<GalloColor, Gallo>, status, winner }
FightCard     = { id, venue, city, date, bouts: Bout[] }
BoutResult    = { id, boutId, boutNumber, winner, userPick, outcome,
                  stake, payout, lockedMultiplier, settledAt }
```

Mock card: 6 bouts at **Palenque San Marcos, Aguascalientes**, dated 2026-05-04. Initial pools are seeded with realistic asymmetry — bout 4 is lopsided (rojo 6200 vs verde 2100), bout 6 is the main event with even pools (5000/5000).

---

## State management (Zustand stores)

| Store | Persisted key | What lives here |
|---|---|---|
| `useGameStore` | `pulseplay-game` (v2) | balance, fightCard, pools, currentBoutIndex, current bet state, timer, results, lastResult. Persists ONLY `balance` and `results` (other fields rebuild on reload) |
| `useAuthStore` | `pulseplay-auth` | user (id, name, email, createdAt) |
| `useWalletStore` | `pulseplay-wallet` | transactions[] (deposit/withdraw with method, amount, status, createdAt) |
| `useLimitsStore` | `pulseplay-limits` | depositLimitDaily, lossLimitDaily, sessionMinutes, selfExclusion |
| `useI18nStore` | `pulseplay-i18n-v2` | locale ("en-US" \| "es-MX") |

Cross-store coupling: `useWalletStore.deposit/withdraw` call `useGameStore.creditBalance/debitBalance` to keep balance the single source of truth.

---

## Design system

### Palette (Tailwind tokens)
| Token | Hex | Use |
|---|---|---|
| `primary` | `#16A34A` | Main CTAs (Place Bet, Sign In, Confirm Deposit) |
| `accent` | `#F59E0B` | Secondary emphasis, cash-out, deposit/withdraw splash |
| `danger` | `#DC2626` | Destructive, sign-out, withdrawal errors, Rojo color |
| `bg` | `#0F172A` | Page background |
| `surface` | `#1E293B` | Card background |
| `muted` | `#334155` | Borders |
| `textPrimary` | `#F8FAFC` | Foreground text |
| `textSecondary` | `#94A3B8` | Subdued text |
| `textDisabled` | `#475569` | Placeholder/disabled |

### Component rules
- **Buttons**: pill-shaped (`rounded-full`), flat colors only (no gradients), simple hover-lighten state, no glow shadows. See `feedback_buttons_pill.md` and `feedback_buttons_flat.md` in user memory.
- **`primary` button = green**, `accent` = gold, `danger` = red. There is no `success` variant. See `project_button_variants.md`.
- **Cards & panels**: `rounded-2xl` (overridden to 14px in `tailwind.config.js`)
- **Badges**: `rounded-full` pills with 8 tones (live, locked, settled, scheduled, neutral, primary, danger, accent)
- **Modals**: spring entrance via Framer Motion, ESC + backdrop click to close, body scroll lock
- Minimal & clean is the dominant preference — no ambient glows; subtle interaction-only feedback is OK.

---

## Persistence — what survives a refresh

| Surface | Survives reload? |
|---|---|
| Locale preference | yes |
| Auth (signed-in user) | yes |
| Wallet balance | yes |
| Wallet transactions | yes |
| Settled bet history | yes |
| RG limits + self-exclusion | yes |
| Current fight card progression (which bout you're on) | **no** — resets to bout 1 |
| Current pool sizes (live multipliers) | **no** — re-seeded from `initialPools` |
| Active in-progress bet | **no** — refreshing mid-bet drops the bet (balance was debited at place-time, so the stake is effectively lost) |

This is intentional: persisting the live game state requires consistent fightCard + pools + bet state to all align, which is backend territory.

---

## What's mocked vs production-ready

### Production-ready patterns
- Component decomposition (presentational + container, primitives reusable)
- Tailwind palette tokens map 1:1 to a real design system
- i18n with type-safe `AppStrings` + locale persistence
- Zustand `persist` with version + migrate functions
- React Router with protected route pattern
- Form validation surfaces via error codes (translated at display layer)
- Pari-mutuel math is real (not faked) — the multipliers, cash-out, and projection formulas are what a real book would use

### Mocked / out-of-scope (would need backend)
- Auth: any credentials work; no JWT, session expiry, password, MFA
- KYC: zero — the withdraw modal just shows "in production this requires KYC"
- Payments: deposit modals simulate instant credit; no OXXO voucher generation, no SPEI bank handoff, no card processor
- Withdrawals: instantly debits balance; no manual approval queue, no fraud checks
- Settlement: random coin flip via `pickRandomWinner()`; no real outcome feed
- Pool data: seeded once + simulated crowd; no real bettor activity
- Loss limit + session time: stored but not yet enforced anywhere
- Multi-event support: only "tonight's card" exists; no schedule (`/cartelera`-style page) yet
- KYC state machine, cross-session bet history, replay video, leaderboards, promotions — none built

---

## Roadmap (architect's view)

Per the build sequence laid out earlier in development:

1. ✅ Routing skeleton + auth shell
2. ✅ `/history` and `/my-bets`
3. ✅ `/wallet` with deposit/withdraw modals
4. ✅ `/account/limits` — RG controls + self-exclusion
5. ⬜ KYC state machine (3-step mock: ID upload, selfie, address)
6. ⬜ `/schedule` (multi-day event horizon, beyond "tonight only")
7. ⬜ Tier 1 legal pages (`/responsible`, `/terms`, `/privacy`)
8. ⬜ Loss-limit + session-time enforcement (currently captured but inert)
9. ⬜ Backend integration — replace stores with API clients, swap mock auth for real session token
10. ⬜ Tier 4 growth surfaces — promotions, referrals, leaderboards

---

## Regulatory context (Mexico)

- Cockfighting (peleas de gallos / palenques) and associated wagering fall under **Ley Federal de Juegos y Sorteos** with **SEGOB** permits.
- Currency target: **MXN** (Mexican peso). Currently the app shows generic "credits" — swap to MXN when wallet is real.
- Privacy law: **LFPDPPP** (Ley Federal de Protección de Datos Personales en Posesión de los Particulares) — any registration form needs ARCO-rights notice.
- Timezone: `America/Mexico_City` for scheduled events.
- Any move from "prediction prototype" toward real wagering needs legal/licensing review before implementation.

---

## Quick local commands

```bash
npm install
npm run dev        # vite dev server
npm run build      # tsc -b && vite build
npm run lint       # tsc -b --noEmit
npm run preview    # serve the production build
```

To wipe local state during development:
```js
['pulseplay-game','pulseplay-wallet','pulseplay-auth','pulseplay-limits','pulseplay-i18n-v2']
  .forEach(k => localStorage.removeItem(k))
```
