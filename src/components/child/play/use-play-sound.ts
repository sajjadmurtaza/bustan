"use client";

import { useCallback, useRef } from "react";
import { useApp } from "@/components/app-provider";

let sharedCtx: AudioContext | null = null;

function context(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  sharedCtx ??= new Ctor();
  return sharedCtx;
}

function tone(frequency: number, seconds: number, gain = 0.07) {
  const ctx = context();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = frequency;
  amp.gain.value = gain;
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start();
  amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
  osc.stop(ctx.currentTime + seconds + 0.02);
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

export function usePlaySound() {
  const { settings } = useApp();
  const enabled = settings.accessibility.sound;
  const last = useRef(0);

  const play = useCallback(
    (kind: "micro" | "mission") => {
      if (!enabled) return;
      const ctx = context();
      if (ctx?.state === "suspended") void ctx.resume();
      const now = Date.now();
      if (now - last.current < 120) return;
      last.current = now;
      if (kind === "micro") tone(540, 0.16, 0.06);
      else tone(620, 0.22, 0.05);
    },
    [enabled],
  );

  return play;
}
