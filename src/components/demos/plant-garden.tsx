"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Step = "bean" | "soil" | "water" | "sun" | "done";

export function PlantGarden({
  question,
  onDone,
}: {
  question: string;
  onDone: () => void;
}) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<Step>("bean");
  const [dragging, setDragging] = useState<string | null>(null);

  function drop(kind: Step) {
    if (kind === step) {
      const order: Step[] = ["bean", "soil", "water", "sun", "done"];
      const next = order[order.indexOf(step) + 1];
      if (!next) return;
      setStep(next);
      if (next === "done") onDone();
    }
    setDragging(null);
  }

  return (
    <div className="overflow-hidden rounded-[2rem] bg-[#d8efe0] touch-none">
      <div className="relative min-h-[22rem] p-4">
        <p className="max-w-sm text-lg font-semibold text-navy">{question}</p>
        <div
          className="absolute bottom-8 left-1/2 flex h-36 w-32 -translate-x-1/2 items-end justify-center rounded-b-[2.5rem] bg-[#c9844a]"
          onPointerUp={() => {
            if (dragging === "bean" || dragging === "soil" || dragging === "water") {
              drop(dragging as Step);
            }
          }}
        >
          <div className="mb-2 h-24 w-24 rounded-full bg-[#7a4a28]">
            {step !== "bean" && (
              <div className="mx-auto mt-10 h-6 w-6 rounded-full bg-[#5a3318]" />
            )}
            {(step === "soil" ||
              step === "water" ||
              step === "sun" ||
              step === "done") && (
              <div className="mx-auto -mt-2 h-10 w-20 rounded-t-full bg-[#5f3a1d]" />
            )}
            {(step === "sun" || step === "done") && (
              <motion.div
                className="mx-auto -mt-8 h-10 w-3 rounded-full bg-[#2f8a4c]"
                animate={reduce ? undefined : { height: [16, 40] }}
              />
            )}
            {step === "done" && (
              <div className="mx-auto -mt-2 h-6 w-6 rounded-full bg-[#3fa05c]" />
            )}
          </div>
        </div>
        {step === "sun" && (
          <button
            type="button"
            aria-label="Bring the sun"
            className="absolute right-6 top-6 min-h-16 min-w-16 rounded-full bg-[#f4c95d] text-3xl shadow"
            onClick={() => drop("sun")}
          >
            ☀
          </button>
        )}
        <Tool
          label="Bean"
          visible={step === "bean"}
          x="left-6"
          y="bottom-24"
          onGrab={() => setDragging("bean")}
          onActivate={() => drop("bean")}
        >
          <ellipse cx="18" cy="18" rx="14" ry="10" fill="#6b3b1f" />
        </Tool>
        <Tool
          label="Soil"
          visible={step === "soil"}
          x="right-6"
          y="bottom-28"
          onGrab={() => setDragging("soil")}
          onActivate={() => drop("soil")}
        >
          <path d="M6 28 Q18 8 30 28 Z" fill="#5f3a1d" />
        </Tool>
        <Tool
          label="Water"
          visible={step === "water"}
          x="left-8"
          y="top-24"
          onGrab={() => setDragging("water")}
          onActivate={() => drop("water")}
        >
          <path d="M8 12 H28 L24 30 H12 Z" fill="#6ec4e0" />
          <rect x="20" y="6" width="10" height="8" fill="#2f6fed" />
        </Tool>
      </div>
    </div>
  );
}

function Tool({
  label,
  visible,
  x,
  y,
  onGrab,
  onActivate,
  children,
}: {
  label: string;
  visible: boolean;
  x: string;
  y: string;
  onGrab: () => void;
  onActivate: () => void;
  children: React.ReactNode;
}) {
  if (!visible) return null;
  return (
    <button
      type="button"
      aria-label={`Add the ${label.toLowerCase()}`}
      onPointerDown={onGrab}
      onClick={onActivate}
      className={`absolute ${x} ${y} min-h-16 min-w-16 rounded-2xl bg-[#fffaf0] p-2 shadow`}
    >
      <svg viewBox="0 0 36 36" className="h-10 w-10">
        {children}
      </svg>
    </button>
  );
}
