"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { familyService } from "@/domains/family/family-service";
import { settingsService } from "@/domains/settings/settings-service";
import { useApp } from "@/components/app-provider";
import type { CategoryId, Location } from "@/lib/types";
import { CATEGORY_META } from "@/lib/types";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";

export default function OnboardingPage() {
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
        Create a child profile
      </h1>
      <p className="mt-2 text-navy/70">Only what we need to choose a good mission.</p>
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
          <span className="font-semibold">Nickname</span>
          <input
            required
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          />
        </label>
        <label className="block">
          <span className="font-semibold">Age (5–8)</span>
          <input
            type="number"
            min={5}
            max={8}
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="mt-1 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          />
        </label>
        <fieldset>
          <legend className="font-semibold">Interests</legend>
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
                {CATEGORY_META[id].short}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="font-semibold">Typical time</span>
          <select
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="mt-1 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          >
            {[10, 15, 20, 25, 30].map((n) => (
              <option key={n} value={n}>
                {n} minutes
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="font-semibold">Place</span>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value as Location)}
            className="mt-1 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          >
            <option value="either">Indoor or outdoor</option>
            <option value="indoor">Mostly indoor</option>
            <option value="outdoor">Mostly outdoor</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={parentAvailable}
            onChange={(e) => setParentAvailable(e.target.checked)}
          />
          An adult can join hands-on activities
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={hijab}
            onChange={(e) => setHijab(e.target.checked)}
          />
          Avatar wears a hijab
        </label>
        <label className="block">
          <span className="font-semibold">Parent PIN (optional, 4 digits)</span>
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
          Create adventure world
        </button>
      </form>
    </div>
  );
}
