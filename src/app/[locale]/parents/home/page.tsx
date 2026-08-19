"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useApp } from "@/components/app-provider";
import { missionService } from "@/domains/mission/mission-service";
import { useRouter } from "@/i18n/navigation";
import { ActiveMissionPanel } from "@/components/parent/active-mission-panel";
import { FamilyTimeline } from "@/components/parent/family-timeline";
import { useLocalizedActivity } from "@/i18n/use-localized-activities";
import { surface } from "@/shared/design/tokens";

export default function ParentHomePage() {
  const t = useTranslations("parent.home");
  const router = useRouter();
  const { ready, parent, child } = useApp();
  const activeId = child ? missionService.get(child.id).lastActiveMissionId : null;
  const activeActivity = useLocalizedActivity(activeId ?? "");
  const activeOpen = child ? missionService.isOpen(child.id) : false;
  const activeStatus = child ? missionService.get(child.id).missionStatus : null;

  useEffect(() => {
    if (!ready) return;
    if (!parent) router.replace("/parents");
    else if (!child) router.replace("/onboarding");
  }, [ready, parent, child, router]);

  if (!child) {
    return (
      <>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald">
          {t("eyebrow")}
        </p>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-4xl font-extrabold">
          {t("eyebrow")}
        </h1>
        <p className="mt-2 max-w-xl text-navy/70">{t("calm")}</p>
        <div className={`mt-8 h-40 ${surface.card}`} aria-hidden />
      </>
    );
  }

  return (
    <FamilyTimeline>
      {activeOpen && activeActivity && (
        <div className="mt-6">
          <ActiveMissionPanel
            childName={child.nickname}
            activity={activeActivity}
            status={activeStatus}
            compact
          />
        </div>
      )}
    </FamilyTimeline>
  );
}
