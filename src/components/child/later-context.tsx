"use client";

import { useLocale, useTranslations } from "next-intl";
import { familyDayService } from "@/domains/family-day/family-day-service";
import { formatDayTime, laterForChild } from "@/domains/family-day/day-plan";
import { childColor } from "@/shared/design/tokens";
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
    <div className="mb-5 mt-2 w-full max-w-xs text-center">
      {childName && !compact && (
        <p className="font-[family-name:var(--font-display)] text-xl font-extrabold text-navy">
          {childName}
        </p>
      )}
      <p className="text-xs font-extrabold uppercase tracking-wide text-emerald">
        {t("later")}
      </p>
      <ul className="mt-1.5 space-y-1.5">
        {later.map((item) => {
          const label = item.childLabelKey
            ? t(`laterItems.${item.childLabelKey}`)
            : (item.title ?? "");
          if (!label) return null;
          return (
            <li key={item.id} className="flex items-center justify-center gap-2">
              <span
                className="inline-flex min-h-8 items-center rounded-full px-2.5 font-[family-name:var(--font-display)] text-sm font-extrabold tabular-nums text-navy"
                style={{ backgroundColor: childColor.think }}
              >
                {formatDayTime(item.minute, locale)}
              </span>
              <span aria-hidden className="text-xl leading-none">
                {item.emoji}
              </span>
              <span className="font-[family-name:var(--font-display)] text-base font-extrabold text-navy">
                {label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
