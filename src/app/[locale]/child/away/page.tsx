"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useApp } from "@/components/app-provider";
import { ChildLoading, ChildShell } from "@/components/child/child-shell";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { missionService } from "@/domains/mission/mission-service";
import { useRouter } from "@/i18n/navigation";

export default function ChildAwayAliasPage() {
  const childCopy = useTranslations("child");
  const common = useTranslations("common");
  const errors = useTranslations("common.errors");
  const router = useRouter();
  const { ready, child } = useApp();

  useEffect(() => {
    if (!ready || !child) return;
    const path = missionService.resumePath(child.id);
    if (path?.endsWith("/away") || path?.includes("/mission/")) {
      const mission = missionService.get(child.id);
      if (mission.lastActiveMissionId) {
        router.replace(`/child/mission/${mission.lastActiveMissionId}/away`);
      }
    }
  }, [ready, child, router]);

  if (!ready) return <ChildLoading />;
  if (!child) {
    return (
      <ChildShell>
        <MissingEntity
          title={errors("childTrailTitle")}
          detail={errors("missingChild")}
          homeHref="/parents/home"
          homeLabel={common("parents")}
          secondaryHref="/"
          secondaryLabel={common("brand")}
        />
      </ChildShell>
    );
  }

  const mission = missionService.get(child.id);
  if (mission.lastActiveMissionId)
    return <ChildLoading message={childCopy("loadingPath")} />;

  return (
    <ChildShell>
      <MissingEntity
        title={errors("notFoundTitle")}
        detail={errors("missingAdventure")}
        homeHref="/child"
        homeLabel={errors("goHome")}
      />
    </ChildShell>
  );
}
