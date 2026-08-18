"use client";

import { useTranslations } from "next-intl";

export function SpeakerButton({
  onPress,
  disabled = false,
}: {
  onPress: () => void;
  disabled?: boolean;
}) {
  const t = useTranslations("child.demo");
  return (
    <button
      type="button"
      aria-label={t("hearAgain")}
      disabled={disabled}
      onClick={onPress}
      className="inline-flex min-h-16 min-w-16 items-center justify-center rounded-full bg-[#fff9ed] text-navy shadow-md disabled:opacity-40"
    >
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden>
        <path d="M10 18 H18 L28 10 V38 L18 30 H10 Z" fill="#263238" />
        <path
          d="M32 18 C36 20 36 28 32 30"
          fill="none"
          stroke="#263238"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M36 14 C42 18 42 30 36 34"
          fill="none"
          stroke="#263238"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
