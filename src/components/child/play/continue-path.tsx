"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ChildActionStack,
  ChildPrimaryAction,
} from "@/components/child/play/child-primary-action";

export function ContinuePath({
  label,
  onClick,
}: {
  label?: string;
  onClick: () => void;
}) {
  const t = useTranslations("child.play");
  const reduce = useReducedMotion();
  return (
    <ChildActionStack>
      <motion.svg
        viewBox="0 0 220 90"
        className="mx-auto h-20 w-full max-w-xs"
        animate={reduce ? undefined : { x: [0, 6, 0] }}
        transition={{ type: "tween", duration: 1.4, repeat: 2 }}
        aria-hidden
      >
        <path
          d="M16 70 C60 70 70 28 120 28 C160 28 170 70 204 70"
          fill="none"
          stroke="#c9844a"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <rect x="188" y="18" width="22" height="52" rx="6" fill="#e07a3d" />
        <circle cx="204" cy="44" r="4" fill="#f4c95d" />
      </motion.svg>
      <ChildPrimaryAction tone="clay" onClick={onClick}>
        {label ?? t("comeAlong")}
      </ChildPrimaryAction>
    </ChildActionStack>
  );
}
