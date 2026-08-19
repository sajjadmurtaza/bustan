"use client";

import { useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import { StartOrReplace } from "@/components/parent/start-or-replace";
import { ChildSwitcher } from "@/components/parent/child-switcher";
import { DayStrip } from "@/components/parent/day-strip";
import { ParentButton } from "@/components/parent/parent-button";
import { useLocalizedActivity } from "@/i18n/use-localized-activities";
import { familyDayService } from "@/domains/family-day/family-day-service";
import {
  addDays,
  buildTimeline,
  formatDayTime,
  opportunityTone,
  parseTimeInput,
  sameDay,
  type DayItem,
  type DayItemKind,
} from "@/domains/family-day/day-plan";
import { systemClock } from "@/shared/lib/clock";

function itemTitle(item: DayItem, label: (key: string) => string) {
  return item.title ?? (item.titleKey ? label(`items.${item.titleKey}`) : "");
}

function Opportunity({
  childId,
  activityId,
  whyKey,
  tone,
}: {
  childId: string;
  activityId: string;
  whyKey?: string;
  tone: "moment" | "possible";
}) {
  const t = useTranslations("parent.day");
  const activity = useLocalizedActivity(activityId);
  if (!activity) return null;
  const title = whyKey ? t(`moments.${whyKey}.title`) : activity.title;
  const childLine = whyKey ? t(`moments.${whyKey}.child`) : activity.childTitle;
  return (
    <div className="mt-2 rounded-2xl bg-[#fffaf0] p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald">
        🌱 {tone === "moment" ? t("moment") : t("possible")}
      </p>
      <p className="mt-1 font-extrabold">{title}</p>
      {tone === "moment" && childLine && (
        <p className="mt-1 text-navy/70">“{childLine}”</p>
      )}
      {tone === "moment" && (
        <StartOrReplace
          childId={childId}
          next={activity}
          label={t("useIdea")}
          className="mt-3 inline-flex min-h-10 items-center justify-center rounded-full bg-emerald px-4 py-2 text-sm font-bold text-white"
        />
      )}
    </div>
  );
}

export function FamilyTimeline({ children }: { children?: ReactNode }) {
  const t = useTranslations("parent.day");
  const locale = useLocale();
  const { child, refresh } = useApp();
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("16:30");
  const [kind, setKind] = useState<DayItemKind>("event");
  const now = systemClock.now();
  const [selected, setSelected] = useState(() => addDays(now, 0));
  const today = sameDay(selected, now);
  const items = familyDayService.listDay(selected);
  const slots = buildTimeline(items, now, { showNow: today });
  const dateLabel = selected.toLocaleDateString(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  if (!child) return null;

  return (
    <section className="mt-2">
      <div className="flex items-end justify-between gap-3">
        <ChildSwitcher />
        <button
          type="button"
          className="text-sm font-semibold text-navy/60"
          aria-label={t("today")}
          onClick={() => setSelected(addDays(now, 0))}
        >
          {dateLabel}
        </button>
      </div>
      <DayStrip selected={selected} today={now} onSelect={setSelected} />

      {children}

      <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-emerald">
        {t("today")}
      </p>
      <ol className="relative mt-2">
        <span
          className="pointer-events-none absolute bottom-3 top-3 w-px bg-navy/15 start-[4.4rem]"
          aria-hidden
        />
        {slots.map((slot) => {
          if (slot.type === "now") {
            return (
              <li key="now" className="relative grid grid-cols-[3.6rem_1fr] gap-x-4 py-3">
                <span />
                <p className="flex items-center gap-2 text-sm font-extrabold text-coral">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-coral" />
                  {t("now")}
                  <span className="font-semibold text-coral/80">
                    {formatDayTime(slot.minute, locale)}
                  </span>
                </p>
              </li>
            );
          }
          const { item, passed } = slot;
          const tone = opportunityTone(items, item, now, { today });
          return (
            <li
              key={item.id}
              className={`relative grid grid-cols-[3.6rem_1fr] gap-x-4 py-3 ${
                passed ? "opacity-60" : ""
              }`}
            >
              <p className="pt-0.5 text-end text-sm font-semibold text-navy/55">
                {formatDayTime(item.minute, locale)}
              </p>
              <div>
                <p className="text-xl font-extrabold">
                  {item.emoji} {itemTitle(item, (key) => t(key))}
                </p>
                {tone && item.activityId && (
                  <Opportunity
                    childId={child.id}
                    activityId={item.activityId}
                    whyKey={item.whyKey}
                    tone={tone}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {!adding ? (
        <ParentButton variant="quiet" className="mt-4" onClick={() => setAdding(true)}>
          {t("addSomething")}
        </ParentButton>
      ) : (
        <form
          className="mt-4 rounded-[1.6rem] bg-white p-5"
          onSubmit={(event) => {
            event.preventDefault();
            const minute = parseTimeInput(time);
            if (!title.trim() || minute == null) return;
            familyDayService.add({ title: title.trim(), minute, kind }, selected);
            setTitle("");
            setAdding(false);
            refresh();
          }}
        >
          <p className="font-extrabold">{t("add")}</p>
          <label className="mt-3 block text-sm font-semibold">
            {t("addTitle")}
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mt-1 min-h-12 w-full rounded-2xl bg-[#fff9ed] px-4"
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-3">
            <label className="text-sm font-semibold">
              {t("addTime")}
              <input
                type="time"
                value={time}
                onChange={(event) => setTime(event.target.value)}
                className="mt-1 min-h-12 rounded-2xl bg-[#fff9ed] px-4"
              />
            </label>
            <label className="text-sm font-semibold">
              {t("addKind")}
              <select
                value={kind}
                onChange={(event) => setKind(event.target.value as DayItemKind)}
                className="mt-1 min-h-12 rounded-2xl bg-[#fff9ed] px-4"
              >
                <option value="event">{t("kinds.event")}</option>
                <option value="responsibility">{t("kinds.responsibility")}</option>
              </select>
            </label>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <ParentButton type="submit" variant="navy">
              {t("save")}
            </ParentButton>
            <ParentButton variant="quiet" onClick={() => setAdding(false)}>
              {t("cancel")}
            </ParentButton>
          </div>
        </form>
      )}
    </section>
  );
}
