export const strings = {
  app: {
    brand: "eSABONG",
    brandLeft: "e",
    brandRight: "SABONG",
    tagline: "Plataforma de Predicción en Vivo",
    realtimeDemo: "Demo en tiempo real",
    footer: "Solo prototipo · Sin apuestas reales · Simulación frontend",
    documentTitle: "eSABONG — Predicción de eventos en vivo",
    languageLabel: "Idioma",
  },

  status: {
    live: "EN VIVO",
    locked: "BLOQUEADO",
    settled: "LIQUIDADO",
    scheduled: "PRÓXIMA",
  },

  video: {
    streamLabel: "Transmisión del Palenque",
    placeholder: "Marcador de video — integración en producción más adelante",
    nowFighting: "Pelea en curso",
    quality: "HD",
    resolution: "1080p",
  },

  card: {
    title: "Cartelera de la Noche",
    boutLabel: "Pelea",
    of: "de",
    venuePrefix: "Palenque",
    upNext: "Siguiente",
    finished: "Terminada",
    inProgress: "En curso",
  },

  gallo: {
    rojo: "Gallo Rojo",
    verde: "Gallo Verde",
    rojoShort: "Rojo",
    verdeShort: "Verde",
    breeder: "Criador",
    weight: "Peso",
    record: "Récord",
    weightUnit: "g",
    payoutHint: "Pago 2.0×",
  },

  wallet: {
    balanceLabel: "Saldo de la Billetera",
    stakeLockedLabel: "Apuesta Bloqueada",
    currencyShort: "créditos",
  },

  timer: {
    closesIn: "Cierra En",
    locked: "Bloqueado",
    settled: "Pelea Liquidada",
  },

  options: {
    sectionTitle: "Elige Tu Gallo",
  },

  betting: {
    open: "Apuestas Abiertas",
    locked: "Apuestas Bloqueadas",
    settled: "Pelea Liquidada",
    scheduled: "Próxima Pelea",
  },

  bet: {
    amountLabel: "Cantidad",
    max: "Máx",
    clear: "Limpiar",
    projectedPayout: "Pago estimado",
  },

  pool: {
    totalLabel: "Bolsa total:",
  },

  actions: {
    placeEntry: "Registrar Apuesta",
    entryPlaced: "Apuesta Registrada",
    cashOut: "Cobrar",
    cashedOut: "Cobrado",
    nextBout: "Siguiente Pelea",
    cardComplete: "Cartelera Terminada",
    lockNow: "Bloquear Ahora",
    settleDev: "Liquidar (dev)",
    lockNowTitle: "Dev: bloquear la pelea inmediatamente",
    settleDevTitle: "Dev: liquidar pelea con resultado aleatorio",
  },

  result: {
    title: "Resultado",
    won: "Ganaste",
    lost: "Perdiste",
    cashedOut: "Cobraste",
    cashOutHint: "Esperando resultado de la pelea",
    winner: "Ganador",
    stake: "Apuesta",
    payout: "Pago",
    noBet: "No apostaste",
  },

  history: {
    title: "Resultados de Esta Noche",
    empty: "Aún no hay peleas terminadas.",
    boutShort: "P",
    cashoutTag: "Cobrado",
    noBetTag: "Sin apuesta",
  },

  stats: {
    tonight: "Esta noche",
    streakWin: "victorias",
    streakLose: "derrotas",
  },

  summary: {
    eyebrow: "Cartelera Terminada",
    headline: "Resumen de la Noche",
    boutsLabel: "peleas",
    netLabel: "Ganancia / Pérdida Neta",
    wins: "Ganadas",
    losses: "Perdidas",
    cashouts: "Cobradas",
    winRate: "Tasa de aciertos",
    biggestWin: "Mejor pelea",
    worstLoss: "Peor pelea",
    streak: "Racha actual",
    totalStaked: "Total apostado",
    newCard: "Nueva Cartelera",
  },

  errors: {
    locked: "La pelea está bloqueada. Espera la liquidación.",
    selectOption: "Selecciona Rojo o Verde primero.",
    positiveAmount: "Ingresa una cantidad positiva.",
    exceedsBalance: "La cantidad supera el saldo de la billetera.",
  },

  nav: {
    liveEvent: "En Vivo",
    openBets: "Mis Apuestas",
    history: "Historial",
    wallet: "Cartera",
    account: "Cuenta",
    limits: "Límites",
    signIn: "Iniciar Sesión",
    signOut: "Cerrar Sesión",
    menu: "Menú",
  },

  walletPage: {
    title: "Cartera",
    subtitle: "Gestiona depósitos y retiros",
    balanceLabel: "Saldo Disponible",
    depositCta: "Depositar",
    withdrawCta: "Retirar",
    totalDeposits: "Depósitos totales",
    totalWithdrawals: "Retiros totales",
    activityTitle: "Movimientos Recientes",
    empty: "Aún no hay movimientos en tu cartera.",
    filterAll: "Todos",
    filterDeposits: "Depósitos",
    filterWithdrawals: "Retiros",
    methodLabel: "Método",
    statusCompleted: "Completado",
    statusPending: "Pendiente",
  },

  deposit: {
    title: "Depositar Fondos",
    chooseMethod: "Elige un método",
    oxxoTitle: "OXXO",
    oxxoHint: "Pago en efectivo en tienda",
    oxxoDetail: "Hasta 24h en reflejarse",
    speiTitle: "SPEI",
    speiHint: "Transferencia bancaria",
    speiDetail: "Acreditación en ~30 minutos",
    cardTitle: "Tarjeta",
    cardHint: "Débito o crédito",
    cardDetail: "Acreditación instantánea",
    amountLabel: "Monto a Depositar",
    quickAmounts: "Montos rápidos",
    minAmount: "Monto mínimo: 100",
    confirm: "Confirmar Depósito",
    cancel: "Cancelar",
    successTitle: "Depósito Exitoso",
    successHint: "Tu saldo se actualizó.",
    demoNote: "Modo demo · acreditación instantánea simulada",
  },

  withdraw: {
    title: "Retirar Fondos",
    amountLabel: "Monto a Retirar",
    available: "Disponible",
    kycNotice:
      "En producción, los retiros requieren verificación KYC y validación bancaria.",
    confirm: "Confirmar Retiro",
    cancel: "Cancelar",
    exceedsBalance: "El monto supera tu saldo disponible.",
    minAmount: "Monto mínimo: 100",
    successTitle: "Retiro Solicitado",
    successHint: "El monto se descontó de tu saldo.",
  },

  txTypes: {
    deposit: "Depósito",
    withdraw: "Retiro",
  },

  auth: {
    signInTitle: "Iniciar Sesión",
    signInSubtitle:
      "Accede para colocar predicciones y guardar tu historial.",
    nameLabel: "Nombre",
    namePlaceholder: "Tu nombre",
    emailLabel: "Correo electrónico",
    emailPlaceholder: "tu@correo.com",
    signInCta: "Entrar",
    demoLogin: "Acceso demo rápido",
    demoHint: "Modo prototipo · sin contraseña requerida",
    welcomeBack: "Bienvenido",
    requireFields: "Completa nombre y correo.",
  },

  account: {
    title: "Mi Cuenta",
    profileLabel: "Perfil",
    memberSince: "Miembro desde",
    sessionLabel: "Sesión Actual",
    balanceLabel: "Saldo Disponible",
    netLabel: "Resultado de la Sesión",
    signOutCta: "Cerrar Sesión",
    placeholderNote:
      "Más opciones (KYC, límites, métodos de pago) llegarán en próximas versiones.",
  },

  historyPage: {
    title: "Historial de Apuestas",
    subtitle: "Resultados de tu sesión actual",
    empty: "Aún no tienes apuestas liquidadas.",
    goLive: "Ir a En Vivo",
    filterAll: "Todas",
    filterWins: "Ganadas",
    filterLosses: "Perdidas",
    filterCashouts: "Cobradas",
    summary: "Resumen",
    perBet: "Por apuesta",
  },

  openBetsPage: {
    title: "Mis Apuestas Abiertas",
    subtitle: "Apuestas activas pendientes de liquidación",
    empty: "No tienes apuestas activas en este momento.",
    goLive: "Ir al Evento en Vivo",
    pendingTag: "Pendiente",
    lockedAt: "Pago fijado en",
    currentValue: "Valor actual",
    boutContext: "En Pelea",
    yourPick: "Tu Selección",
    lineLonger: "Línea más larga",
    lineShorter: "Línea más corta",
  },

  limitsPage: {
    title: "Juego Responsable",
    subtitle:
      "Establece controles para mantener una experiencia segura y consciente.",
    sectionLimits: "Límites de Cuenta",
    depositLimitLabel: "Límite Diario de Depósito",
    depositLimitHint: "Cantidad máxima que puedes depositar en 24 horas.",
    lossLimitLabel: "Límite Diario de Pérdidas",
    lossLimitHint:
      "Si tus pérdidas del día alcanzan este monto, no podrás colocar más apuestas hasta el día siguiente.",
    sessionLimitLabel: "Tiempo de Sesión",
    sessionLimitHint:
      "Recibirás un aviso cuando hayas estado activo en la plataforma este tiempo.",
    noLimit: "Sin límite establecido",
    saveCta: "Guardar",
    savedHint: "Guardado",
    clearLimit: "Quitar",
    unitMinutes: "minutos",
    sectionExclusion: "Auto-exclusión",
    exclusionDesc:
      "Bloquea tu cuenta por un período. No podrás apostar ni depositar mientras la auto-exclusión esté activa.",
    exclude24h: "24 horas",
    exclude7d: "7 días",
    exclude30d: "30 días",
    excludeIndef: "Indefinido",
    activeNotice: "Auto-exclusión activa",
    activeUntil: "hasta",
    activeIndef: "por tiempo indefinido",
    cannotRemoveYet:
      "Solo puedes solicitar el levantamiento al finalizar el período.",
    removeExclusion: "Eliminar Auto-exclusión",
    confirmExcludeTitle: "Confirmar Auto-exclusión",
    confirmExcludeBody:
      "¿Seguro que quieres bloquear tu cuenta? No podrás revertir esta acción durante el período seleccionado.",
    confirmExcludeCta: "Sí, bloquear cuenta",
    confirmExcludeCancel: "Cancelar",
    regulatorNote:
      "PulsePlay opera bajo regulación SEGOB. Si necesitas ayuda con problemas de juego, contacta a una línea local de apoyo o consulta a un profesional de salud mental.",
    blockedBet: "No puedes apostar mientras tu auto-exclusión esté activa.",
    blockedDeposit:
      "No puedes depositar mientras tu auto-exclusión esté activa.",
    blockedDepositLimit:
      "Este monto excedería tu límite diario de depósito.",
    todayDeposited: "Depositado hoy",
    dailyLimit: "Límite diario",
    bannerTitle: "Auto-exclusión activa",
    bannerCta: "Ver detalles",
  },
};

export type AppStrings = typeof strings;
