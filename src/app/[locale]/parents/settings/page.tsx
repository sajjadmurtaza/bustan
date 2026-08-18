"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { useApp } from "@/components/app-provider";
import { LanguageSwitcher } from "@/components/parent/language-switcher";
import { Link } from "@/i18n/navigation";
import { useAmbientWorld } from "@/components/child/play/use-ambient-world";
import { previewPlaySound } from "@/components/child/play/use-play-sound";
import { useNarration } from "@/i18n/use-narration";
import { authService } from "@/domains/auth/auth-service";
import { settingsService } from "@/domains/settings/settings-service";
import { useRouter } from "@/i18n/navigation";

export default function SettingsPage() {
  const t = useTranslations("parent.settings");
  const router = useRouter();
  const { settings, refresh } = useApp();
  const [pin, setPin] = useState("");
  const a11y = settings.accessibility;
  const { speak } = useNarration();
  useAmbientWorld();

  function setFlag(
    key: "reducedMotion" | "sound" | "voice" | "ambientSound" | "highContrast",
    value: boolean,
  ) {
    settingsService.updateAccessibility({ [key]: value });
    refresh();
    if (key === "sound" && value) previewPlaySound();
    if (key === "voice" && value) speak(t("sampleLine"), { replay: true });
  }

  return (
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
            learnMoreHref="/parents/help#voice"
            checked={a11y.voice}
            onChange={(value) => setFlag("voice", value)}
          />
          <SwitchRow
            label={t("sound")}
            help={t("soundHelp")}
            checked={a11y.sound}
            onChange={(value) => setFlag("sound", value)}
          />
          <SwitchRow
            label={t("ambientSound")}
            help={t("ambientHelp")}
            checked={a11y.ambientSound}
            onChange={(value) => setFlag("ambientSound", value)}
          />
        </div>
        <div className="mt-4 flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <label className="block min-w-0 text-sm font-semibold sm:flex sm:items-center">
            {t("speechRate")}
            <select
              className="mt-1 min-h-11 w-full min-w-0 rounded-full bg-[#fff9ed] px-3 text-base sm:ms-2 sm:mt-0 sm:w-auto sm:text-sm"
              value={settings.speechRate ?? "normal"}
              onChange={(event) => {
                settingsService.update({
                  speechRate: event.target.value === "slower" ? "slower" : "normal",
                });
                refresh();
              }}
            >
              <option value="normal">{t("rateNormal")}</option>
              <option value="slower">{t("rateSlower")}</option>
            </select>
          </label>
          <button
            type="button"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-emerald px-4 text-sm font-extrabold text-white sm:w-auto"
            onClick={() => speak(t("sampleLine"), { replay: true })}
          >
            {t("hearSample")}
          </button>
        </div>
        <button
          type="button"
          className="mt-4 text-sm font-semibold text-navy/55 underline-offset-4 hover:underline"
          onClick={() => {
            const muted = !a11y.sound && !a11y.voice && !a11y.ambientSound;
            settingsService.updateAccessibility(
              muted
                ? { sound: true, voice: true, ambientSound: true }
                : { sound: false, voice: false, ambientSound: false },
            );
            refresh();
          }}
        >
          {!a11y.sound && !a11y.voice && !a11y.ambientSound
            ? t("unmuteAll")
            : t("muteAll")}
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
  );
}

function SwitchRow({
  label,
  help,
  learnMoreHref,
  checked,
  onChange,
}: {
  label: string;
  help?: string;
  learnMoreHref?: "/parents/help#voice";
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-[#fff9ed] px-4 py-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-8 w-14 shrink-0 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
          checked ? "bg-emerald" : "bg-navy/20"
        }`}
      >
        <span
          className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-[inset-inline-start] ${
            checked ? "start-7" : "start-1"
          }`}
        />
      </button>
      <button
        type="button"
        className="flex min-w-0 flex-1 flex-col items-start justify-start gap-1.5 text-start"
        onClick={() => onChange(!checked)}
      >
        <span className="flex items-center gap-2 font-semibold leading-snug">
          {label}
          {learnMoreHref ? (
            <Link
              href={learnMoreHref}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald text-sm font-extrabold text-white"
              onClick={(event) => event.stopPropagation()}
            >
              ?
            </Link>
          ) : null}
        </span>
        {help ? (
          <span className="text-sm leading-relaxed text-navy/60">{help}</span>
        ) : null}
      </button>
    </div>
  );
}
