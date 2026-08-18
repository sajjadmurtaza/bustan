"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useApp } from "@/components/app-provider";
import { authService } from "@/domains/auth/auth-service";
import { familyService } from "@/domains/family/family-service";
import { LanguageSwitcher } from "@/components/parent/language-switcher";
import { useRouter } from "@/i18n/navigation";

export function ParentsAuthPage() {
  const t = useTranslations("parent.auth");
  const common = useTranslations("common");
  const router = useRouter();
  const { ready, parent, refresh } = useApp();
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!ready || !parent) return;
    router.replace(familyService.list().length ? "/parents/home" : "/onboarding");
  }, [ready, parent, router]);

  function goNext() {
    refresh();
    router.push(familyService.list().length ? "/parents/home" : "/onboarding");
  }

  function localizeAuthError(message: string): string {
    if (message.includes("already exists")) return t("exists");
    if (message.includes("did not match")) return t("mismatch");
    if (message.includes("No parent account")) return t("notFound");
    if (message.includes("valid email")) return t("invalid");
    return common("errors.genericTitle");
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4">
      <div className="mb-6">
        <LanguageSwitcher />
      </div>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {t("title")}
      </h1>
      <p className="mt-2 text-navy/70">{t("localOnly")}</p>
      <div className="mt-6 flex gap-2">
        {(["signup", "login"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setMode(item)}
            className={`min-h-11 rounded-full px-4 font-semibold ${
              mode === item ? "bg-navy text-cream" : "bg-white"
            }`}
          >
            {item === "signup" ? t("createAccount") : t("logIn")}
          </button>
        ))}
      </div>
      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (submitting) return;
          setSubmitting(true);
          try {
            if (mode === "signup") authService.signUp(email, password);
            else authService.login(email, password);
            goNext();
          } catch (err) {
            setSubmitting(false);
            setError(
              err instanceof Error
                ? localizeAuthError(err.message)
                : common("errors.genericTitle"),
            );
          }
        }}
      >
        <label className="block">
          <span className="sr-only">{t("email")}</span>
          <input
            required
            type="email"
            autoComplete="email"
            placeholder={t("email")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          />
        </label>
        <label className="block">
          <span className="sr-only">{t("password")}</span>
          <input
            required
            type="password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            minLength={6}
            placeholder={t("passwordHint")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          />
        </label>
        {error && <p className="text-coral">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="min-h-12 w-full rounded-2xl bg-emerald font-bold text-white disabled:opacity-70"
        >
          {submitting ? t("working") : common("continue")}
        </button>
      </form>
    </div>
  );
}
