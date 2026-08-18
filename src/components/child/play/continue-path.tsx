"use client";

import { useTranslations } from "next-intl";
import { Character } from "@/components/characters/character";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import {
  ChildActionStack,
  ChildPrimaryAction,
} from "@/components/child/play/child-primary-action";
import type { CharacterId } from "@/lib/types";

export function ContinuePath({
  label,
  message,
  character = "noor",
  onClick,
}: {
  label?: string;
  message?: string;
  character?: CharacterId;
  onClick: () => void;
}) {
  const t = useTranslations("child.play");
  const characters = useTranslations("common.characters");
  const line = message ?? t("youDidIt");

  return (
    <ChildActionStack pin>
      <div className="flex w-full items-end justify-center gap-3">
        <Character id={character} state="celebrate" size={104} showName={false} />
        <SpeechBubble speaker={characters(`${character}.name`)}>
          {line}
        </SpeechBubble>
      </div>
      <VoiceInstruction text={line} />
      <ChildPrimaryAction tone="clay" onClick={onClick}>
        {label ?? t("comeAlong")}
      </ChildPrimaryAction>
    </ChildActionStack>
  );
}
