"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import { ChildLoading } from "@/components/child/child-shell";
import { CategoryIcon } from "@/components/child/icons/category-icon";
import { Character } from "@/components/characters/character";
import { MissionInvite } from "@/components/child/mission-invite";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { markChildTransition } from "@/components/child/play/child-nav-guard";
import { missionService } from "@/domains/mission/mission-service";
import { recommendBored } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { useRouter } from "@/i18n/navigation";
import { useLocalizedActivities } from "@/i18n/use-localized-activities";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { CATEGORY_META, type CategoryId } from "@/lib/types";
import type { Activity } from "@/lib/types";

const CHOICES = [
  { vibe: "build", icon: "build", label: "build", tone: "bg-[#f4c95d]" },
  { vibe: "move", icon: "move", label: "move", tone: "bg-[#ff786b] text-white" },
  { vibe: "help", icon: "deen", label: "help", tone: "bg-[#6ec4e0]" },
  { vibe: "create", icon: "create", label: "create", tone: "bg-[#e8b4d4]" },
  { vibe: "explore", icon: "nature", label: "explore", tone: "bg-[#7ecf8a]" },
] as const;

export default function BoredPage() {
  const t = useTranslations("child.bored");
  const home = useTranslations("child.home");
  const characters = useTranslations("common.characters");
  const catalog = useLocalizedActivities();
  const router = useRouter();
  const { child, refresh } = useApp();
  const profile = useExplorerProfile();
  const [picked, setPicked] = useState<Activity | null>(null);
  useEffect(() => {
    if (child && !profile.showBored) router.replace("/child");
  }, [child, profile.showBored, router]);
  if (!child || !profile.showBored) return <ChildLoading />;

  if (picked) {
    return (
      <div className="mx-auto max-w-md">
        <MissionInvite
          title={picked.childTitle || picked.title}
          categoryId={picked.categoryId}
          character={CATEGORY_META[picked.categoryId].character}
          actionLabel={home("yes")}
          onClick={() => {
            if (missionService.isOpen(child.id)) {
              router.push(missionService.resumePath(child.id) ?? "/child");
              return;
            }
            missionService.start(child.id, picked.id);
            refresh();
            markChildTransition();
            router.push(`/child/mission/${picked.id}`);
          }}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="flex items-end gap-3">
        <Character id="noor" state="wave" size={140} />
        <SpeechBubble speaker={characters("noor.name")}>{t("title")}</SpeechBubble>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {CHOICES.map((choice) => (
          <button
            key={choice.vibe}
            type="button"
            className={`flex min-h-36 flex-col items-center justify-center gap-3 rounded-[2rem] px-3 py-5 shadow-lg ${choice.tone}`}
            onClick={() => {
              const rec = recommendBored(
                child,
                catalog,
                reflectionService.listForChild(child.id),
                choice.vibe,
              );
              setPicked(rec.activity);
            }}
          >
            <CategoryIcon id={choice.icon as CategoryId} size={88} />
            <span className="text-[length:var(--child-min)] font-extrabold leading-none">
              {t(choice.label)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
