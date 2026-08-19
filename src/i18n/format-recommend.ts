"use client";

import { useTranslations } from "next-intl";
import type { RecommendReasonItem } from "@/domains/recommendations/recommend";

export function useFormatRecommend() {
  const t = useTranslations("parent.recommend");
  const moments = useTranslations("parent.now.moment");
  const categories = useTranslations("common.categories");

  function reasonText(item: RecommendReasonItem): string {
    const category = item.values.category
      ? categories(`${item.values.category}.label`)
      : "";
    if (item.id === "likes_category") {
      return t("likesCategory", { name: item.values.name ?? "", category });
    }
    if (item.id === "fits_minutes") {
      return t("fitsMinutes", { minutes: item.values.minutes ?? 0 });
    }
    if (item.id === "variety") {
      return t("variety", { name: item.values.name ?? "", category });
    }
    if (item.id === "fits_moment") {
      const moment = item.values.moment;
      return t("fitsMoment", {
        moment: moment && moment !== "any" ? moments(moment) : "",
      });
    }
    return t("safeAge", { age: item.values.age ?? 0 });
  }

  function why(items: RecommendReasonItem[], name: string): string {
    if (items.length === 0) return t("fallback", { name });
    return t("because", { reasons: items.map(reasonText).join(", ") });
  }

  return { reasonText, why };
}
