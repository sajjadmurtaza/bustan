import { ACTIVITIES } from "../src/domains/activities/seed";
import { hasRequiredSources } from "../src/domains/islamic-content/visible-islamic-content";

const errors: string[] = [];

for (const activity of ACTIVITIES) {
  const islam = activity.islamicConnection;
  if (!islam) continue;

  if (!islam.characterTheme.trim()) {
    errors.push(`${activity.id} islamic connection is missing a character theme`);
  }
  if (!islam.explanation.trim()) {
    errors.push(`${activity.id} islamic connection is missing an explanation`);
  }
  if (!islam.contentReviewStatus) {
    errors.push(`${activity.id} islamic connection is missing review status`);
  }
  if (islam.contentReviewStatus === "approved") {
    if (!hasRequiredSources(islam)) {
      errors.push(`${activity.id} is approved but missing required sources`);
    }
    if (islam.quran) {
      const quran = islam.quran;
      if (!quran.translationSource.trim() || quran.surah < 1 || quran.ayah < 1) {
        errors.push(`${activity.id} approved Qur'an metadata is incomplete`);
      }
    }
    if (islam.hadith) {
      const hadith = islam.hadith;
      if (
        !hadith.collection.trim() ||
        !hadith.reference.trim() ||
        !hadith.text.trim() ||
        !hadith.authenticationInformation.trim()
      ) {
        errors.push(`${activity.id} approved hadith metadata is incomplete`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log("Islamic content sources are structurally valid.");
