import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { parentOrientation } from "@/domains/mission/parent-orientation";
import { ChildSees } from "@/components/parent/child-sees";
import { surface } from "@/shared/design/tokens";
import type { Activity } from "@/lib/types";
import type { MissionLifecycle } from "@/domains/missions/model/mission-machine";

export function ActiveMissionPanel({
  childName,
  activity,
  status,
  chooseElseHref,
}: {
  childName: string;
  activity: Activity;
  status: MissionLifecycle | string | null;
  chooseElseHref?: string;
}) {
  const t = useTranslations("parent.mission");
  const key = parentOrientation(status);
  const childTitle = activity.childTitle || activity.title;
  return (
    <section className={surface.warm}>
      <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
        {activity.title}
      </h2>
      <ChildSees title={childTitle} />
      <p className="mt-4 text-lg font-extrabold">{t(`state.${key}`)}</p>
      <p className="mt-2 text-navy/80">{t(`detail.${key}`, { name: childName })}</p>
      <p className="mt-3 text-navy/80">
        <span className="font-semibold">{t("next")}:</span> {t(`nextAction.${key}`)}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/child"
          className="inline-flex min-h-12 items-center rounded-full bg-emerald px-5 py-2 font-bold text-white"
        >
          {t("resume")}
        </Link>
        {chooseElseHref && (
          <Link
            href={chooseElseHref}
            className="inline-flex min-h-12 items-center rounded-full bg-white px-5 py-2 font-semibold"
          >
            {t("chooseElse")}
          </Link>
        )}
      </div>
    </section>
  );
}
