"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Character } from "@/components/characters/character";
import { MissionCelebration } from "@/components/child/play/mission-celebration";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import { useNarration } from "@/i18n/use-narration";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import {
  isNeededComplete,
  isSequencePick,
  judgeOption,
  lifeChoiceSpec,
  nextSequenceOption,
  visibleOptions,
  type LifeChoiceOption,
  type LifeChoiceTone,
} from "@/domains/life-skills/choice-spec";

export function LifeChoicePlay({
  activityId,
  onDone,
}: {
  activityId: string;
  onDone: () => void;
}) {
  const spec = lifeChoiceSpec(activityId);
  const t = useTranslations("child.lifePlay");
  const play = usePlaySound();
  const { speak } = useNarration();
  const profile = useExplorerProfile();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<LifeChoiceTone | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  const current = spec?.steps[step];
  const prompt = current ? t(`prompts.${current.promptKey}`) : "";
  const nextInOrder =
    spec?.pattern === "sequence" && current
      ? nextSequenceOption(current, selected)
      : null;
  const line =
    feedback === "redirect"
      ? t("getGrownUp")
      : feedback === "look"
        ? t("haveAnotherLook")
        : nextInOrder && selected.length > 0
          ? t("nowThis", { item: t(`options.${nextInOrder.id}`) })
          : prompt;

  useEffect(() => {
    if (line) speak(line);
  }, [line, speak]);

  if (!spec || !current) return null;
  const active = spec;
  const stage = current;

  const options = visibleOptions(stage, profile.band);

  function finish() {
    play("mission");
    speak(t("youFoundIt"));
    window.setTimeout(() => setCelebrating(true), 350);
  }

  function advance() {
    if (step + 1 >= active.steps.length) {
      finish();
      return;
    }
    setStep((value) => value + 1);
    setSelected([]);
    setFeedback(null);
  }

  function pick(option: LifeChoiceOption) {
    if (celebrating) return;

    if (active.pattern === "sequence") {
      if (selected.includes(option.id)) return;
      if (!isSequencePick(option, selected, stage)) {
        setFeedback("look");
        play("micro");
        speak(t("haveAnotherLook"));
        return;
      }
      const next = [...selected, option.id];
      setSelected(next);
      setFeedback(null);
      play("micro");
      if (next.length === stage.options.length) advance();
      return;
    }

    if (active.pattern === "choose-many") {
      if (!option.needed) {
        setFeedback(judgeOption(option));
        play("micro");
        speak(t(judgeOption(option) === "redirect" ? "getGrownUp" : "haveAnotherLook"));
        return;
      }
      const next = selected.includes(option.id) ? selected : [...selected, option.id];
      setSelected(next);
      setFeedback(null);
      play("micro");
      if (isNeededComplete(stage, next)) advance();
      return;
    }

    const tone = judgeOption(option);
    if (tone !== "ok") {
      setFeedback(tone);
      play("micro");
      speak(t(tone === "redirect" ? "getGrownUp" : "haveAnotherLook"));
      return;
    }
    setFeedback(null);
    play("micro");
    advance();
  }

  return (
    <div className="relative touch-pan-y overflow-visible rounded-[2rem] bg-[#fff4d6] p-4">
      <VoiceInstruction text={line} />
      <div className="flex items-center gap-3">
        <Character
          id="noor"
          state={feedback ? "think" : "point"}
          size={96}
          showName={false}
        />
        <p className="max-w-xs text-[length:var(--child-question)] font-extrabold leading-tight text-navy">
          {line}
        </p>
      </div>
      {active.scene === "spill" && (
        <p className="mt-4 text-center text-5xl" aria-hidden>
          🥛
        </p>
      )}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {options.map((option) => {
          const on = selected.includes(option.id);
          const nextUp = nextInOrder?.id === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-label={t(`options.${option.id}`)}
              aria-pressed={on}
              disabled={on}
              onClick={() => pick(option)}
              className={`flex min-h-24 min-w-24 flex-col items-center justify-center rounded-[1.6rem] px-3 py-2 text-lg font-extrabold shadow-md ${
                on
                  ? "bg-emerald text-white"
                  : nextUp
                    ? "bg-[#fff9ed] text-navy ring-4 ring-coral"
                    : "bg-[#fff9ed] text-navy"
              }`}
            >
              <span className="text-4xl" aria-hidden>
                {option.picture}
              </span>
              {profile.showSlotWords && (
                <span className="mt-1 text-sm">{t(`options.${option.id}`)}</span>
              )}
            </button>
          );
        })}
      </div>
      {celebrating && (
        <MissionCelebration
          message={t("youFoundIt")}
          category="deen"
          achievement="life-choice"
          onDone={onDone}
        />
      )}
    </div>
  );
}
