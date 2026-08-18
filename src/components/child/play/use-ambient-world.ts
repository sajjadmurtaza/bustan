"use client";

import { useEffect } from "react";
import { useApp } from "@/components/app-provider";

export function useAmbientWorld() {
  const on = useApp().settings.accessibility.ambientSound;

  useEffect(() => {
    if (!on || typeof window === "undefined") return;
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    const master = ctx.createGain();
    master.gain.value = 0.03;
    master.connect(ctx.destination);

    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * 0.12;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 640;
    noise.connect(filter);
    filter.connect(master);
    noise.start();

    const chirp = window.setInterval(() => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 820 + Math.random() * 240;
      gain.gain.value = 0.035;
      osc.connect(gain);
      gain.connect(master);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.stop(ctx.currentTime + 0.18);
    }, 4500);

    void ctx.resume();
    return () => {
      window.clearInterval(chirp);
      try {
        noise.stop();
      } catch {
        /* already stopped */
      }
      void ctx.close();
    };
  }, [on]);
}
