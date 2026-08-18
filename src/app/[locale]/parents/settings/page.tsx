"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { useApp } from "@/components/app-provider";
import { LanguageSwitcher } from "@/components/parent/language-switcher";
import { ParentShell } from "@/components/parent/parent-shell";
import { authService } from "@/domains/auth/auth-service";
import { settingsService } from "@/domains/settings/settings-service";
import { useRouter } from "@/i18n/navigation";

export default function SettingsPage() {
  const t = useTranslations("parent.settings");
  const router = useRouter();
  const { child, settings, refresh } = useApp();
  const [pin, setPin] = useState("");
  const a11y = settings.accessibility;

  function setFlag(
    key: "reducedMotion" | "sound" | "voice" | "ambientSound" | "highContrast",
    value: boolean,
  ) {
    settingsService.updateAccessibility({ [key]: value });
    refresh();
  }

  return (
    <ParentShell childName={child?.nickname}>
      <div className="mx-auto max-w-xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
          {t("title")}
        </h1>
        <p className="mt-2 text-navy/70">{t("subtitle")}</p>

        <section className="mt-8 rounded-[1.6rem] bg-white p-5">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold">
            {t("language")}
          </h2>
          <p className="mt-1 text-sm text-navy/60">{t("languageHelp")}</p>
          <div className="mt-4">
            <LanguageSwitcher />
          </div>
        </section>

        <section className="mt-4 rounded-[1.6rem] bg-white p-5">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold">
            {t("childAudio")}
          </h2>
          <div className="mt-3 space-y-2">
            <SwitchRow
              label={t("voice")}
              help={t("voiceHelp")}
              checked={a11y.voice}
              onChange={(value) => setFlag("voice", value)}
            />
            <SwitchRow
              label={t("sound")}
              checked={a11y.sound}
              onChange={(value) => setFlag("sound", value)}
            />
            <SwitchRow
              label={t("ambientSound")}
              checked={a11y.ambientSound}
              onChange={(value) => setFlag("ambientSound", value)}
            />
          </div>
          <button
            type="button"
            className="mt-4 text-sm font-semibold text-navy/55 underline-offset-4 hover:underline"
            onClick={() => {
              settingsService.updateAccessibility({
                sound: false,
                voice: false,
                ambientSound: false,
              });
              refresh();
            }}
          >
            {t("muteAll")}
          </button>
        </section>

        <section className="mt-4 rounded-[1.6rem] bg-white p-5">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold">
            {t("lookTitle")}
          </h2>
          <div className="mt-3 space-y-2">
            <SwitchRow
              label={t("reducedMotion")}
              checked={a11y.reducedMotion}
              onChange={(value) => setFlag("reducedMotion", value)}
            />
            <SwitchRow
              label={t("highContrast")}
              checked={a11y.highContrast}
              onChange={(value) => setFlag("highContrast", value)}
            />
            <SwitchRow
              label={t("largerText")}
              checked={a11y.textScale === "large"}
              onChange={(value) => {
                settingsService.updateAccessibility({
                  textScale: value ? "large" : "normal",
                });
                refresh();
              }}
            />
          </div>
        </section>

        <section className="mt-4 rounded-[1.6rem] bg-white p-5">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold">
            {t("safetyTitle")}
          </h2>
          <label className="mt-3 block">
            <span className="text-sm font-semibold">{t("screenTime")}</span>
            <input
              type="number"
              min={0}
              className="mt-2 w-28 rounded-full border border-navy/10 bg-[#fff9ed] px-4 py-3"
              value={settings.screenTimeReminderMinutes ?? ""}
              onChange={(e) => {
                const value = e.target.value ? Number(e.target.value) : null;
                settingsService.update({ screenTimeReminderMinutes: value });
                refresh();
              }}
            />
          </label>
          <label className="mt-4 block">
            <span className="text-sm font-semibold">{t("pin")}</span>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                inputMode="numeric"
                autoComplete="off"
                maxLength={4}
                className="w-32 rounded-full border border-navy/10 bg-[#fff9ed] px-4 py-3 tracking-[0.3em]"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
              />
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center rounded-full bg-navy px-5 font-semibold leading-none text-cream"
                onClick={() => {
                  settingsService.setPin(pin);
                  setPin("");
                  refresh();
                }}
              >
                {t("savePin")}
              </button>
            </div>
          </label>
        </section>

        <button
          type="button"
          className="mt-6 text-sm font-semibold text-navy/60"
          onClick={() => {
            authService.logout();
            refresh();
            router.push("/");
          }}
        >
          {t("logout")}
        </button>
      </div>
    </ParentShell>
  );
}

function SwitchRow({
  label,
  help,
  checked,
  onChange,
}: {
  label: string;
  help?: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-4 rounded-2xl bg-[#fff9ed] px-4 py-3">
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{label}</span>
        {help ? <span className="mt-1 block text-sm text-navy/60">{help}</span> : null}
      </span>
      <span className="relative mt-0.5 inline-flex h-8 w-14 shrink-0">
        <input
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <span className="absolute inset-0 rounded-full bg-navy/20 transition-colors peer-checked:bg-emerald peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy" />
        <span className="absolute top-1 start-1 h-6 w-6 rounded-full bg-white shadow transition-[inset-inline-start] peer-checked:start-7" />
      </span>
    </label>
  );
}
