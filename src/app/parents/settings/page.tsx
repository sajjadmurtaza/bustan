"use client";

import { useState } from "react";
import { useApp } from "@/components/app-provider";
import { ParentShell } from "@/components/parent/parent-shell";
import { authService } from "@/domains/auth/auth-service";
import { settingsService } from "@/domains/settings/settings-service";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();
  const { child, settings, refresh } = useApp();
  const [pin, setPin] = useState("");
  const a11y = settings.accessibility;

  return (
    <ParentShell childName={child?.nickname}>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        Settings
      </h1>
      <p className="mt-2 text-navy/70">
        Parents stay in control of the child experience.
      </p>
      <div className="mt-8 space-y-4 rounded-[2rem] bg-white p-6">
        {(
          [
            ["reducedMotion", "Reduce animation"],
            ["sound", "Allow gentle sounds"],
            ["voice", "Allow spoken prompts later"],
            ["highContrast", "Higher contrast"],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="flex min-h-12 items-center justify-between gap-4">
            <span>{label}</span>
            <input
              type="checkbox"
              checked={a11y[key]}
              onChange={(e) => {
                settingsService.updateAccessibility({ [key]: e.target.checked });
                refresh();
              }}
            />
          </label>
        ))}
        <label className="flex min-h-12 items-center justify-between gap-4">
          Larger child text
          <input
            type="checkbox"
            checked={a11y.textScale === "large"}
            onChange={(e) => {
              settingsService.updateAccessibility({
                textScale: e.target.checked ? "large" : "normal",
              });
              refresh();
            }}
          />
        </label>
        <label className="block">
          Soft screen-time reminder (minutes, optional)
          <input
            type="number"
            className="mt-2 w-full rounded-2xl border border-navy/10 px-4 py-3"
            value={settings.screenTimeReminderMinutes ?? ""}
            onChange={(e) => {
              const value = e.target.value ? Number(e.target.value) : null;
              settingsService.update({ screenTimeReminderMinutes: value });
              refresh();
            }}
          />
        </label>
        <label className="block">
          Set or replace 4-digit PIN
          <input
            className="mt-2 w-full rounded-2xl border border-navy/10 px-4 py-3"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />
        </label>
        <button
          type="button"
          className="min-h-12 rounded-2xl bg-navy px-5 font-semibold text-cream"
          onClick={() => {
            settingsService.setPin(pin);
            setPin("");
            refresh();
          }}
        >
          Save PIN
        </button>
      </div>
      <button
        type="button"
        className="mt-6 min-h-12 text-navy/70"
        onClick={() => {
          authService.logout();
          refresh();
          router.push("/");
        }}
      >
        Log out of this device session
      </button>
    </ParentShell>
  );
}
