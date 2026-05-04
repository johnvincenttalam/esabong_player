import type { AppStrings } from "@/i18n/es-MX";

export const strings: AppStrings = {
  app: {
    brand: "eSABONG",
    brandLeft: "e",
    brandRight: "SABONG",
    tagline: "Live Prediction Platform",
    realtimeDemo: "Realtime demo",
    footer: "Prototype only · No real wagering · Frontend simulation",
    documentTitle: "eSABONG — Live Event Prediction",
    languageLabel: "Language",
  },

  status: {
    live: "LIVE",
    locked: "LOCKED",
    settled: "SETTLED",
    scheduled: "UPCOMING",
  },

  video: {
    streamLabel: "Palenque Stream",
    placeholder: "Video placeholder — production wiring later",
    nowFighting: "Now fighting",
    quality: "HD",
    resolution: "1080p",
  },

  card: {
    title: "Tonight's Card",
    boutLabel: "Bout",
    of: "of",
    venuePrefix: "Palenque",
    upNext: "Up Next",
    finished: "Finished",
    inProgress: "In Progress",
  },

  gallo: {
    rojo: "Red Rooster",
    verde: "Green Rooster",
    rojoShort: "Red",
    verdeShort: "Green",
    breeder: "Breeder",
    weight: "Weight",
    record: "Record",
    weightUnit: "g",
    payoutHint: "2.0× payout",
  },

  wallet: {
    balanceLabel: "Wallet Balance",
    stakeLockedLabel: "Stake Locked",
    currencyShort: "credits",
  },

  timer: {
    closesIn: "Closes In",
    locked: "Locked",
    settled: "Bout Settled",
  },

  options: {
    sectionTitle: "Pick Your Rooster",
  },

  betting: {
    open: "Bets Open",
    locked: "Bets Locked",
    settled: "Bout Settled",
    scheduled: "Up Next",
  },

  bet: {
    amountLabel: "Amount",
    max: "Max",
    clear: "Clear",
    projectedPayout: "Projected payout",
  },

  pool: {
    totalLabel: "Total pool:",
  },

  actions: {
    placeEntry: "Place Bet",
    entryPlaced: "Bet Placed",
    cashOut: "Cash Out",
    cashedOut: "Cashed Out",
    nextBout: "Next Bout",
    cardComplete: "Card Complete",
    lockNow: "Lock Now",
    settleDev: "Settle (dev)",
    lockNowTitle: "Dev: lock the bout immediately",
    settleDevTitle: "Dev: settle bout with random outcome",
  },

  result: {
    title: "Result",
    won: "You Won",
    lost: "You Lost",
    cashedOut: "Cashed Out",
    cashOutHint: "Awaiting bout result",
    winner: "Winner",
    stake: "Stake",
    payout: "Payout",
    noBet: "No bet placed",
  },

  history: {
    title: "Tonight's Results",
    empty: "No finished bouts yet.",
    boutShort: "B",
    cashoutTag: "Cashed Out",
    noBetTag: "No Bet",
  },

  stats: {
    tonight: "Tonight",
    streakWin: "wins",
    streakLose: "losses",
  },

  summary: {
    eyebrow: "Card Complete",
    headline: "Tonight's Summary",
    boutsLabel: "bouts",
    netLabel: "Net Profit / Loss",
    wins: "Wins",
    losses: "Losses",
    cashouts: "Cashouts",
    winRate: "Win rate",
    biggestWin: "Biggest win",
    worstLoss: "Worst loss",
    streak: "Current streak",
    totalStaked: "Total staked",
    newCard: "New Card",
  },

  errors: {
    locked: "Bout is locked. Wait for settlement.",
    selectOption: "Select Red or Green first.",
    positiveAmount: "Enter a positive amount.",
    exceedsBalance: "Amount exceeds wallet balance.",
  },

  nav: {
    liveEvent: "Live",
    openBets: "My Bets",
    history: "History",
    wallet: "Wallet",
    account: "Account",
    limits: "Limits",
    signIn: "Sign In",
    signOut: "Sign Out",
    menu: "Menu",
  },

  walletPage: {
    title: "Wallet",
    subtitle: "Manage deposits and withdrawals",
    balanceLabel: "Available Balance",
    depositCta: "Deposit",
    withdrawCta: "Withdraw",
    totalDeposits: "Total Deposits",
    totalWithdrawals: "Total Withdrawals",
    activityTitle: "Recent Activity",
    empty: "No wallet activity yet.",
    filterAll: "All",
    filterDeposits: "Deposits",
    filterWithdrawals: "Withdrawals",
    methodLabel: "Method",
    statusCompleted: "Completed",
    statusPending: "Pending",
  },

  deposit: {
    title: "Deposit Funds",
    chooseMethod: "Choose a method",
    oxxoTitle: "OXXO",
    oxxoHint: "Cash in store",
    oxxoDetail: "Up to 24h to clear",
    speiTitle: "SPEI",
    speiHint: "Bank transfer",
    speiDetail: "Clears in ~30 minutes",
    cardTitle: "Card",
    cardHint: "Debit or credit",
    cardDetail: "Instant credit",
    amountLabel: "Deposit Amount",
    quickAmounts: "Quick amounts",
    minAmount: "Minimum: 100",
    confirm: "Confirm Deposit",
    cancel: "Cancel",
    successTitle: "Deposit Successful",
    successHint: "Your balance has been updated.",
    demoNote: "Demo mode · instant credit simulated",
  },

  withdraw: {
    title: "Withdraw Funds",
    amountLabel: "Withdrawal Amount",
    available: "Available",
    kycNotice:
      "In production, withdrawals require KYC verification and bank validation.",
    confirm: "Confirm Withdrawal",
    cancel: "Cancel",
    exceedsBalance: "Amount exceeds your available balance.",
    minAmount: "Minimum: 100",
    successTitle: "Withdrawal Requested",
    successHint: "The amount was deducted from your balance.",
  },

  txTypes: {
    deposit: "Deposit",
    withdraw: "Withdrawal",
  },

  auth: {
    signInTitle: "Sign In",
    signInSubtitle:
      "Sign in to place predictions and keep your history.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@email.com",
    signInCta: "Enter",
    demoLogin: "Quick demo login",
    demoHint: "Prototype mode · no password required",
    welcomeBack: "Welcome",
    requireFields: "Enter name and email.",
  },

  account: {
    title: "My Account",
    profileLabel: "Profile",
    memberSince: "Member since",
    sessionLabel: "Current Session",
    balanceLabel: "Available Balance",
    netLabel: "Session P/L",
    signOutCta: "Sign Out",
    placeholderNote:
      "More options (KYC, limits, payment methods) coming in future versions.",
  },

  historyPage: {
    title: "Bet History",
    subtitle: "Results from your current session",
    empty: "No settled bets yet.",
    goLive: "Go to Live",
    filterAll: "All",
    filterWins: "Wins",
    filterLosses: "Losses",
    filterCashouts: "Cashouts",
    summary: "Summary",
    perBet: "Per bet",
  },

  openBetsPage: {
    title: "My Open Bets",
    subtitle: "Active bets awaiting settlement",
    empty: "You have no active bets right now.",
    goLive: "Go to Live Event",
    pendingTag: "Pending",
    lockedAt: "Locked at",
    currentValue: "Current value",
    boutContext: "On Bout",
    yourPick: "Your Pick",
    lineLonger: "Line longer",
    lineShorter: "Line shorter",
  },

  limitsPage: {
    title: "Responsible Gaming",
    subtitle:
      "Set controls to keep your experience safe and intentional.",
    sectionLimits: "Account Limits",
    depositLimitLabel: "Daily Deposit Limit",
    depositLimitHint: "Maximum amount you can deposit in 24 hours.",
    lossLimitLabel: "Daily Loss Limit",
    lossLimitHint:
      "If your daily losses reach this amount, you cannot place more bets until the next day.",
    sessionLimitLabel: "Session Time",
    sessionLimitHint:
      "You will be reminded after being active on the platform for this duration.",
    noLimit: "No limit set",
    saveCta: "Save",
    savedHint: "Saved",
    clearLimit: "Remove",
    unitMinutes: "minutes",
    sectionExclusion: "Self-Exclusion",
    exclusionDesc:
      "Block your account for a period. You cannot bet or deposit while self-exclusion is active.",
    exclude24h: "24 hours",
    exclude7d: "7 days",
    exclude30d: "30 days",
    excludeIndef: "Indefinite",
    activeNotice: "Self-exclusion active",
    activeUntil: "until",
    activeIndef: "indefinitely",
    cannotRemoveYet:
      "You can only request removal once the period has ended.",
    removeExclusion: "Remove Self-Exclusion",
    confirmExcludeTitle: "Confirm Self-Exclusion",
    confirmExcludeBody:
      "Are you sure you want to block your account? You cannot reverse this during the selected period.",
    confirmExcludeCta: "Yes, block account",
    confirmExcludeCancel: "Cancel",
    regulatorNote:
      "PulsePlay operates under SEGOB regulation. If you need help with gambling problems, contact a local support line or a mental health professional.",
    blockedBet: "You cannot bet while self-exclusion is active.",
    blockedDeposit: "You cannot deposit while self-exclusion is active.",
    blockedDepositLimit: "This amount would exceed your daily deposit limit.",
    todayDeposited: "Deposited today",
    dailyLimit: "Daily limit",
    bannerTitle: "Self-exclusion active",
    bannerCta: "View details",
  },
};
