"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import type { DigitalDemo } from "@/lib/types";
import { PlantGarden } from "@/components/demos/plant-garden";
import { SortSizesPlay } from "@/components/demos/sort-sizes";
import { StackBridgePlay } from "@/components/demos/stack-bridge";

export function DigitalDemoPlay({
  demo,
  onReady,
}: {
  demo: DigitalDemo;
  onReady: () => void;
}) {
  const t = useTranslations("child.demo");
  if (demo.kind === "plant-bean") {
    return <PlantGarden onDone={onReady} />;
  }
  if (demo.kind === "sort-sizes") {
    return <SortSizesPlay onDone={onReady} />;
  }
  if (demo.kind === "stack-bridge") {
    return <StackBridgePlay onDone={onReady} />;
  }

  return (
    <div className="rounded-[2rem] bg-[#fffaf0] p-5 shadow-[0_12px_40px_rgba(27,43,75,0.08)]">
      <p className="font-[family-name:var(--font-display)] text-xl font-bold">
        {demo.kind === "match-pairs"
          ? t("findPair")
          : demo.kind === "stretch-path"
            ? t("notice")
            : demo.prompt}
      </p>
      <div className="mt-4">
        {demo.kind === "match-pairs" && <MatchPairs onDone={onReady} />}
        {demo.kind === "stretch-path" && <StretchPath onDone={onReady} />}
        {demo.kind === "steps-only" && <StepsReady onDone={onReady} />}
      </div>
    </div>
  );
}

function MatchPairs({ onDone }: { onDone: () => void }) {
  const t = useTranslations("child.demo");
  const cards = useMemo(() => ["leaf", "moon", "leaf", "moon"], []);
  const [open, setOpen] = useState<number[]>([]);
  const [done, setDone] = useState<number[]>([]);
  function tap(index: number) {
    if (done.includes(index) || open.includes(index)) return;
    const next = [...open, index];
    const first = next[0];
    const second = next[1];
    if (next.length === 2 && first !== undefined && second !== undefined) {
      if (cards[first] === cards[second]) {
        const matched = [...done, ...next];
        setDone(matched);
        setOpen([]);
        if (matched.length === cards.length) onDone();
      } else {
        setOpen(next);
        setTimeout(() => setOpen([]), 500);
      }
    } else {
      setOpen(next);
    }
  }
  return (
    <div>
      <div className="grid grid-cols-4 gap-3">
        {cards.map((card, index) => (
          <button
            key={index}
            type="button"
            onClick={() => tap(index)}
            className="min-h-16 rounded-2xl bg-emerald text-white"
          >
            {open.includes(index) || done.includes(index)
              ? card === "leaf"
                ? t("leaf")
                : t("moon")
              : "?"}
          </button>
        ))}
      </div>
    </div>
  );
}

function StretchPath({ onDone }: { onDone: () => void }) {
  const t = useTranslations("child.demo");
  const [step, setStep] = useState(0);
  const stones = ["stand", "reach", "step", "balance", "rest"] as const;
  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        {stones.map((label, index) => (
          <button
            key={label}
            type="button"
            disabled={index !== step}
            onClick={() => {
              const next = index + 1;
              setStep(next);
              if (next >= stones.length) onDone();
            }}
            className={`min-h-16 min-w-20 rounded-full px-4 font-bold ${
              index === step ? "bg-sky text-navy" : "bg-white text-navy/40"
            }`}
          >
            {t(label)}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepsReady({ onDone }: { onDone: () => void }) {
  const t = useTranslations("child.demo");
  return (
    <button
      type="button"
      className="min-h-16 w-full rounded-2xl bg-emerald text-lg font-bold text-white"
      onClick={onDone}
    >
      {t("iHaveAnIdea")}
    </button>
  );
}
