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
import { usePlaySound } from "./use-play-sound";
import { createChildActivationGuard } from "./child-activation";
import { markChildTransition } from "./child-nav-guard";

const TONES = {
  emerald:
    "bg-emerald text-white shadow-[0_5px_0_#246b3c,0_8px_14px_rgba(27,43,75,0.14)]",
  sun: "bg-sun text-navy shadow-[0_5px_0_#e6c43a,0_8px_14px_rgba(27,43,75,0.12)]",
  clay: "bg-coral text-white shadow-[0_5px_0_#d45c52,0_8px_14px_rgba(27,43,75,0.14)]",
  cream:
    "bg-white text-navy/80 shadow-[0_4px_0_#e6c43a,0_6px_12px_rgba(27,43,75,0.1)] ring-2 ring-sun",
} as const;

const SIZES = {
  primary:
    "inline-flex min-h-14 items-center justify-center px-6 py-3 text-[length:var(--child-button)] font-extrabold leading-none",
  secondary:
    "inline-flex min-h-12 items-center justify-center px-5 py-2.5 text-[length:var(--child-min)] font-bold leading-none",
} as const;

const RECOVER_MS = 8000;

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
          ? "sticky bottom-0 z-30 bg-gradient-to-t from-cream via-cream to-transparent pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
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
  const play = usePlaySound();
  const guard = useRef(createChildActivationGuard({ arrivalGuard }));
  const [pressed, setPressed] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const minHeight = size === "primary" ? profile.primaryTarget : touchTarget.minimum;
  const acknowledged = pressed || accepted;
  const className = [
    "child-cta inline-flex items-center justify-center rounded-full text-center leading-none text-balance",
    "transition-[transform,box-shadow] duration-75 ease-out",
    width === "full" ? "w-full" : "w-auto min-w-[10rem]",
    TONES[tone],
    SIZES[size],
    pulseOnce && !reduce && !acknowledged ? "child-cta-pulse" : "",
    "disabled:opacity-60",
    accepted ? "cursor-wait opacity-80" : "",
    acknowledged && !reduce
      ? "translate-y-[3px] scale-[0.98] shadow-[0_2px_0_rgba(27,43,75,0.22),inset_0_3px_8px_rgba(27,43,75,0.16)]"
      : "",
  ].join(" ");

  useEffect(() => {
    if (!accepted) return;
    const id = window.setTimeout(() => {
      guard.current.reset();
      setAccepted(false);
      setPressed(false);
    }, RECOVER_MS);
    return () => window.clearTimeout(id);
  }, [accepted]);

  function acknowledge() {
    setPressed(true);
    play("micro");
  }

  function activate(): boolean {
    if (disabled) return false;
    if (!guard.current.consume()) return false;
    setAccepted(true);
    setPressed(true);
    onClick?.();
    return true;
  }

  function onPointerDown() {
    guard.current.pointerDown();
    if (disabled) return;
    acknowledge();
  }

  function onPointerUp() {
    if (!accepted) setPressed(false);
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
        data-testid="child-primary-action"
        data-accepted={accepted ? "true" : undefined}
        aria-disabled={disabled || accepted}
        aria-busy={accepted}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          guard.current.reset();
          setPressed(false);
        }}
        onKeyDown={onKeyDown}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          if (disabled || accepted || !guard.current.consume()) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          setAccepted(true);
          setPressed(true);
          markChildTransition();
          onClick?.();
        }}
      >
        {children}
        {accepted ? (
          <span
            aria-hidden
            className="ms-3 h-3 w-3 animate-pulse rounded-full bg-current motion-reduce:animate-none"
          />
        ) : null}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={activate}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onKeyDown={onKeyDown}
      onPointerCancel={() => {
        guard.current.reset();
        setPressed(false);
      }}
      disabled={disabled || accepted}
      aria-busy={accepted}
      data-testid="child-primary-action"
      data-accepted={accepted ? "true" : undefined}
      className={className}
      style={{ minHeight }}
    >
      {children}
      {accepted ? (
        <span
          aria-hidden
          className="ms-3 h-3 w-3 animate-pulse rounded-full bg-current motion-reduce:animate-none"
        />
      ) : null}
    </button>
  );
}
