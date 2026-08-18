"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Character } from "@/components/characters/character";
import { SpeechBubble } from "@/components/child/speech-bubble";
import {
  ChildActionStack,
  ChildPrimaryAction,
} from "@/components/child/play/child-primary-action";

export function GrowthReveal({ onContinue }: { onContinue: () => void }) {
  const t = useTranslations("child.grow");
  const characters = useTranslations("common.characters");
  const reduce = useReducedMotion();

  return (
    <div className="fixed inset-0 z-[45] flex flex-col items-center justify-center bg-[#eaf6ee] px-6">
      {!reduce && (
        <motion.div
          className="absolute top-16"
          initial={{ x: -80, y: 20 }}
          animate={{ x: 40, y: -10 }}
          transition={{ duration: 0.9 }}
        >
          <Character id="misk" size={80} motion="attention" />
        </motion.div>
      )}
      <motion.button
        type="button"
        aria-label={t("tapPlant")}
        onClick={onContinue}
        className="relative mt-8"
        initial={reduce ? false : { scale: 0.7, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
      >
        <svg viewBox="0 0 180 160" className="h-44 w-48">
          <ellipse cx="90" cy="140" rx="70" ry="14" fill="#2f7a46" />
          <rect x="86" y="70" width="8" height="70" fill="#2f8a4c" />
          <ellipse cx="90" cy="68" rx="28" ry="16" fill="#3fa05c" />
          <circle cx="70" cy="78" r="10" fill="#e07a3d" />
          <circle cx="108" cy="74" r="8" fill="#f4c95d" />
        </svg>
      </motion.button>
      <div className="mt-4 flex items-end gap-3">
        <Character id="noor" state="celebrate" size={100} />
        <SpeechBubble speaker={characters("noor.name")}>{t("look")}</SpeechBubble>
      </div>
      <ChildActionStack>
        <ChildPrimaryAction onClick={onContinue} tone="sun">
          {t("seeWorld")}
        </ChildPrimaryAction>
      </ChildActionStack>
    </div>
  );
}
