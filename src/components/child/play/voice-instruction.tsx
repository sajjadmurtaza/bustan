"use client";

import { useEffect } from "react";
import { useNarration } from "@/i18n/use-narration";

/** Speaks once when text changes, if the parent left Spoken prompts on. */
export function VoiceInstruction({ text }: { text: string }) {
  const { speak, enabled } = useNarration();

  useEffect(() => {
    if (!enabled || !text) return;
    speak(text);
  }, [text, enabled, speak]);

  return null;
}
