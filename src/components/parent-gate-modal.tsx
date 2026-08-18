"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState, type FormEvent } from "react";
import { parentGate, type GateChallenge } from "@/domains/settings/parent-gate";

export function ParentGateModal({
  open,
  onClose,
  onSuccess,
  title,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  title?: string;
}) {
  const t = useTranslations("child.gate");
  const challenge = useMemo<GateChallenge | null>(
    () => (open ? parentGate.challenge() : null),
    [open],
  );
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    setValue("");
    setError("");
  }

  if (!open || !challenge) return null;

  function submit(event?: FormEvent) {
    event?.preventDefault();
    if (!challenge) return;
    if (parentGate.verify(value, challenge)) {
      setValue("");
      setError("");
      onSuccess();
      return;
    }
    setError(t("retry"));
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 p-4"
      role="presentation"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setValue("");
          setError("");
          onClose();
        }
      }}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="parent-gate-title"
        className="w-full max-w-md rounded-3xl bg-cream p-6 shadow-xl"
        onSubmit={submit}
      >
        <h2
          id="parent-gate-title"
          className="font-[family-name:var(--font-display)] text-2xl font-extrabold"
        >
          {title ?? t("title")}
        </h2>
        <p className="mt-2 text-navy/80">
          {challenge.type === "pin"
            ? t("pinPrompt")
            : t("mathPrompt", { a: challenge.a, b: challenge.b })}
        </p>
        <input
          className="mt-4 w-full rounded-2xl border border-navy/15 bg-white px-4 py-3 text-lg"
          inputMode="numeric"
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label={challenge.type === "pin" ? t("pinLabel") : t("answerLabel")}
        />
        {error && <p className="mt-2 text-coral">{error}</p>}
        <div className="mt-6 flex gap-3">
          <button
            type="submit"
            className="min-h-12 flex-1 rounded-2xl bg-emerald px-4 font-semibold text-white"
          >
            {t("continue")}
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
            {t("back")}
          </button>
        </div>
      </form>
    </div>
  );
}
