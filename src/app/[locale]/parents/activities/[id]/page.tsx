"use client";

import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useApp } from "@/components/app-provider";
import { missionService } from "@/domains/mission/mission-service";
import { MaterialIcon } from "@/components/child/icons/material-icon";
import { CategoryScene } from "@/components/parent/list-picture";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { Link, useRouter } from "@/i18n/navigation";
import { useLocalizedActivity } from "@/i18n/use-localized-activities";

export default function ActivityDetailPage() {
  const params = useParams<{ id: string }>();
  const t = useTranslations("parent.activity");
  const now = useTranslations("parent.now");
  const library = useTranslations("parent.library");
  const onboarding = useTranslations("parent.onboarding");
  const home = useTranslations("parent.home");
  const nav = useTranslations("parent.nav");
  const categories = useTranslations("common.categories");
  const involvement = useTranslations("common.involvement");
  const loc = useTranslations("common.location");
  const common = useTranslations("common");
  const errors = useTranslations("common.errors");
  const router = useRouter();
  const { child, refresh } = useApp();
  const activity = useLocalizedActivity(params.id);
  if (!activity) {
    return (
      <MissingEntity
        title={errors("notFoundTitle")}
        detail={errors("missingMission")}
        homeHref="/parents/activities"
        homeLabel={library("title")}
        secondaryHref="/parents/home"
        secondaryLabel={nav("home")}
      />
    );
  }
  const islam = activity.islamicConnection;

  return (
    <>
      <div className="flex items-start gap-3">
        <CategoryScene id={activity.categoryId} size={56} className="h-14 w-14" />
        <div className="min-w-0">
          <p className="text-emerald">{categories(`${activity.categoryId}.label`)}</p>
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-4xl font-extrabold">
            {activity.title}
          </h1>
        </div>
      </div>
      <p className="mt-3 max-w-2xl text-lg text-navy/75">{activity.description}</p>
      <p className="mt-3 font-semibold text-emerald">
        {involvement(activity.involvement)}
      </p>
      <p className="mt-2 text-sm text-navy/70">
        {home("tryFirst", { name: child?.nickname ?? "" })}
      </p>
      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        <Info label={onboarding("age")} value={`${activity.ageMin}–${activity.ageMax}`} />
        <Info
          label={now("time")}
          value={common("minutes", { count: activity.durationMinutes })}
        />
        <Info label={library("place")} value={loc(activity.location)} />
        <Info label="Preparation" value={activity.preparation} />
        <Info
          label={t("safety")}
          value={`${activity.safetyLevel} · ${activity.supervisionRequired}`}
        />
      </dl>
      <h2 className="mt-8 text-xl font-bold">{t("materials")}</h2>
      {activity.materials.length === 0 ? (
        <p className="mt-2">{now("none")}</p>
      ) : (
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {activity.materials.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-[1.2rem] bg-white p-3"
            >
              <MaterialIcon name={item} />
              <span className="font-semibold">{item}</span>
            </li>
          ))}
        </ul>
      )}
      {[
        ...activity.materialsWarnings,
        ...activity.allergyConsiderations,
        ...activity.outdoorSafetyNotes,
        ...activity.toolRestrictions,
      ].length > 0 && (
        <p className="mt-4 rounded-2xl bg-[#f4c95d]/50 p-4">
          {[
            ...activity.materialsWarnings,
            ...activity.allergyConsiderations,
            ...activity.outdoorSafetyNotes,
            ...activity.toolRestrictions,
          ].join(" ")}
        </p>
      )}
      <h2 className="mt-8 text-xl font-bold">{t("safety")}</h2>
      <p>{activity.safety}</p>
      <h2 className="mt-6 text-xl font-bold">{t("parentSupport")}</h2>
      <p>{activity.parentSupport}</p>
      <h2 className="mt-6 text-xl font-bold">{t("steps")}</h2>
      <ol className="mt-3 space-y-2">
        {activity.instructions.map((step, index) => (
          <li key={step} className="flex items-start gap-3 rounded-[1.2rem] bg-white p-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff9ed] font-extrabold text-emerald">
              {index + 1}
            </span>
            <span className="min-w-0 pt-1">{step}</span>
          </li>
        ))}
      </ol>
      {islam && (
        <section className="mt-8 rounded-3xl bg-white p-5">
          <h2 className="text-xl font-bold">{t("sources")}</h2>
          {islam.contentReviewStatus !== "approved" && (
            <p className="mt-2 text-sm text-navy/60">{t("draftHidden")}</p>
          )}
          <p className="mt-2">{islam.explanation}</p>
          {islam.quran && (
            <blockquote className="mt-4">
              <p className="arabic text-xl">{islam.quran.arabic}</p>
              <p className="mt-2">{islam.quran.translation}</p>
              <p className="mt-1 text-sm">
                {islam.quran.surah}:{islam.quran.ayah} · {islam.quran.translationSource}
              </p>
            </blockquote>
          )}
          {islam.hadith && (
            <p className="mt-3">
              {islam.hadith.text} ({islam.hadith.collection} {islam.hadith.reference})
              {islam.hadith.authenticationInformation
                ? ` (${islam.hadith.authenticationInformation})`
                : ""}
            </p>
          )}
        </section>
      )}
      <div className="mt-8 flex gap-3">
        <Link
          href="/parents/activities"
          className="min-h-12 rounded-full bg-white px-5 py-3 font-semibold"
        >
          {common("back")}
        </Link>
        {child && (
          <button
            type="button"
            className="min-h-12 rounded-full bg-emerald px-5 py-3 font-bold text-white"
            onClick={() => {
              missionService.start(child.id, activity.id);
              refresh();
              router.push(`/child/mission/${activity.id}`);
            }}
          >
            {t("startChild")}
          </button>
        )}
      </div>
    </>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-[1.6rem] bg-white p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]">
      <dt className="text-sm text-navy/60">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}
