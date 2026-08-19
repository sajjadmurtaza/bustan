import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { parentOrientation } from "@/domains/mission/parent-orientation";
import { ChildSees } from "@/components/parent/child-sees";
import { parentAction, surface } from "@/shared/design/tokens";
import type { Activity } from "@/lib/types";
import type { MissionLifecycle } from "@/domains/missions/model/mission-machine";

export function ActiveMissionPanel({
  childName,
  activity,
  status,
  chooseElseHref,
  compact = false,
}: {
  childName: string;
  activity: Activity;
  status: MissionLifecycle | string | null;
  chooseElseHref?: string;
  compact?: boolean;
}) {
  const t = useTranslations("parent.mission");
  const day = useTranslations("parent.day");
  const key = parentOrientation(status);
  const childTitle = activity.childTitle || activity.title;
  return (
    <section className={surface.warm}>
      {compact && (
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
          🌱 {day("inProgress")}
        </p>
      )}
      <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-extrabold">
        {activity.title}
      </h2>
      <ChildSees title={childTitle} />
      <p className="mt-4 text-lg font-extrabold">
        {compact ? `● ${t(`state.${key}`)}` : t(`state.${key}`)}
      </p>
      <p className="mt-2 text-navy/80">{t(`detail.${key}`, { name: childName })}</p>
      {!compact && (
        <p className="mt-3 text-navy/80">
          <span className="font-semibold">{t("next")}:</span> {t(`nextAction.${key}`)}
        </p>
      )}
      <div className={`mt-6 flex flex-wrap gap-3 ${compact ? "justify-end" : ""}`}>
        <Link href="/child" className={parentAction.primary}>
          {t("resume")}
        </Link>
        {!compact && chooseElseHref && (
          <Link href={chooseElseHref} className={parentAction.secondary}>
            {t("chooseElse")}
          </Link>
        )}
      </div>
    </section>
  );
}
