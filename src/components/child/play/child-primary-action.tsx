"use client";

import type { ComponentProps } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { Link } from "@/i18n/navigation";
import { touchTarget } from "@/shared/design/tokens";

const TONES = {
  emerald: "bg-emerald text-white shadow-lg",
  sun: "bg-sun text-navy shadow-lg",
  clay: "bg-coral text-white shadow-lg",
  cream: "bg-white text-navy/80 shadow-sm",
} as const;

const SIZES = {
  primary:
    "inline-flex min-h-14 items-center justify-center px-6 py-3 text-[length:var(--child-button)] font-extrabold leading-none",
  secondary:
    "inline-flex min-h-12 items-center justify-center px-5 py-2.5 text-[length:var(--child-min)] font-bold leading-none",
} as const;

export function ChildActionStack({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto mt-5 flex w-full max-w-md flex-col items-stretch gap-3">
      {children}
    </div>
  );
}

export function ChildPrimaryAction({
  children,
  onClick,
  href,
  pulseOnce = false,
  disabled = false,
  tone = "emerald",
  size = "primary",
  width = "full",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: ComponentProps<typeof Link>["href"];
  pulseOnce?: boolean;
  disabled?: boolean;
  tone?: keyof typeof TONES;
  size?: keyof typeof SIZES;
  width?: "full" | "auto";
}) {
  const profile = useExplorerProfile();
  const reduce = useReducedMotion();
  const className = [
    "inline-flex items-center justify-center rounded-full text-center leading-none text-balance",
    width === "full" ? "w-full" : "w-auto min-w-[10rem]",
    TONES[tone],
    SIZES[size],
    "disabled:opacity-60",
  ].join(" ");
  const minHeight = size === "primary" ? profile.primaryTarget : touchTarget.minimum;
  const animate = pulseOnce && !reduce ? { scale: [1, 1.04, 1] } : undefined;

  if (href) {
    return (
      <Link href={href} className={className} style={{ minHeight }}>
        {children}
      </Link>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={{ minHeight }}
      animate={animate}
      transition={{ type: "tween", duration: 0.8 }}
    >
      {children}
    </motion.button>
  );
}
