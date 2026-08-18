"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useApp } from "@/components/app-provider";
import { activityService } from "@/domains/activities/activity-service";
import { missionService } from "@/domains/mission/mission-service";
import { recommendNow } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { useFormatRecommend } from "@/i18n/format-recommend";
import { Link, useRouter } from "@/i18n/navigation";
import { useLocalizedActivities } from "@/i18n/use-localized-activities";

export default function SomethingNowPage() {
  const t = useTranslations("parent.now");
  const library = useTranslations("parent.library");
  const involvement = useTranslations("common.involvement");
  const loc = useTranslations("common.location");
  const common = useTranslations("common");
  const format = useFormatRecommend();
  const catalog = useLocalizedActivities();
  const router = useRouter();
  const { ready, parent, child, refresh } = useApp();
  const [minutes, setMinutes] = useState(15);
  const [location, setLocation] = useState<"indoor" | "outdoor" | "either">("indoor");
  const [energy, setEnergy] = useState<"calm" | "active">("calm");
  const [together, setTogether] = useState(true);
  const [materials, setMaterials] = useState<"none" | "household">("household");

  useEffect(() => {
    if (!ready) return;
    if (!parent) router.replace("/parents");
    else if (!child) router.replace("/onboarding");
  }, [ready, parent, child, router]);

  if (!child) {
    return <p>{common("loading")}</p>;
  }

  const rec = (() => {
    try {
      return recommendNow(
        child,
        catalog.length > 0 ? catalog : activityService.list(),
        reflectionService.listForChild(child.id),
        {
          minutes,
          location,
          energy,
          together,
          materials,
        },
      );
    } catch {
      return null;
    }
  })();

  return (
    <>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {t("title")}
      </h1>
      <p className="mt-2 max-w-xl text-navy/70">{t("subtitle")}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Field label={t("time")}>
          <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
            {[5, 15, 30, 60].map((n) => (
              <option key={n} value={n}>
                {n === 60 ? common("minutesPlus") : common("minutesShort", { count: n })}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t("where")}>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value as typeof location)}
          >
            <option value="indoor">{loc("indoor")}</option>
            <option value="outdoor">{loc("outdoor")}</option>
            <option value="either">{loc("either")}</option>
          </select>
        </Field>
        <Field label={t("energy")}>
          <select
            value={energy}
            onChange={(e) => setEnergy(e.target.value as typeof energy)}
          >
            <option value="calm">{t("calm")}</option>
            <option value="active">{t("active")}</option>
          </select>
        </Field>
        <Field label={t("parent")}>
          <select
            value={together ? "together" : "independent"}
            onChange={(e) => setTogether(e.target.value === "together")}
          >
            <option value="together">{t("together")}</option>
            <option value="independent">{t("independent")}</option>
          </select>
        </Field>
        <Field label={t("materials")}>
          <select
            value={materials}
            onChange={(e) => setMaterials(e.target.value as typeof materials)}
          >
            <option value="none">{t("none")}</option>
            <option value="household">{t("household")}</option>
          </select>
        </Field>
      </div>

      <section className="mt-8 rounded-[2rem] bg-[#fffaf0] p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
          {t("rightNow")}
        </p>
        {rec ? (
          <>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold">
              {rec.activity.title}
            </h2>
            <p className="mt-2 text-navy/75">{rec.activity.description}</p>
            <p className="mt-3 text-sm">
              {involvement(rec.activity.involvement)} ·{" "}
              {common("minutesShort", { count: rec.activity.durationMinutes })}
            </p>
            <ul className="mt-4 space-y-1 text-navy/80">
              {rec.reasonItems.map((item) => (
                <li key={item.id}>· {format.reasonText(item)}</li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-6 min-h-12 rounded-full bg-emerald px-6 font-bold text-white"
              onClick={() => {
                missionService.start(child.id, rec.activity.id);
                refresh();
                router.push(`/child/mission/${rec.activity.id}`);
              }}
            >
              {t("start")}
            </button>
          </>
        ) : (
          <>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold">
              {library("emptyTitle")}
            </h2>
            <p className="mt-2 text-navy/75">{library("emptyBody")}</p>
            <Link
              href="/parents/activities"
              className="mt-6 inline-flex min-h-12 items-center rounded-full bg-emerald px-6 font-bold text-white"
            >
              {library("showAll")}
            </Link>
          </>
        )}
      </section>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <div className="mt-1 [&_select]:min-h-12 [&_select]:w-full [&_select]:rounded-2xl [&_select]:bg-white [&_select]:px-3">
        {children}
      </div>
    </label>
  );
}
