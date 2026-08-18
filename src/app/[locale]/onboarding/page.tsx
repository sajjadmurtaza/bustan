"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { familyService } from "@/domains/family/family-service";
import { settingsService } from "@/domains/settings/settings-service";
import { useApp } from "@/components/app-provider";
import type { CategoryId, Location } from "@/lib/types";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";
import { useRouter } from "@/i18n/navigation";

export default function OnboardingPage() {
  const t = useTranslations("parent.onboarding");
  const categories = useTranslations("common.categories");
  const loc = useTranslations("common.location");
  const minutesLabel = useTranslations("common");
  const router = useRouter();
  const { ready, parent, refresh } = useApp();
  const [nickname, setNickname] = useState("");
  const [age, setAge] = useState(6);
  const [minutes, setMinutes] = useState(20);
  const [location, setLocation] = useState<Location>("either");
  const [interests, setInterests] = useState<CategoryId[]>(["nature"]);
  const [parentAvailable, setParentAvailable] = useState(true);
  const [pin, setPin] = useState("");
  const [hijab, setHijab] = useState(false);

  useEffect(() => {
    if (ready && !parent) router.replace("/parents");
  }, [ready, parent, router]);

  function toggle(id: CategoryId) {
    setInterests((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {t("title")}
      </h1>
      <p className="mt-2 text-navy/70">{t("subtitle")}</p>
      <form
        className="mt-8 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          familyService.addChild({
            nickname,
            age,
            avatar: { skin: "warm", hair: "dark", hijab },
            interests,
            goals: interests,
            locationPreference: location,
            typicalMinutes: minutes,
            availableMaterials: [],
            parentAvailable,
          });
          if (/^\d{4}$/.test(pin)) settingsService.setPin(pin);
          refresh();
          router.push("/child");
        }}
      >
        <label className="block">
          <span className="font-semibold">{t("nickname")}</span>
          <input
            required
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          />
        </label>
        <label className="block">
          <span className="font-semibold">{t("age")}</span>
          <input
            type="number"
            min={3}
            max={8}
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="mt-1 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          />
        </label>
        <fieldset>
          <legend className="font-semibold">{t("interests")}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {CATEGORY_IDS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => toggle(id)}
                className={`min-h-11 rounded-full px-4 ${
                  interests.includes(id) ? "bg-emerald text-white" : "bg-white"
                }`}
              >
                {categories(`${id}.short`)}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="font-semibold">{t("typicalTime")}</span>
          <select
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="mt-1 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          >
            {[10, 15, 20, 25, 30].map((n) => (
              <option key={n} value={n}>
                {minutesLabel("minutes", { count: n })}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="font-semibold">{t("place")}</span>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value as Location)}
            className="mt-1 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          >
            <option value="either">{loc("either")}</option>
            <option value="indoor">{loc("mostlyIndoor")}</option>
            <option value="outdoor">{loc("mostlyOutdoor")}</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={parentAvailable}
            onChange={(e) => setParentAvailable(e.target.checked)}
          />
          {t("adultJoin")}
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={hijab}
            onChange={(e) => setHijab(e.target.checked)}
          />
          {t("hijab")}
        </label>
        <label className="block">
          <span className="font-semibold">{t("pin")}</span>
          <input
            inputMode="numeric"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          />
        </label>
        <button
          type="submit"
          className="min-h-12 w-full rounded-2xl bg-emerald font-bold text-white"
        >
          {t("createWorld")}
        </button>
      </form>
    </div>
  );
}
