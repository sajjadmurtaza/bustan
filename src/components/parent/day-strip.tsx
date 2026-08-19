"use client";

import { useTranslations } from "next-intl";
import { addDays, sameDay, stripDays } from "@/domains/family-day/day-plan";
import { ParentButton } from "@/components/parent/parent-button";

export function DayStrip({
  selected,
  today,
  onSelect,
}: {
  selected: Date;
  today: Date;
  onSelect: (date: Date) => void;
}) {
  const t = useTranslations("parent.day");
  const days = stripDays(selected);
  const todayInStrip = days.some((day) => sameDay(day, today));
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between gap-1">
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full text-xl font-extrabold text-navy/70"
          aria-label={t("prevDay")}
          onClick={() => onSelect(addDays(selected, -1))}
        >
          <span aria-hidden className="rtl:-scale-x-100">
            ◀
          </span>
        </button>
        <ol className="flex flex-1 items-center justify-between">
          {days.map((day) => {
            const selectedDay = sameDay(day, selected);
            const isToday = sameDay(day, today);
            return (
              <li key={day.toISOString()}>
                <button
                  type="button"
                  onClick={() => onSelect(day)}
                  className={`flex h-11 min-w-11 items-center justify-center rounded-2xl px-2 text-lg font-extrabold ${
                    selectedDay
                      ? "bg-navy text-cream"
                      : isToday
                        ? "text-emerald"
                        : "text-navy/55"
                  }`}
                  aria-current={selectedDay ? "date" : undefined}
                >
                  {day.getDate()}
                </button>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full text-xl font-extrabold text-navy/70"
          aria-label={t("nextDay")}
          onClick={() => onSelect(addDays(selected, 1))}
        >
          <span aria-hidden className="rtl:-scale-x-100">
            ▶
          </span>
        </button>
      </div>
      {!todayInStrip && (
        <div className="mt-2 flex justify-center">
          <ParentButton variant="primary" onClick={() => onSelect(addDays(today, 0))}>
            {t("today")} · {today.getDate()}
          </ParentButton>
        </div>
      )}
    </div>
  );
}
