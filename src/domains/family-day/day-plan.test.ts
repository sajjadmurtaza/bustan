import { describe, expect, it } from "vitest";
import {
  DEFAULT_DAY,
  addDays,
  buildTimeline,
  dateKey,
  formatDayTime,
  laterForChild,
  minuteOfDay,
  opportunityTone,
  parseTimeInput,
  stripDays,
} from "./day-plan";

describe("family day plan", () => {
  it("places the now marker between passed and upcoming items", () => {
    const now = new Date("2026-08-19T15:48:00");
    const slots = buildTimeline(DEFAULT_DAY, now);
    const kinds = slots.map((slot) => (slot.type === "now" ? "now" : slot.item.id));
    expect(kinds).toEqual(["school", "home", "now", "swimming", "dinner"]);
    expect(
      slots.find((slot) => slot.type === "item" && slot.item.id === "school"),
    ).toMatchObject({ passed: true });
  });

  it("hides the now marker when looking at another day", () => {
    const slots = buildTimeline(DEFAULT_DAY, new Date("2026-08-19T15:48:00"), {
      showNow: false,
    });
    expect(slots.every((slot) => slot.type === "item")).toBe(true);
    expect(slots.every((slot) => slot.type === "item" && !slot.passed)).toBe(true);
  });

  it("does not invent overdue or remaining counts", () => {
    const slots = buildTimeline(DEFAULT_DAY, new Date("2026-08-19T21:00:00"));
    expect(slots.at(-1)).toEqual({ type: "now", minute: 21 * 60 });
    expect(
      slots.filter((slot) => slot.type === "item").every((slot) => slot.passed),
    ).toBe(true);
  });

  it("offers only the next idea as a usable moment", () => {
    const now = new Date("2026-08-19T15:48:00");
    const swimming = DEFAULT_DAY.find((item) => item.id === "swimming")!;
    const dinner = DEFAULT_DAY.find((item) => item.id === "dinner")!;
    expect(opportunityTone(DEFAULT_DAY, swimming, now, { today: true })).toBe("moment");
    expect(opportunityTone(DEFAULT_DAY, dinner, now, { today: true })).toBe("possible");
    expect(opportunityTone(DEFAULT_DAY, swimming, now, { today: false })).toBe(
      "possible",
    );
  });

  it("gives children only upcoming context, never a backlog", () => {
    const later = laterForChild(DEFAULT_DAY, new Date("2026-08-19T15:48:00"));
    expect(later.map((item) => item.id)).toEqual(["swimming", "dinner"]);
    expect(later.map((item) => item.minute)).toEqual([16 * 60 + 30, 18 * 60 + 30]);
  });

  it("parses a parent time field", () => {
    expect(parseTimeInput("16:30")).toBe(16 * 60 + 30);
    expect(parseTimeInput("24:00")).toBeNull();
    expect(formatDayTime(8 * 60 + 30, "en-US")).toMatch(/8:30/);
    expect(formatDayTime(15 * 60 + 48, "en-US")).toMatch(/3:48/);
    expect(formatDayTime(15 * 60 + 48, "ja-JP")).toMatch(/15:48/);
    expect(minuteOfDay(new Date("2026-08-19T09:41:00"))).toBe(9 * 60 + 41);
  });

  it("builds a five-day strip around the selected day", () => {
    const center = new Date("2026-08-19T12:00:00");
    expect(stripDays(center).map(dateKey)).toEqual([
      "2026-08-17",
      "2026-08-18",
      "2026-08-19",
      "2026-08-20",
      "2026-08-21",
    ]);
    expect(dateKey(addDays(center, 1))).toBe("2026-08-20");
  });
});
