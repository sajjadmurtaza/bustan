"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState, type ReactNode } from "react";
import { useApp } from "@/components/app-provider";
import { ChildChromeProvider, useChildChrome } from "@/components/child/child-chrome";
import { ParentGateModal } from "@/components/parent-gate-modal";
import { missionService } from "@/domains/mission/mission-service";
import { useAmbientWorld } from "@/components/child/play/use-ambient-world";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

export function ChildLoading({ message }: { message?: string }) {
  const t = useTranslations("child");
  return (
    <p className="text-[length:var(--child-question)]">{message ?? t("loadingPath")}</p>
  );
}

export function ChildShell({ children }: { children: ReactNode }) {
  return (
    <ChildChromeProvider>
      <ChildChromeFrame>{children}</ChildChromeFrame>
    </ChildChromeProvider>
  );
}

function ChildChromeFrame({ children }: { children: ReactNode }) {
  const t = useTranslations("common");
  const chrome = useTranslations("child.chrome");
  const router = useRouter();
  const path = usePathname();
  const { unlockParent, lockParent, child } = useApp();
  useAmbientWorld();
  const profile = useExplorerProfile();
  const voice = useChildChrome();
  const [gate, setGate] = useState(false);
  const [homeAsk, setHomeAsk] = useState(false);
  const onHome = path === "/child";
  const onAway = path.includes("/away");
  const onReflect = path.includes("/reflect");
  const onMission = path.includes("/child/mission/");
  const resume = child ? missionService.resumePath(child.id) : null;
  const showHear = !onAway && !onReflect && Boolean(voice?.line);
  const confirmHome = onMission && Boolean(resume);

  useEffect(() => {
    lockParent();
  }, [lockParent]);

  function goHome() {
    setHomeAsk(false);
    router.push("/child");
  }

  return (
    <div
      className={`explorer-${profile.band} min-h-screen bg-cream pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-navy`}
    >
      <header className="flex items-center justify-between gap-3 px-4 py-3 ps-[max(1rem,env(safe-area-inset-left))] pe-[max(1rem,env(safe-area-inset-right))]">
        {onHome ? (
          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white shadow-sm opacity-70">
            <HomeMark />
          </span>
        ) : (
          <Link
            href="/child"
            aria-label={t("home")}
            className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white shadow-sm"
            onClick={(event) => {
              if (!confirmHome) return;
              event.preventDefault();
              setHomeAsk(true);
            }}
          >
            <HomeMark />
          </Link>
        )}
        {showHear ? (
          <button
            type="button"
            aria-label={chrome("hearAgain")}
            aria-pressed={voice?.speaking}
            className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ${
              voice?.speaking ? "ring-4 ring-[#ffd84d]" : ""
            }`}
            onClick={() => voice?.replay()}
          >
            <SpeakerMark />
          </button>
        ) : (
          <span className="h-14 w-14 shrink-0" aria-hidden />
        )}
        <button
          type="button"
          className="inline-flex h-14 items-center justify-center rounded-full bg-navy px-6 font-[family-name:var(--font-display)] text-lg font-extrabold leading-none text-cream"
          onClick={() => setGate(true)}
        >
          {t("parents")}
        </button>
      </header>
      <main className="px-4 pb-12">{children}</main>
      {homeAsk ? (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-[#1b2b4b]/40 p-4 sm:items-center">
          <div className="w-full max-w-sm rounded-[2rem] bg-white p-6 text-center shadow-xl">
            <p className="font-[family-name:var(--font-display)] text-[length:var(--child-title)] font-extrabold">
              {chrome("goHomeTitle")}
            </p>
            <p className="mt-2 text-navy/70">{chrome("goHomeBody")}</p>
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-emerald font-extrabold text-white"
                onClick={goHome}
              >
                {chrome("goHome")}
              </button>
              <button
                type="button"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#fff4d6] font-extrabold"
                onClick={() => setHomeAsk(false)}
              >
                {chrome("stay")}
              </button>
            </div>
          </div>
        </div>
      ) : null}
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

function HomeMark() {
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden>
      <path d="M6 18 L18 8 L30 18 V30 H22 V22 H14 V30 H6 Z" fill="#ff786b" />
    </svg>
  );
}

function SpeakerMark() {
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden>
      <path d="M8 14 H14 L22 8 V28 L14 22 H8 Z" fill="#1b2b4b" />
      <path
        d="M26 13 C29 16 29 20 26 23"
        fill="none"
        stroke="#1b2b4b"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
