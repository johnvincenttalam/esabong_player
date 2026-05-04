# Cockfighting Web App Specification
## Real-Time Event Interaction Platform (Prediction Prototype)

---

# 1. Objective

Build a **production-grade React web application prototype** that simulates a real-time event interaction system inspired by betting mechanics (without gambling context).

The system must include:
- Live event interface (video + interaction panel)
- Real-time prediction system (Option A vs B)
- Wallet simulation
- Timer-based locking
- Settlement simulation
- Clean, modern, enterprise-grade UI/UX

---

# 2. Tech Stack

## Frontend
- React (Vite preferred)
- TypeScript (strict mode)
- Tailwind CSS
- Zustand (state management)
- Framer Motion (animations)

## Optional (for later)
- Socket.io (real-time sync)
- React Query (server state)

---

# 3. Core Features

## 3.1 Event Lifecycle
States:
- Draft
- Live
- Locked
- Settled

Behavior:
- Countdown timer controls locking
- No interactions allowed after lock
- Settlement distributes rewards

---

## 3.2 Prediction System

- Two options:
  - Option A
  - Option B

User actions:
- Select option
- Enter amount
- Submit entry

Validation:
- Cannot exceed wallet balance
- Cannot place after lock
- Must select option

---

## 3.3 Wallet System (Frontend Simulation)

- Initial balance: 1000
- Deduct on entry
- Add reward on win

Reward Logic:
- Simple multiplier (2x for prototype)

---

## 3.4 Settlement Engine (Frontend Simulation)

- Random result generator
- Compare with user selection
- Update balance

---

## 3.5 Timer System

- Countdown (e.g., 20 seconds)
- Auto-lock when reaches 0

---

# 4. UI/UX Requirements

## Design Direction
- Dark theme (default)
- Inspired by:
  - Trading dashboards
  - Sports apps
  - Live streaming platforms

## Layout

### Main Layout (Split Screen)
- LEFT: Live Stream Area
- RIGHT: Interaction Panel

---

## 4.1 Live Stream Panel
- Placeholder video container
- Label: "Live Event"
- Optional overlay:
  - Status badge (LIVE / LOCKED)

---

## 4.2 Interaction Panel

Sections:
1. Wallet Info
   - Balance display
2. Timer
   - Countdown (visual emphasis)
3. Options
   - Two large buttons
   - Active state highlight
4. Input
   - Amount field
5. Actions
   - Place Entry
   - Settle (dev mode)
6. Result Display

---

## 4.3 UX Behavior

- Disable buttons when locked
- Smooth transitions (Framer Motion)
- Visual feedback:
  - Selection highlight
  - Disabled states
  - Result color (win = green, lose = red)

---

# 5. Folder Structure (Production-Grade)
src/
│
├── app/
│ ├── App.tsx
│ ├── providers.tsx
│
├── components/
│ ├── layout/
│ │ ├── MainLayout.tsx
│ │
│ ├── event/
│ │ ├── EventView.tsx
│ │ ├── VideoPanel.tsx
│ │ ├── InteractionPanel.tsx
│ │
│ ├── market/
│ │ ├── OptionSelector.tsx
│ │ ├── BetInput.tsx
│ │ ├── ActionButtons.tsx
│ │
│ ├── wallet/
│ │ ├── BalanceDisplay.tsx
│ │
│ ├── shared/
│ │ ├── Button.tsx
│ │ ├── Card.tsx
│
├── store/
│ ├── useGameStore.ts
│
├── hooks/
│ ├── useTimer.ts
│
├── utils/
│ ├── gameLogic.ts
│
├── types/
│ ├── index.ts
│
├── styles/
│ ├── globals.css



---

# 6. State Management (Zustand)

## Store: useGameStore

State:
- balance
- selectedOption
- betAmount
- isLocked
- result
- timer

Actions:
- selectOption()
- setBetAmount()
- placeBet()
- lockGame()
- settleGame()
- resetGame()

---

# 7. Core Logic (gameLogic.ts)

Functions:
- validateBet()
- calculatePayout()
- generateRandomResult()

---

# 8. Custom Hooks

## useTimer

- Handles countdown
- Triggers lock when reaches 0

---

# 9. Component Responsibilities

## EventView
- Combines VideoPanel + InteractionPanel

## VideoPanel
- Displays stream placeholder
- Shows status (LIVE / LOCKED)

## InteractionPanel
- Contains:
  - BalanceDisplay
  - Timer
  - OptionSelector
  - BetInput
  - ActionButtons

---

## OptionSelector
- Handles selection (A/B)
- Visual active state

---

## ActionButtons
- Place Entry
- Settle (dev mode)

---

# 10. UI Polish Requirements

- Rounded cards (2xl)
- Soft shadows
- Hover animations
- Smooth transitions
- Responsive layout

---

# 11. MVP Constraints

- No backend yet
- No real authentication
- No real payments
- Fully simulated logic

---

# 12. Future Expansion (DO NOT IMPLEMENT YET)

- WebSocket real-time sync
- Multi-user system
- Backend API (Node/Go)
- Persistent database
- Real wallet ledger
- Multi-market events

---

# 13. Success Criteria

- Fully interactive prototype
- Clean, modern UI
- Modular architecture
- Easy to extend to backend later

---

# 14. Instructions for AI (Claude Code)

You are a senior frontend engineer.

Your task:
- Generate a complete React + TypeScript project
- Follow the folder structure strictly
- Use Zustand for state
- Use Tailwind for styling
- Use clean, reusable components
- Apply modern UI/UX principles
- Keep code modular and scalable

Do NOT:
- Overcomplicate logic
- Add backend
- Add unnecessary libraries

Focus on:
- Clarity
- Clean architecture
- Production-ready structure