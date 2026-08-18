"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Character } from "@/components/characters/character";
import { SeedPicture, SunPicture } from "@/components/child/illustrations/need-pictures";
import { MissionCelebration } from "@/components/child/play/mission-celebration";
import { SpeakerButton } from "@/components/child/play/speaker-button";
import { SuccessBurst } from "@/components/child/play/success-burst";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import { useNarration } from "@/i18n/use-narration";

export function LookNoticePlay({ onDone }: { onDone: () => void }) {
  const t = useTranslations("child.demo");
  const play = usePlaySound();
  const { speak } = useNarration();
  const [found, setFound] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const prompt = found ? t("youFoundOne") : t("notice");

  useEffect(() => {
    speak(t("notice"));
  }, [speak, t]);

  function find() {
    if (found) return;
    setFound(true);
    play("mission");
    speak(t("youFoundOne"));
    window.setTimeout(() => setCelebrating(true), 700);
  }

  return (
    <div className="relative touch-pan-y overflow-visible rounded-[2rem] bg-[#fff4d6] p-4">
      <VoiceInstruction text={prompt} />
      <div className="flex items-center gap-3">
        <Character
          id="noor"
          state={found ? "celebrate" : "point"}
          size={96}
          showName={false}
        />
        <p className="max-w-xs text-[length:var(--child-question)] font-extrabold leading-none text-navy">
          {prompt}
        </p>
        <SpeakerButton onPress={() => speak(prompt, { replay: true })} />
      </div>
      <div className="mt-6 flex justify-center gap-6">
        <button
          type="button"
          aria-label={t("notice")}
          onClick={find}
          className="relative flex min-h-32 min-w-32 items-center justify-center rounded-[1.6rem] bg-[#fff9ed] shadow-md"
        >
          <SunPicture className="h-24 w-24" />
          <SuccessBurst active={found} achievement="notice" type="sparkles" />
        </button>
        <SeedPicture className="pointer-events-none h-16 w-16 opacity-40" />
      </div>
      {celebrating && (
        <MissionCelebration
          message={t("youFoundOne")}
          category="think"
          achievement="look-notice"
          onDone={onDone}
        />
      )}
    </div>
  );
}
