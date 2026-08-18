"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { useApp } from "@/components/app-provider";
import { ParentGateModal } from "@/components/parent-gate-modal";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { Link, useRouter } from "@/i18n/navigation";

export function ChildLoading({ message }: { message?: string }) {
  const t = useTranslations("child");
  return (
    <ChildShell>
      <p className="text-[length:var(--child-question)]">{message ?? t("loadingPath")}</p>
    </ChildShell>
  );
}

export function ChildShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations("common");
  const router = useRouter();
  const { unlockParent } = useApp();
  const profile = useExplorerProfile();
  const [gate, setGate] = useState(false);

  return (
    <div
      className={`explorer-${profile.band} min-h-screen bg-cream pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-navy`}
    >
      <header className="flex items-center justify-between gap-3 px-4 py-3 ps-[max(1rem,env(safe-area-inset-left))] pe-[max(1rem,env(safe-area-inset-right))]">
        <Link
          href="/child"
          aria-label={t("home")}
          className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white shadow-sm"
        >
          <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden>
            <path d="M6 18 L18 8 L30 18 V30 H22 V22 H14 V30 H6 Z" fill="#ff786b" />
          </svg>
        </Link>
        <button
          type="button"
          className="inline-flex h-14 items-center justify-center rounded-full bg-navy px-6 font-[family-name:var(--font-display)] text-lg font-extrabold leading-none text-cream"
          onClick={() => setGate(true)}
        >
          {t("parents")}
        </button>
      </header>
      <main className="px-4 pb-12">{children}</main>
      <ParentGateModal
        open={gate}
        onClose={() => setGate(false)}
        onSuccess={() => {
          unlockParent();
          setGate(false);
          router.push("/parents/home");
        }}
      />
    </div>
  );
}
