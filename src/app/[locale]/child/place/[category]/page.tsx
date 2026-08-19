"use client";

import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { ChildLoading } from "@/components/child/child-shell";
import { CategoryIcon } from "@/components/child/icons/category-icon";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { missionService } from "@/domains/mission/mission-service";
import { recommendForPlace } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { useRouter } from "@/i18n/navigation";
import { useLocalizedActivities } from "@/i18n/use-localized-activities";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { CATEGORY_META, type CategoryId } from "@/lib/types";

export default function PlacePage() {
  const params = useParams<{ category: CategoryId }>();
  const t = useTranslations("child.place.questions");
  const placeCopy = useTranslations("child.place");
  const characters = useTranslations("common.characters");
  const errors = useTranslations("common.errors");
  const catalog = useLocalizedActivities();
  const profile = useExplorerProfile();
  const router = useRouter();
  const { child, refresh } = useApp();
  const category = params.category;
  const meta = CATEGORY_META[category];
  useEffect(() => {
    if (child && !profile.showExplore) router.replace("/child");
  }, [child, profile.showExplore, router]);
  if (!child || !profile.showExplore) return <ChildLoading />;
  if (!meta) {
    return (
      <MissingEntity
        title={errors("notFoundTitle")}
        detail={errors("missingPlace")}
        homeHref="/child/world"
        homeLabel={errors("backToWorld")}
      />
    );
  }
  const missions = recommendForPlace(
    child,
    catalog,
    reflectionService.listForChild(child.id),
    category,
  );
  const featured = missions[0];
  const extra = missions.slice(1, 1 + profile.placeExtraCount)[0];
  const activeChild = child;

  function start(id: string) {
    if (missionService.isOpen(activeChild.id)) {
      router.push(missionService.resumePath(activeChild.id) ?? "/child");
      return;
    }
    missionService.start(activeChild.id, id);
    refresh();
    router.push(`/child/mission/${id}`);
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="flex items-end gap-3">
        <Character id={meta.character} state="wave" size={140} />
        <SpeechBubble speaker={characters(`${meta.character}.name`)}>
          {t(category)}
        </SpeechBubble>
      </div>
      {featured && (
        <button
          type="button"
          className="mt-6 flex min-h-24 w-full items-center gap-4 rounded-[2rem] bg-[#f4c95d] px-5 py-4 text-start shadow-lg"
          onClick={() => start(featured.id)}
        >
          <CategoryIcon id={category} size={64} />
          <span className="text-2xl font-extrabold">
            {featured.childTitle || featured.title}
          </span>
        </button>
      )}
      {extra && (
        <button
          type="button"
          className="mt-4 min-h-14 w-full rounded-[1.6rem] bg-[#fffaf0] px-4 text-start font-extrabold"
          onClick={() => start(extra.id)}
        >
          {placeCopy("another")}
        </button>
      )}
    </div>
  );
}
