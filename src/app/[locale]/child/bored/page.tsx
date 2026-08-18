"use client";

import { useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import { ChildLoading, ChildShell } from "@/components/child/child-shell";
import { CategoryIcon } from "@/components/child/icons/category-icon";
import { Character } from "@/components/characters/character";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { missionService } from "@/domains/mission/mission-service";
import { recommendBored } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { useRouter } from "@/i18n/navigation";
import { useLocalizedActivities } from "@/i18n/use-localized-activities";
import type { CategoryId } from "@/lib/types";

const CHOICES = [
  { vibe: "build", icon: "build", label: "build" },
  { vibe: "move", icon: "move", label: "run" },
  { vibe: "help", icon: "deen", label: "help" },
  { vibe: "create", icon: "create", label: "art" },
  { vibe: "explore", icon: "nature", label: "outside" },
] as const;

export default function BoredPage() {
  const t = useTranslations("child.bored");
  const characters = useTranslations("common.characters");
  const catalog = useLocalizedActivities();
  const router = useRouter();
  const { child, refresh } = useApp();
  if (!child) return <ChildLoading />;

  return (
    <ChildShell>
      <div className="mx-auto max-w-xl">
        <div className="flex items-end gap-3">
          <Character id="noor" state="wave" />
          <SpeechBubble speaker={characters("noor.name")}>{t("title")}</SpeechBubble>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {CHOICES.map((choice) => (
            <button
              key={choice.vibe}
              type="button"
              className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-[1.8rem] bg-[#fffaf0] px-3 py-4 text-xl font-extrabold"
              onClick={() => {
                const rec = recommendBored(
                  child,
                  catalog,
                  reflectionService.listForChild(child.id),
                  choice.vibe,
                );
                missionService.start(child.id, rec.activity.id);
                refresh();
                router.push(`/child/mission/${rec.activity.id}`);
              }}
            >
              <CategoryIcon id={choice.icon as CategoryId} size={56} />
              {t(choice.label)}
            </button>
          ))}
        </div>
      </div>
    </ChildShell>
  );
}
