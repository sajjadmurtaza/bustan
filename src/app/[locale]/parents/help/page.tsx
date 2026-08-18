"use client";

import { useTranslations } from "next-intl";
import { HelpAccordion } from "@/components/parent/help-accordion";
import { ListMark } from "@/components/parent/list-picture";
import {
  HELP_CATEGORY_IDS,
  featuredHelpTopics,
  helpTopicsByCategory,
} from "@/domains/help/topics";

export default function ParentHelpPage() {
  const t = useTranslations("parent.help");
  const featured = featuredHelpTopics();

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {t("title")}
      </h1>
      <p className="mt-2 text-navy/70">{t("lead")}</p>
      <h2
        id="questions"
        className="mt-8 font-[family-name:var(--font-display)] text-2xl font-extrabold"
      >
        {t("commonTitle")}
      </h2>
      <div className="mt-4">
        <HelpAccordion topics={featured} />
      </div>
      {HELP_CATEGORY_IDS.map((category) => {
        const topics = helpTopicsByCategory(category);
        if (!topics.length) return null;
        return (
          <section
            key={category}
            id={category === "privacy" ? "privacy" : category}
            className="mt-8"
          >
            <h2 className="flex items-center gap-3 font-[family-name:var(--font-display)] text-xl font-extrabold">
              <ListMark kind={category} />
              {t(`categories.${category}`)}
            </h2>
            <div className="mt-3">
              <HelpAccordion topics={topics} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
