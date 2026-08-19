import { systemClock } from "@/shared/lib/clock";
import {
  DEFAULT_DAY,
  DEFAULT_SOMETIME,
  dateKey,
  type DayItem,
  type DayItemKind,
  type SometimeItem,
} from "./day-plan";

const KEY = "bustan.familyDay.v1";

type Saved = { extrasByDay: Record<string, DayItem[]> };

function read(): Saved {
  if (typeof window === "undefined") return { extrasByDay: {} };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { extrasByDay: {} };
    const parsed = JSON.parse(raw) as Partial<Saved> & { extras?: DayItem[] };
    if (parsed.extrasByDay && typeof parsed.extrasByDay === "object") {
      return { extrasByDay: parsed.extrasByDay };
    }
    if (Array.isArray(parsed.extras)) {
      return { extrasByDay: { [dateKey(systemClock.now())]: parsed.extras } };
    }
    return { extrasByDay: {} };
  } catch {
    return { extrasByDay: {} };
  }
}

function write(saved: Saved) {
  window.localStorage.setItem(KEY, JSON.stringify(saved));
}

export const familyDayService = {
  listDay(date: Date = systemClock.now()): DayItem[] {
    return [...DEFAULT_DAY, ...(read().extrasByDay[dateKey(date)] ?? [])];
  },
  listSometime(): SometimeItem[] {
    return DEFAULT_SOMETIME;
  },
  add(
    input: { title: string; minute: number; kind: DayItemKind; emoji?: string },
    date: Date = systemClock.now(),
  ) {
    const key = dateKey(date);
    const saved = read();
    const extras = [
      ...(saved.extrasByDay[key] ?? []),
      {
        id: `extra_${Date.now()}`,
        kind: input.kind,
        minute: input.minute,
        emoji: input.emoji ?? "📌",
        title: input.title.trim(),
      },
    ];
    write({ extrasByDay: { ...saved.extrasByDay, [key]: extras } });
    return extras.at(-1)!;
  },
};
