"use client";

import { useLocale, useTranslations } from "next-intl";
import { familyDayService } from "@/domains/family-day/family-day-service";
import { formatDayTime, laterForChild } from "@/domains/family-day/day-plan";
import { systemClock } from "@/shared/lib/clock";

/** Visual context only. Never a second start button. */
export function LaterContext({
  childName,
  compact = false,
}: {
  childName?: string;
  compact?: boolean;
}) {
  const t = useTranslations("child.home");
  const locale = useLocale();
  const later = laterForChild(
    familyDayService.listDay(),
    systemClock.now(),
    compact ? 1 : 3,
  );
  if (later.length === 0) return null;

  return (
    <div className="mt-3 w-full max-w-xs text-center">
      {childName && !compact && (
        <p className="font-[family-name:var(--font-display)] text-xl font-extrabold">
          {childName}
        </p>
      )}
      <p className="text-sm font-extrabold uppercase tracking-wide text-navy/55">
        {t("later")}
      </p>
      <ul className="mt-1 space-y-1">
        {later.map((item) => {
          const label = item.childLabelKey
            ? t(`laterItems.${item.childLabelKey}`)
            : (item.title ?? "");
          if (!label) return null;
          return (
            <li key={item.id} className="text-base font-semibold text-navy/70">
              <span className="tabular-nums text-navy/55">
                {formatDayTime(item.minute, locale)}
              </span>
              <span>
                {" "}
                {item.emoji} {label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
