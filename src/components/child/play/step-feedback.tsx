"use client";

export function StepFeedback({
  type,
  message,
  featured = false,
}: {
  type: "hint" | "success";
  message: string;
  featured?: boolean;
}) {
  return (
    <p
      data-testid={featured ? "play-prompt" : "step-feedback"}
      data-feedback={type}
      dir="auto"
      className={`max-w-xs font-extrabold leading-tight ${
        featured
          ? "text-[length:var(--child-question)] text-navy"
          : "mt-2 text-[length:var(--child-min)]"
      } ${!featured && type === "success" ? "text-emerald" : ""} ${
        !featured && type === "hint" ? "text-[#c45c20]" : ""
      }`}
      aria-live="polite"
    >
      {message}
    </p>
  );
}
