"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import { missionService } from "@/domains/mission/mission-service";
import { useLocalizedActivity } from "@/i18n/use-localized-activities";
import { useRouter } from "@/i18n/navigation";
import type { Activity } from "@/lib/types";

export function StartOrReplace({
  childId,
  next,
  label,
  onStarted,
}: {
  childId: string;
  next: Activity;
  label: string;
  onStarted?: () => void;
}) {
  const t = useTranslations("parent.mission");
  const router = useRouter();
  const { refresh } = useApp();
  const currentId = missionService.get(childId).lastActiveMissionId;
  const current = useLocalizedActivity(currentId ?? "");
  const [confirm, setConfirm] = useState(false);
  const open = missionService.isOpen(childId);
  const same = currentId === next.id;

  function go(activityId: string) {
    refresh();
    onStarted?.();
    router.push(`/child/mission/${activityId}`);
  }

  if (open && !same && confirm && current) {
    return (
      <div className="mt-6 space-y-3">
        <p className="font-extrabold">{t("switchAsk")}</p>
        <p className="text-navy/80">
          {t("switchWarn", { current: current.title, next: next.title })}
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="min-h-12 rounded-full bg-emerald px-5 py-2 font-bold text-white"
            onClick={() => {
              setConfirm(false);
              go(current.id);
            }}
          >
            {t("switchKeep", { current: current.title })}
          </button>
          <button
            type="button"
            className="min-h-12 rounded-full bg-white px-5 py-2 font-semibold"
            onClick={() => {
              missionService.start(childId, next.id, { replace: true });
              go(next.id);
            }}
          >
            {t("switchStart")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-emerald px-6 py-2 font-bold text-white"
      onClick={() => {
        if (open && !same) {
          setConfirm(true);
          return;
        }
        missionService.start(childId, next.id);
        go(next.id);
      }}
    >
      {open && !same ? t("chooseElse") : label}
    </button>
  );
}
