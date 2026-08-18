"use client";

import { useEffect, useRef } from "react";
import { useChildChrome } from "@/components/child/child-chrome";
import { speechService } from "@/domains/speech/speech-service";
import { useNarration } from "@/i18n/use-narration";

/** Speaks once when text changes, if the parent left Spoken prompts on. */
export function VoiceInstruction({ text }: { text: string }) {
  const { speak, enabled } = useNarration();
  const chrome = useChildChrome();
  const setLine = chrome?.setLine;
  const lastSpoken = useRef("");

  useEffect(() => {
    setLine?.(text);
  }, [text, setLine]);

  useEffect(() => {
    if (!text) {
      lastSpoken.current = "";
      return;
    }
    if (text !== lastSpoken.current) speechService.stop();
    if (!enabled || text === lastSpoken.current) return;
    lastSpoken.current = text;
    speak(text);
  }, [text, enabled, speak]);

  return null;
}
