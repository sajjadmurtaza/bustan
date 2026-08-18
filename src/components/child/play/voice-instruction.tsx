"use client";

import { useEffect } from "react";
import { useChildChrome } from "@/components/child/child-chrome";
import { useNarration } from "@/i18n/use-narration";

/** Speaks once when text changes, if the parent left Spoken prompts on. */
export function VoiceInstruction({ text }: { text: string }) {
  const { speak, enabled } = useNarration();
  const chrome = useChildChrome();
  const setLine = chrome?.setLine;

  useEffect(() => {
    setLine?.(text);
  }, [text, setLine]);

  useEffect(() => {
    if (!enabled || !text) return;
    speak(text);
  }, [text, enabled, speak]);

  return null;
}
