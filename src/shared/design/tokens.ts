export const motion = {
  duration: {
    fast: 0.18,
    normal: 0.35,
    pop: 0.28,
    wiggle: 0.42,
    celebration: 1.6,
    ambient: 18,
    attention: 0.7,
  },
  spring: {
    snap: { type: "spring" as const, stiffness: 420, damping: 28 },
    lift: { type: "spring" as const, stiffness: 260, damping: 22 },
    return: { type: "spring" as const, stiffness: 320, damping: 26 },
  },
} as const;

export const touchTarget = {
  minimum: 48,
  childPrimary: 64,
  childHuge: 88,
  dropForgiveness: 48,
  magneticRadius: 96,
} as const;

export const radius = {
  card: "1.6rem",
  childButton: "999px",
  playObject: "1.8rem",
  speech: "1.6rem",
} as const;

export const parentAction = {
  primary:
    "inline-flex min-h-12 items-center justify-center rounded-full bg-emerald px-5 py-2 font-bold text-white",
  navy: "inline-flex min-h-12 items-center justify-center rounded-full bg-navy px-5 font-bold text-cream",
  secondary:
    "inline-flex min-h-12 items-center justify-center rounded-full bg-white px-5 py-2 font-semibold",
  quiet: "min-h-12 text-navy/70",
} as const;

export const measure = {
  parentPage: "mx-auto max-w-5xl px-4",
  childStack: "mx-auto w-full max-w-md",
} as const;

/** One box for parent tabs, public catalog, and celebration messages. */
export const surface = {
  card: "min-w-0 rounded-[1.6rem] bg-white p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]",
  warm: "min-w-0 rounded-[1.6rem] bg-[#fffaf0] p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]",
} as const;

/** Child stickers and press — reuse, do not invent a second note card. */
export const childSurface = {
  sticker:
    "whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-center text-xs font-extrabold text-navy shadow-[0_3px_0_#e6c43a] ring-2 ring-sun",
  paper:
    "relative min-w-0 max-w-md flex-1 touch-pan-y rounded-[1.6rem] rounded-bl-sm bg-[#fffaf0] px-5 py-4 shadow-[0_5px_0_#e6c43a,0_10px_24px_rgba(27,43,75,0.1)] ring-2 ring-sun",
  chip: "inline-flex min-h-8 items-center rounded-full px-2.5 font-[family-name:var(--font-display)] text-sm font-extrabold tabular-nums text-navy shadow-[0_3px_0_#d4b33a] ring-2 ring-white",
} as const;

export const childScale = {
  characterGuide: 120,
  characterHint: 88,
  icon: 56,
  speechMax: "20rem",
} as const;

export const childIdle = {
  level1Ms: 4000,
  level2Ms: 7000,
  level3Ms: 11000,
  hintAfterMisses: 2,
} as const;

export const childColor = {
  background: "#FFF9ED",
  text: "#263238",
  action: "#FF786B",
  think: "#FFD84D",
  build: "#FFA94D",
  nature: "#72D572",
  move: "#59C7F2",
  create: "#A98BEF",
  deen: "#F58BB5",
} as const;

export const zIndex = {
  header: 20,
  dragged: 40,
  modal: 50,
  celebration: 45,
} as const;
