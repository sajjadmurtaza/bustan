"use client";

import { useLocale } from "next-intl";
import { useCallback, useEffect } from "react";
import { useApp } from "@/components/app-provider";
import { parseLocale } from "@/i18n/config";
import { resolveSpeechLocale } from "@/domains/speech/locale-voices";
import { allowNarration } from "@/domains/speech/allow-narration";
import { speechService } from "@/domains/speech/speech-service";
import type { VoiceRole } from "@/domains/speech/types";

type SpeakOptions = { voiceRole?: VoiceRole; replay?: boolean };

export function useNarration() {
  const routeLocale = parseLocale(useLocale());
  const { settings } = useApp();
  const enabled = settings.accessibility.voice;
  const locale = resolveSpeechLocale({
    preferredLocale: settings.preferredLocale,
    routeLocale,
    deviceLocale: typeof navigator === "undefined" ? null : navigator.language,
  });

  const speak = useCallback(
    (text: string, roleOrOptions: VoiceRole | SpeakOptions = "guide") => {
      const options =
        typeof roleOrOptions === "string" ? { voiceRole: roleOrOptions } : roleOrOptions;
      if (!allowNarration(enabled, options.replay) || !text) return;
      void speechService.speak({
        text,
        locale,
        voiceRole: options.voiceRole ?? "guide",
        rate: settings.speechRate === "slower" ? 0.78 : 0.88,
      });
    },
    [enabled, locale, settings.speechRate],
  );

  const stop = useCallback(() => {
    speechService.stop();
  }, []);

  useEffect(() => () => speechService.stop(), []);

  return { speak, stop, enabled, locale };
}
