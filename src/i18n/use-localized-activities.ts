"use client";

import { useLocale, useMessages } from "next-intl";
import { activityService } from "@/domains/activities/activity-service";
import {
  localizeActivities,
  localizeActivity,
  type ActivityMessages,
} from "@/domains/activities/localize-activity";
import { parseLocale } from "./config";

export function useActivityMessages(): ActivityMessages {
  const messages = useMessages() as { activities?: ActivityMessages };
  return messages.activities ?? {};
}

export function useLocalizedActivities() {
  const locale = parseLocale(useLocale());
  const overlays = useActivityMessages();
  return localizeActivities(activityService.list(), overlays, locale);
}

export function useLocalizedActivity(id: string | undefined) {
  const locale = parseLocale(useLocale());
  const overlays = useActivityMessages();
  const activity = id ? activityService.get(id) : undefined;
  return activity ? localizeActivity(activity, overlays[activity.id], locale) : undefined;
}
