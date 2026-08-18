"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Character } from "@/components/characters/character";
import { CardBack, PairPicture } from "@/components/child/illustrations/pair-pictures";
import { MissionCelebration } from "@/components/child/play/mission-celebration";
import { SuccessBurst } from "@/components/child/play/success-burst";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import { useNarration } from "@/i18n/use-narration";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import {
  DEFAULT_MATCH_PAIRS,
  allMatched,
  dealMatchCards,
  dealShadowCards,
  isMatch,
  type MatchCard,
  type MatchPairDef,
} from "@/domains/child-play/match-pairs";

export function MatchPairsPlay({
  pairs = DEFAULT_MATCH_PAIRS,
  activityId = "think-memory-tray",
  mode = "twins",
  onDone,
}: {
  pairs?: readonly MatchPairDef[];
  activityId?: string;
  mode?: "twins" | "shadows";
  onDone: () => void;
}) {
  const t = useTranslations("child.demo");
  const playCopy = useTranslations("child.play");
  const celebration = useTranslations("child.celebration");
  const reduce = useSafeReducedMotion();
  const play = usePlaySound();
  const { speak } = useNarration();
  const shadows = mode === "shadows";
  const [cards] = useState(() =>
    shadows ? dealShadowCards(pairs) : dealMatchCards(pairs),
  );
  const [open, setOpen] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const [burst, setBurst] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [finished, setFinished] = useState(false);
  const findPrompt = shadows ? t("findShadow") : t("findPair");
  const prompt = celebrating || finished ? t("youFoundThem") : findPrompt;

  useEffect(() => {
    speak(prompt);
  }, [prompt, speak]);

  function cardLabel(card: MatchCard) {
    const picture = t(card.picture);
    return card.face === "shadow" ? t("shadowOf", { picture }) : picture;
  }

  function tap(card: MatchCard) {
    if (
      celebrating ||
      finished ||
      matched.includes(card.key) ||
      open.includes(card.key) ||
      wrong.length
    ) {
      return;
    }
    const next = [...open, card.key];
    setOpen(next);
    speak(cardLabel(card));
    if (next.length < 2) return;
    const first = cards.find((item) => item.key === next[0]);
    const second = cards.find((item) => item.key === next[1]);
    if (!first || !second) return;
    if (isMatch(first, second)) {
      const nextMatched = [...matched, ...next];
      setMatched(nextMatched);
      setOpen([]);
      play("mission");
      speak(t("youFoundAMatch"));
      setBurst(true);
      window.setTimeout(() => setBurst(false), reduce ? 80 : 600);
      if (allMatched(nextMatched, cards.length)) {
        speak(t("youFoundThem"));
        setCelebrating(true);
      }
    } else {
      setWrong(next);
      speak(playCopy("lookAgain"));
      window.setTimeout(
        () => {
          setOpen([]);
          setWrong([]);
        },
        reduce ? 80 : 700,
      );
    }
  }

  if (finished) {
    return (
      <div className="flex min-w-0 items-start gap-3 rounded-[1.6rem] bg-[#d8efe0] p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]">
        <Character id="lina" state="celebrate" size={80} showName={false} />
        <p className="min-w-0 flex-1 text-[length:var(--child-question)] font-extrabold leading-tight text-navy">
          {t("youFoundThem")}
        </p>
      </div>
    );
  }

  return (
    <div className="relative touch-pan-y overflow-visible rounded-[2rem] bg-[#d8efe0] p-4">
      <VoiceInstruction text={prompt} />
      <div className="flex items-center gap-3">
        <Character
          id="lina"
          state={burst ? "celebrate" : wrong.length ? "think" : "encourage"}
          size={96}
          showName={false}
        />
        <p className="max-w-xs text-[length:var(--child-question)] font-extrabold leading-tight text-navy">
          {prompt}
        </p>
      </div>
      <div className="relative mx-auto mt-4 grid max-w-sm grid-cols-2 gap-3">
        {cards.map((card) => {
          const faceUp = open.includes(card.key) || matched.includes(card.key);
          const glow = matched.includes(card.key);
          return (
            <button
              key={card.key}
              type="button"
              aria-label={faceUp ? cardLabel(card) : t("cardBack")}
              aria-pressed={faceUp}
              data-testid={card.face === "shadow" ? "shadow-card" : "object-card"}
              onClick={() => tap(card)}
              className={`relative flex min-h-28 items-center justify-center rounded-[1.6rem] bg-[#fff9ed] shadow-md ${
                glow ? "ring-4 ring-[#72d572]" : ""
              } ${wrong.includes(card.key) ? "ring-2 ring-[#ffa94d]" : ""}`}
            >
              {faceUp ? (
                <PairPicture picture={card.picture} face={card.face} />
              ) : (
                <CardBack />
              )}
            </button>
          );
        })}
        <div className="pointer-events-none absolute inset-0">
          <SuccessBurst active={burst} achievement="match" type="petals" />
        </div>
      </div>
      {celebrating && (
        <MissionCelebration
          message={celebration("youFoundAMatch")}
          category="think"
          activityId={activityId}
          achievement="match-pairs"
          onDone={() => {
            setFinished(true);
            onDone();
          }}
        />
      )}
    </div>
  );
}
