"use client";

import { useMemo, useState } from "react";
import type { DigitalDemo } from "@/lib/types";
import { PlantGarden } from "@/components/demos/plant-garden";

export function DigitalDemoPlay({
  demo,
  onReady,
}: {
  demo: DigitalDemo;
  onReady: () => void;
}) {
  if (demo.kind === "plant-bean") {
    return (
      <PlantGarden question="What do you think this tiny seed needs?" onDone={onReady} />
    );
  }

  return (
    <div className="rounded-[2rem] bg-[#fffaf0] p-5 shadow-[0_12px_40px_rgba(27,43,75,0.08)]">
      <p className="font-[family-name:var(--font-display)] text-xl font-bold">
        {demo.prompt}
      </p>
      <div className="mt-4">
        {demo.kind === "sort-sizes" && <SortSizes onDone={onReady} />}
        {demo.kind === "stack-bridge" && <StackBridge onDone={onReady} />}
        {demo.kind === "match-pairs" && <MatchPairs onDone={onReady} />}
        {demo.kind === "stretch-path" && <StretchPath onDone={onReady} />}
        {demo.kind === "steps-only" && (
          <button
            type="button"
            className="min-h-14 w-full rounded-2xl bg-emerald text-lg font-bold text-white"
            onClick={onReady}
          >
            I have an idea
          </button>
        )}
      </div>
    </div>
  );
}

function SortSizes({ onDone }: { onDone: () => void }) {
  const start = useMemo(() => [3, 1, 2], []);
  const [items, setItems] = useState(start);
  function move(index: number, dir: -1 | 1) {
    const next = [...items];
    const swap = index + dir;
    const current = next[index];
    const neighbor = next[swap];
    if (current === undefined || neighbor === undefined) return;
    next[index] = neighbor;
    next[swap] = current;
    setItems(next);
    if (next.join() === "1,2,3") onDone();
  }
  return (
    <div>
      <p className="mb-3 text-navy/80">
        Which one looks biggest? Can you put them in order?
      </p>
      <div className="flex items-end justify-center gap-3">
        {items.map((size, index) => (
          <div key={`${size}-${index}`} className="flex flex-col items-center gap-2">
            <button
              type="button"
              aria-label={`Move size ${size} left`}
              className="min-h-12 min-w-12 rounded-full bg-cream"
              onClick={() => move(index, -1)}
            >
              ←
            </button>
            <div
              className="rounded-[1.2rem] bg-[#e07a3d]"
              style={{ width: 36 + size * 18, height: 36 + size * 18 }}
            />
            <button
              type="button"
              aria-label={`Move size ${size} right`}
              className="min-h-12 min-w-12 rounded-full bg-cream"
              onClick={() => move(index, 1)}
            >
              →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function StackBridge({ onDone }: { onDone: () => void }) {
  const [planks, setPlanks] = useState(0);
  const [coins, setCoins] = useState(0);
  return (
    <div className="text-center">
      <p className="mb-3">Which shape looks stronger?</p>
      <div className="mx-auto flex h-28 w-64 items-end justify-center gap-1 rounded-2xl bg-[#efe4c8] p-3">
        {Array.from({ length: planks }).map((_, i) => (
          <div key={i} className="h-4 w-16 rounded bg-[#5b331d]" />
        ))}
      </div>
      <p className="mt-2">{coins} coins. What changed?</p>
      <div className="mt-3 flex justify-center gap-3">
        <button
          type="button"
          className="min-h-14 rounded-2xl bg-navy px-4 font-bold text-cream"
          onClick={() => setPlanks((n) => Math.min(4, n + 1))}
        >
          Add a piece
        </button>
        <button
          type="button"
          className="min-h-14 rounded-2xl bg-sun px-4 font-bold"
          onClick={() => {
            if (planks < 2) return;
            const next = coins + 1;
            setCoins(next);
            if (next >= 3) onDone();
          }}
        >
          Test it
        </button>
      </div>
    </div>
  );
}

function MatchPairs({ onDone }: { onDone: () => void }) {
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
      <p className="mb-3">Can you find another that belongs together?</p>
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
                ? "leaf"
                : "moon"
              : "?"}
          </button>
        ))}
      </div>
    </div>
  );
}

function StretchPath({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const stones = ["Stand", "Reach", "Step", "Balance", "Rest"];
  return (
    <div>
      <p className="mb-3">What does your body notice on this stone?</p>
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
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
