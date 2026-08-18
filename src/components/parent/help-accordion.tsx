"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ListMark } from "@/components/parent/list-picture";
import { HELP_TOPICS, type HelpTopic } from "@/domains/help/topics";

export function HelpAccordion({
  topics = HELP_TOPICS,
  id,
}: {
  topics?: readonly HelpTopic[];
  id?: string;
}) {
  const t = useTranslations("parent.help");
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div
      id={id}
      className="divide-y divide-[#e2d4b5] overflow-hidden rounded-[1.6rem] bg-white shadow-[0_10px_24px_rgba(27,43,75,0.06)]"
    >
      {topics.map((topic) => {
        const open = openId === topic.id;
        return (
          <div key={topic.id}>
            <button
              type="button"
              aria-expanded={open}
              className="flex w-full touch-pan-y items-center justify-between gap-3 px-5 py-4 text-start font-extrabold"
              onClick={() => setOpenId(open ? null : topic.id)}
            >
              <ListMark kind={topic.category} />
              <span dir="auto" className="min-w-0 flex-1">
                {t(`topics.${topic.id}.q`)}
              </span>
              <span aria-hidden className="text-navy/40">
                {open ? "–" : "+"}
              </span>
            </button>
            {open ? (
              <p dir="auto" className="px-5 pb-4 text-navy/75">
                {t(`topics.${topic.id}.a`)}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
