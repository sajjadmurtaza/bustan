import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SeoJsonLd } from "@/components/seo/json-ld";
import { activityService } from "@/domains/activities/activity-service";
import {
  localizeActivity,
  type LocalizedActivityContent,
} from "@/domains/activities/localize-activity";
import { localePath } from "@/domains/marketing/seo";
import { buildMetadata } from "@/domains/marketing/seo-metadata";
import { parseLocale } from "@/i18n/config";
import { loadMessages } from "@/i18n/load-messages";

async function localizedActivity(locale: string, id: string) {
  const activity = activityService.get(id);
  if (!activity) return { title: id, description: undefined as string | undefined };
  const lang = parseLocale(locale);
  const messages = await loadMessages(lang);
  const overlay = messages.activities[id] as LocalizedActivityContent | undefined;
  const localized = localizeActivity(activity, overlay, lang);
  return { title: localized.title, description: localized.description };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  const activity = await localizedActivity(locale, id);
  return buildMetadata(
    locale,
    `parents/activities/${id}`,
    activity.title,
    activity.description,
  );
}

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const activity = await localizedActivity(locale, id);
  return (
    <>
      <SeoJsonLd
        pathname={localePath(parseLocale(locale), `parents/activities/${id}`)}
        topic={activity.title}
        description={activity.description}
      />
      {children}
    </>
  );
}
