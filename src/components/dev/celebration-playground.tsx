"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Celebration } from "@/components/child/celebration/celebration";
import { resolveCelebration } from "@/domains/celebration/resolve";
import { resetCelebrationSession } from "@/domains/celebration/session";
import type { CelebrationIntensity, CelebrationType } from "@/domains/celebration/types";

const INTENSITIES: CelebrationIntensity[] = ["micro", "mission", "real-world"];
const TYPES: CelebrationType[] = [
  "flowers",
  "petals",
  "leaves",
  "sparkles",
  "sprout",
  "lantern",
];

export function CelebrationPlayground() {
  const t = useTranslations("child.celebration");
  const [intensity, setIntensity] = useState<CelebrationIntensity>("real-world");
  const [type, setType] = useState<CelebrationType>("flowers");
  const [token, setToken] = useState(0);
  const resolved = resolveCelebration({
    intensity,
    type,
    achievement: `preview-${token}`,
    category: type === "lantern" ? "deen" : "grow",
    activityId: type === "lantern" ? "deen-salah-practice" : "nature-grow-bean",
  });

  function replay(nextIntensity: CelebrationIntensity, nextType: CelebrationType) {
    resetCelebrationSession();
    setIntensity(nextIntensity);
    setType(nextType);
    setToken((value) => value + 1);
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
        Celebration preview
      </h1>
      <p className="mt-2 text-navy/70">Development only. Hidden from Child Mode.</p>
      <div className="relative mt-6 min-h-[22rem] overflow-hidden rounded-[2rem] bg-[#eaf6ee]">
        <Celebration
          key={token}
          intensity={intensity}
          type={type}
          achievement={`preview-${token}`}
          category={type === "lantern" ? "deen" : "grow"}
          activityId={type === "lantern" ? "deen-salah-practice" : "nature-grow-bean"}
          message={t(resolved.messageKey)}
          showMessage
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {INTENSITIES.map((item) => (
          <button
            key={item}
            type="button"
            className="min-h-11 rounded-full bg-navy px-4 font-semibold text-cream"
            onClick={() => replay(item, type)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {TYPES.map((item) => (
          <button
            key={item}
            type="button"
            className="min-h-11 rounded-full bg-white px-4 font-semibold"
            onClick={() => replay(intensity, item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
