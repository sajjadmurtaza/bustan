"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Character } from "@/components/characters/character";
import { Celebration } from "@/components/child/celebration/celebration";
import { SpeechBubble } from "@/components/child/speech-bubble";
import {
  ChildActionStack,
  ChildPrimaryAction,
} from "@/components/child/play/child-primary-action";
import { isKindnessActivity } from "@/domains/celebration/config";
import type { CelebrationRequest } from "@/domains/celebration/types";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";

export function GrowthReveal({
  onContinue,
  activityId,
  category,
  completionId,
  drawingUrl,
}: {
  onContinue: () => void;
  activityId: string;
  category: CelebrationRequest["category"];
  completionId: string;
  drawingUrl?: string | null;
}) {
  const t = useTranslations("child.grow");
  const characters = useTranslations("common.characters");
  const reduce = useSafeReducedMotion();
  const line = t("look");

  return (
    <div className="fixed inset-0 z-[45] flex flex-col bg-[#eaf6ee]">
      <Celebration
        intensity="real-world"
        achievement={completionId}
        category={category}
        activityId={activityId}
        message={line}
        speakOnStart
      />
      {!reduce && (
        <motion.div
          className="pointer-events-none absolute top-16"
          initial={{ x: -80, y: 20 }}
          animate={{ x: 40, y: -10 }}
          transition={{ duration: 0.9 }}
        >
          <Character id="misk" size={80} motion="attention" />
        </motion.div>
      )}
      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-y-auto px-4 py-6">
        <motion.button
          type="button"
          aria-label={t("tapPlant")}
          onClick={onContinue}
          className="relative shrink-0"
          initial={reduce ? false : { scale: 0.7, y: 24 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
        >
          <WorldSouvenir activityId={activityId} drawingUrl={drawingUrl} />
        </motion.button>
        <div className="relative flex w-full max-w-md min-w-0 items-end gap-3">
          <Character
            id={activityId === "nature-grow-bean" ? "lina" : "noor"}
            state="celebrate"
            size={88}
          />
          {!reduce && activityId === "nature-grow-bean" && (
            <Character id="noor" state="celebrate" size={72} showName={false} />
          )}
          <SpeechBubble speaker={characters("noor.name")}>{line}</SpeechBubble>
        </div>
      </div>
      <div className="relative shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2">
        <ChildActionStack>
          <ChildPrimaryAction arrivalGuard onClick={onContinue} tone="sun">
            {t("seeWorld")}
          </ChildPrimaryAction>
        </ChildActionStack>
      </div>
    </div>
  );
}

function WorldSouvenir({
  activityId,
  drawingUrl,
}: {
  activityId: string;
  drawingUrl?: string | null;
}) {
  if (isKindnessActivity(activityId)) {
    return (
      <svg viewBox="0 0 180 160" className="h-36 w-40 sm:h-44 sm:w-48" aria-hidden>
        <ellipse cx="90" cy="140" rx="70" ry="14" fill="#2f7a46" />
        <circle cx="50" cy="88" r="14" fill="#c45c7a" />
        <circle cx="90" cy="70" r="16" fill="#e07a3d" />
        <circle cx="128" cy="90" r="12" fill="#6ec4e0" />
        <circle cx="90" cy="88" r="7" fill="#f4c95d" />
      </svg>
    );
  }
  if (activityId === "build-cardboard-bridge") {
    return (
      <svg viewBox="0 0 180 160" className="h-36 w-40 sm:h-44 sm:w-48" aria-hidden>
        <ellipse cx="90" cy="140" rx="70" ry="14" fill="#6ec4e0" />
        <path
          d="M20 110 C60 70 120 70 160 110"
          fill="none"
          stroke="#c9844a"
          strokeWidth="10"
        />
        <rect x="16" y="104" width="18" height="28" rx="4" fill="#8f5a32" />
        <rect x="146" y="104" width="18" height="28" rx="4" fill="#2f7a46" />
      </svg>
    );
  }
  if (drawingUrl) {
    return (
      <div className="h-36 w-40 rounded-[1.6rem] border-8 border-[#c9844a] bg-[#fff9ed] shadow-lg sm:h-44 sm:w-48">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${drawingUrl})` }}
        />
      </div>
    );
  }
  return (
    <svg viewBox="0 0 180 160" className="h-36 w-40 sm:h-44 sm:w-48" aria-hidden>
      <ellipse cx="90" cy="140" rx="70" ry="14" fill="#2f7a46" />
      <rect x="86" y="70" width="8" height="70" fill="#2f8a4c" />
      <ellipse cx="90" cy="68" rx="28" ry="16" fill="#3fa05c" />
      <circle cx="70" cy="78" r="10" fill="#e07a3d" />
      <circle cx="108" cy="74" r="8" fill="#f4c95d" />
    </svg>
  );
}
