"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import { Link } from "@/i18n/navigation";
import { touchTarget } from "@/shared/design/tokens";
import {
  CHILD_COMMAND_LOCK_MS,
  createChildActivationGuard,
} from "./child-activation";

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

export function ChildActionStack({
  children,
  pin = false,
}: {
  children: React.ReactNode;
  pin?: boolean;
}) {
  return (
    <div
      className={`mx-auto mt-5 flex w-full max-w-md flex-col items-stretch gap-3 ${
        pin
          ? "sticky bottom-0 z-20 bg-gradient-to-t from-cream via-cream to-transparent pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
          : ""
      }`}
    >
      {children}
    </div>
  );
}

export function ChildPrimaryAction({
  children,
  onClick,
  href,
  pulseOnce = false,
  arrivalGuard = false,
  disabled = false,
  tone = "emerald",
  size = "primary",
  width = "full",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: ComponentProps<typeof Link>["href"];
  pulseOnce?: boolean;
  arrivalGuard?: boolean;
  disabled?: boolean;
  tone?: keyof typeof TONES;
  size?: keyof typeof SIZES;
  width?: "full" | "auto";
}) {
  const profile = useExplorerProfile();
  const reduce = useSafeReducedMotion();
  const guard = useRef(createChildActivationGuard({ arrivalGuard }));
  const [busy, setBusy] = useState(false);
  const minHeight = size === "primary" ? profile.primaryTarget : touchTarget.minimum;
  const className = [
    "child-cta inline-flex items-center justify-center rounded-full text-center leading-none text-balance",
    "transition-transform duration-100 ease-out",
    "active:scale-[0.96] active:shadow-[inset_0_3px_8px_rgba(27,43,75,0.2)]",
    width === "full" ? "w-full" : "w-auto min-w-[10rem]",
    TONES[tone],
    SIZES[size],
    pulseOnce && !reduce ? "child-cta-pulse" : "",
    "disabled:opacity-60",
    busy ? "scale-[0.98] opacity-90" : "",
  ].join(" ");

  useEffect(() => {
    if (!busy) return;
    const id = window.setTimeout(() => {
      guard.current.reset();
      setBusy(false);
    }, CHILD_COMMAND_LOCK_MS);
    return () => window.clearTimeout(id);
  }, [busy]);

  function activate(): boolean {
    if (disabled) return false;
    if (!guard.current.consume()) return false;
    setBusy(true);
    onClick?.();
    return true;
  }

  function onPointerDown() {
    guard.current.pointerDown();
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Enter" || event.key === " ") {
      guard.current.arm();
    }
  }

  if (href) {
    return (
      <Link
        href={href}
        className={className}
        style={{ minHeight }}
        aria-busy={busy}
        data-testid="child-primary-action"
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          if (disabled || !guard.current.consume()) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          setBusy(true);
          onClick?.();
        }}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={activate}
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
      onPointerCancel={() => guard.current.reset()}
      disabled={disabled}
      aria-busy={busy}
      data-testid="child-primary-action"
      className={className}
      style={{ minHeight }}
    >
      {children}
    </button>
  );
}
