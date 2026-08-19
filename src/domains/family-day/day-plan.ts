export const DAY_ITEM_KINDS = ["event", "responsibility"] as const;
export type DayItemKind = (typeof DAY_ITEM_KINDS)[number];

export type DayItem = {
  id: string;
  kind: DayItemKind;
  minute: number;
  emoji: string;
  titleKey?: string;
  title?: string;
  childLabelKey?: string;
  activityId?: string;
  whyKey?: string;
};

export type SometimeItem = {
  id: string;
  emoji: string;
  titleKey: string;
  activityId: string;
};

export type TimelineSlot =
  | { type: "now"; minute: number }
  | { type: "item"; item: DayItem; passed: boolean };

export const DEFAULT_DAY: DayItem[] = [
  {
    id: "school",
    kind: "event",
    minute: 8 * 60 + 30,
    emoji: "🎒",
    titleKey: "school",
    childLabelKey: "school",
  },
  {
    id: "home",
    kind: "event",
    minute: 15 * 60 + 30,
    emoji: "🏠",
    titleKey: "home",
    childLabelKey: "home",
  },
  {
    id: "swimming",
    kind: "event",
    minute: 16 * 60 + 30,
    emoji: "🏊",
    titleKey: "swimming",
    childLabelKey: "swimming",
    activityId: "build-organize-drawer",
    whyKey: "swimming",
  },
  {
    id: "dinner",
    kind: "responsibility",
    minute: 18 * 60 + 30,
    emoji: "🍽",
    titleKey: "dinner",
    childLabelKey: "dinner",
    activityId: "deen-set-table",
    whyKey: "dinner",
  },
];

export const DEFAULT_SOMETIME: SometimeItem[] = [
  {
    id: "grandma",
    emoji: "🎨",
    titleKey: "grandma",
    activityId: "create-thankful-drawing",
  },
  {
    id: "seeds",
    emoji: "🌱",
    titleKey: "seeds",
    activityId: "nature-grow-bean",
  },
  {
    id: "tidy",
    emoji: "🧹",
    titleKey: "tidy",
    activityId: "deen-clean-space",
  },
];

export function minuteOfDay(date: Date): number {
  return date.getHours() * 60 + date.getMinutes();
}

export function clockDate(minute: number): Date {
  const hours = Math.floor(minute / 60);
  const mins = minute % 60;
  return new Date(2026, 0, 1, hours, mins, 0, 0);
}

/** Locale-aware clock. Do not hand-build "3:48 pm". */
export function formatDayTime(minute: number, locale = "en"): string {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
  }).format(clockDate(minute));
}

export function dateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function sameDay(a: Date, b: Date): boolean {
  return dateKey(a) === dateKey(b);
}

export function addDays(date: Date, amount: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  next.setHours(12, 0, 0, 0);
  return next;
}

export function stripDays(center: Date, span = 2): Date[] {
  return Array.from({ length: span * 2 + 1 }, (_, index) =>
    addDays(center, index - span),
  );
}

export type OpportunityTone = "moment" | "possible";

/** Next upcoming idea today can be used. Later ones stay possible, with no pressure. */
export function opportunityTone(
  items: DayItem[],
  item: DayItem,
  now: Date,
  options: { today: boolean },
): OpportunityTone | null {
  if (!item.activityId) return null;
  if (!options.today) return "possible";
  const minute = minuteOfDay(now);
  if (item.minute <= minute) return null;
  const next = [...items]
    .filter((entry) => entry.activityId && entry.minute > minute)
    .sort((a, b) => a.minute - b.minute)[0];
  return next?.id === item.id ? "moment" : "possible";
}

export function parseTimeInput(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const mins = Number(match[2]);
  if (hours > 23 || mins > 59) return null;
  return hours * 60 + mins;
}

/** Context only. Passed items are not overdue and carry no score. */
export function buildTimeline(
  items: DayItem[],
  now: Date,
  options?: { showNow?: boolean },
): TimelineSlot[] {
  const ordered = [...items].sort((a, b) => a.minute - b.minute);
  if (options?.showNow === false) {
    return ordered.map((item) => ({ type: "item" as const, item, passed: false }));
  }
  const minute = minuteOfDay(now);
  const slots: TimelineSlot[] = [];
  let placedNow = false;
  for (const item of ordered) {
    if (!placedNow && item.minute > minute) {
      slots.push({ type: "now", minute });
      placedNow = true;
    }
    slots.push({ type: "item", item, passed: item.minute < minute });
  }
  if (!placedNow) slots.push({ type: "now", minute });
  return slots;
}

export function laterForChild(
  items: DayItem[],
  now: Date,
  limit = 3,
): DayItem[] {
  const minute = minuteOfDay(now);
  return [...items]
    .filter((item) => item.minute > minute && item.childLabelKey)
    .sort((a, b) => a.minute - b.minute)
    .slice(0, limit);
}
