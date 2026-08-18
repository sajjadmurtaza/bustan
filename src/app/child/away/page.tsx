"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/app-provider";
import { ChildLoading, ChildShell } from "@/components/child/child-shell";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { missionService } from "@/domains/mission/mission-service";

export default function ChildAwayAliasPage() {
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
          title="Misk lost the trail."
          detail="We need an active child before an adventure can begin."
          homeHref="/parents/home"
          homeLabel="Parents"
          secondaryHref="/"
          secondaryLabel="Bustan"
        />
      </ChildShell>
    );
  }

  const mission = missionService.get(child.id);
  if (mission.lastActiveMissionId)
    return <ChildLoading message="Finding your adventure…" />;

  return (
    <ChildShell>
      <MissingEntity
        title="No adventure is waiting outside."
        detail="Start a mission first, then you can leave the screen."
        homeHref="/child"
        homeLabel="Go home"
      />
    </ChildShell>
  );
}
