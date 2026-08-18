import type { Activity, IslamicConnection } from "@/lib/types";

export function isApprovedIslamicContent(
  connection: IslamicConnection | null,
): connection is IslamicConnection {
  return connection?.contentReviewStatus === "approved";
}

/**
 * Child Mode may only render approved, sourced Islamic copy.
 * Parent Mode may still inspect draft or under-review sources.
 */
export function visibleIslamicConnection(
  activity: Activity,
  mode: "child" | "parent",
): IslamicConnection | null {
  if (!activity.islamicConnection) return null;
  if (mode === "child" && !isApprovedIslamicContent(activity.islamicConnection)) {
    return null;
  }
  return activity.islamicConnection;
}

export function hasRequiredSources(connection: IslamicConnection): boolean {
  if (connection.quran) {
    return Boolean(
      connection.quran.surah &&
      connection.quran.ayah &&
      connection.quran.arabic &&
      connection.quran.translation &&
      connection.quran.translationSource,
    );
  }
  if (connection.hadith) {
    return Boolean(
      connection.hadith.collection &&
      connection.hadith.reference &&
      connection.hadith.text,
    );
  }
  return true;
}
