import { activityService } from "@/domains/activities/activity-service";
import {
  localizeActivity,
  type LocalizedActivityContent,
} from "@/domains/activities/localize-activity";
import { parseLocale } from "@/i18n/config";
import { loadMessages } from "@/i18n/load-messages";
import { featuredBySlug } from "./public-catalog";

export async function loadPublicActivity(locale: string, slug: string) {
  const featured = featuredBySlug(slug);
  if (!featured) return null;
  const activity = activityService.get(featured.activityId);
  if (!activity) return null;
  const lang = parseLocale(locale);
  const messages = await loadMessages(lang);
  const overlay = messages.activities[activity.id] as
    LocalizedActivityContent | undefined;
  return {
    featured,
    activity: localizeActivity(activity, overlay, lang),
  };
}
