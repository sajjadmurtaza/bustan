"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState, type ReactNode } from "react";
import { useApp } from "@/components/app-provider";
import { ChildChromeProvider, useChildChrome } from "@/components/child/child-chrome";
import { ParentGateModal } from "@/components/parent-gate-modal";
import { missionService } from "@/domains/mission/mission-service";
import { useAmbientWorld } from "@/components/child/play/use-ambient-world";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { ChildPrimaryAction } from "@/components/child/play/child-primary-action";
import { MissionLoopPath } from "@/components/child/mission-loop-path";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { markChildTransition } from "@/components/child/play/child-nav-guard";
import { LaterContext } from "@/components/child/later-context";
import { Character } from "@/components/characters/character";
import { childColor, childScale } from "@/shared/design/tokens";

export function ChildLoading({ message }: { message?: string }) {
  const t = useTranslations("child");
  const line = message ?? t("loadingPath");
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[18rem] flex-col items-center justify-center gap-4 px-6 py-10 text-center"
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
        <span
          aria-hidden
          className="absolute inset-0 rounded-full motion-safe:animate-pulse"
          style={{ backgroundColor: `${childColor.think}80` }}
        />
        <div className="relative pointer-events-none">
          <Character
            id="misk"
            decorative
            size={childScale.characterHint}
            showName={false}
            state="think"
            motion="ambient"
          />
        </div>
      </div>
      <p className="max-w-xs font-[family-name:var(--font-display)] text-[length:var(--child-question)] font-extrabold text-navy">
        {line}
      </p>
    </div>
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
    // Entering Child Mode locks the parent tab once. Do not re-lock when
    // Parents unlocks while this shell is still mounted.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount only
  }, []);

  function goHome() {
    setHomeAsk(false);
    markChildTransition();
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
      <MissionLoopPath />
      {onHome && child ? (
        <div className="flex justify-center px-4">
          <LaterContext
            childName={profile.showExplore ? child.nickname : undefined}
            compact={!profile.showExplore}
          />
        </div>
      ) : null}
      <main className="px-4 pb-12">{children}</main>
      {homeAsk ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#1b2b4b]/40 p-4 sm:items-center">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="go-home-title"
            className="w-full max-w-sm min-w-0 rounded-[1.6rem] bg-white p-5 text-center shadow-[0_10px_24px_rgba(27,43,75,0.12)]"
            onPointerDown={(event) => event.stopPropagation()}
          >
            <p
              id="go-home-title"
              className="font-[family-name:var(--font-display)] text-[length:var(--child-title)] font-extrabold"
            >
              {chrome("goHomeTitle")}
            </p>
            <p className="mt-2 text-navy/70">{chrome("goHomeBody")}</p>
            <div className="mt-5 flex flex-col gap-2">
              <ChildPrimaryAction arrivalGuard={false} onClick={goHome}>
                {chrome("goHome")}
              </ChildPrimaryAction>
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
