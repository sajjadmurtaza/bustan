"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authService } from "@/domains/auth/auth-service";
import { familyService } from "@/domains/family/family-service";
import { useApp } from "@/components/app-provider";

export default function ParentsAuthPage() {
  const router = useRouter();
  const { refresh } = useApp();
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function goNext() {
    refresh();
    router.push(familyService.list().length ? "/parents/home" : "/onboarding");
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        For parents
      </h1>
      <p className="mt-2 text-navy/70">
        This local demo keeps your family data on this device only.
      </p>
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
            {item === "signup" ? "Create account" : "Log in"}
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
            setError(err instanceof Error ? err.message : "Something went wrong");
          }
        }}
      >
        <label className="block">
          <span className="sr-only">Email</span>
          <input
            required
            type="email"
            autoComplete="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-navy/10 bg-white px-4 py-3"
          />
        </label>
        <label className="block">
          <span className="sr-only">Password</span>
          <input
            required
            type="password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            minLength={6}
            placeholder="Password (6+ characters)"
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
          {submitting ? "Working…" : "Continue"}
        </button>
      </form>
    </div>
  );
}
