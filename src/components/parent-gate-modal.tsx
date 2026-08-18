"use client";

import { useMemo, useState } from "react";
import { parentGate, type GateChallenge } from "@/domains/settings/parent-gate";

export function ParentGateModal({
  open,
  onClose,
  onSuccess,
  title = "Parent check",
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  title?: string;
}) {
  const challenge = useMemo<GateChallenge | null>(
    () => (open ? parentGate.challenge() : null),
    [open],
  );
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  if (!open || !challenge) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4"
      role="presentation"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setValue("");
          setError("");
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="parent-gate-title"
        className="w-full max-w-md rounded-3xl bg-cream p-6 shadow-xl"
      >
        <h2
          id="parent-gate-title"
          className="font-[family-name:var(--font-display)] text-2xl font-extrabold"
        >
          {title}
        </h2>
        <p className="mt-2 text-navy/80">
          {challenge.type === "pin"
            ? "Enter the 4-digit parent PIN."
            : challenge.question}
        </p>
        <input
          className="mt-4 w-full rounded-2xl border border-navy/15 bg-white px-4 py-3 text-lg"
          inputMode="numeric"
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label={challenge.type === "pin" ? "Parent PIN" : "Answer"}
        />
        {error && <p className="mt-2 text-coral">{error}</p>}
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            className="min-h-12 flex-1 rounded-2xl bg-emerald px-4 font-semibold text-white"
            onClick={() => {
              if (parentGate.verify(value, challenge)) {
                setValue("");
                setError("");
                onSuccess();
              } else {
                setError("Let's try again, gently.");
              }
            }}
          >
            Continue
          </button>
          <button
            type="button"
            className="min-h-12 rounded-2xl px-4 font-semibold"
            onClick={() => {
              setValue("");
              setError("");
              onClose();
            }}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
