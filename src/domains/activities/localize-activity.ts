import type { Activity, ContentReviewStatus } from "@/lib/types";
import type { SupportedLocale } from "@/i18n/config";

export type LocalizedActivityContent = {
  title?: string;
  childTitle?: string;
  description?: string;
  materials?: string[];
  materialsWarnings?: string[];
  instructions?: string[];
  thinkAboutIt?: string[];
  parentSupport?: string;
  safety?: string;
  reflectionQuestions?: string[];
  skills?: string[];
  digitalDemoPrompt?: string;
  islamicExplanation?: string;
  quranTranslation?: string;
  quranTranslationSource?: string;
  quranReviewStatus?: ContentReviewStatus | "";
  hadithText?: string;
  hadithReviewStatus?: ContentReviewStatus | "";
};

export type ActivityMessages = Record<string, LocalizedActivityContent>;

function pickList(overlay: string[] | undefined, fallback: string[]): string[] {
  return overlay && overlay.length > 0 ? overlay : fallback;
}

function approved(status: ContentReviewStatus | "" | undefined): boolean {
  return status === "approved";
}

export function localizeActivity(
  activity: Activity,
  overlay: LocalizedActivityContent | undefined,
  locale: SupportedLocale,
): Activity {
  if (!overlay) return activity;
  const next: Activity = {
    ...activity,
    title: overlay.title || activity.title,
    childTitle: overlay.childTitle || activity.childTitle,
    description: overlay.description || activity.description,
    materials: pickList(overlay.materials, activity.materials),
    materialsWarnings: pickList(overlay.materialsWarnings, activity.materialsWarnings),
    instructions: pickList(overlay.instructions, activity.instructions),
    thinkAboutIt: pickList(overlay.thinkAboutIt, activity.thinkAboutIt),
    parentSupport: overlay.parentSupport || activity.parentSupport,
    safety: overlay.safety || activity.safety,
    reflectionQuestions: pickList(
      overlay.reflectionQuestions,
      activity.reflectionQuestions,
    ),
    skills: pickList(overlay.skills, activity.skills),
    digitalDemo: {
      ...activity.digitalDemo,
      prompt: overlay.digitalDemoPrompt || activity.digitalDemo.prompt,
    },
  };

  if (!activity.islamicConnection) return next;

  const islamic = { ...activity.islamicConnection };
  if (overlay.islamicExplanation) islamic.explanation = overlay.islamicExplanation;
  if (islamic.quran) {
    const translation =
      locale === "en" || approved(overlay.quranReviewStatus)
        ? overlay.quranTranslation || islamic.quran.translation
        : islamic.quran.translation;
    islamic.quran = {
      ...islamic.quran,
      translation,
      translationSource:
        overlay.quranTranslationSource || islamic.quran.translationSource,
    };
  }
  if (islamic.hadith && (locale === "en" || approved(overlay.hadithReviewStatus))) {
    islamic.hadith = {
      ...islamic.hadith,
      text: overlay.hadithText || islamic.hadith.text,
    };
  }
  next.islamicConnection = islamic;
  return next;
}

export function localizeActivities(
  activities: Activity[],
  messages: ActivityMessages,
  locale: SupportedLocale,
): Activity[] {
  return activities.map((activity) =>
    localizeActivity(activity, messages[activity.id], locale),
  );
}

export function activitySearchHaystack(activity: Activity): string {
  return `${activity.title} ${activity.description} ${activity.skills.join(" ")}`;
}
