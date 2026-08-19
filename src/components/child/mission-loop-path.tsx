"use client";

import { useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import {
  MISSION_LOOP_STEPS,
  missionLoopMarks,
  type MissionLoopMark,
  type MissionLoopStep,
} from "@/domains/child-play/mission-path";
import { fromLegacyStatus } from "@/domains/missions/model/mission-machine";
import { missionService } from "@/domains/mission/mission-service";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { usePathname } from "@/i18n/navigation";

const STEP_COPY: Record<MissionLoopStep, "pathPlay" | "pathReal" | "pathBack" | "pathGarden"> =
  {
    picture: "pathPlay",
    real: "pathReal",
    back: "pathBack",
    garden: "pathGarden",
  };

export function MissionLoopPath() {
  const path = usePathname();
  const { child } = useApp();
  const t = useTranslations("child.chrome");
  const profile = useExplorerProfile();
  const onLoop = path.includes("/child/mission/");
  if (!child || !onLoop) return null;

  const marks = missionLoopMarks(
    fromLegacyStatus(missionService.get(child.id).missionStatus),
  );
  const named = profile.showSlotWords;

  return (
    <div className="relative mx-auto mb-3 w-full max-w-xl px-4">
      <span
        aria-hidden
        className="pointer-events-none absolute top-[1.125rem] right-[12.5%] left-[12.5%] h-1 rounded-full bg-navy/15"
      />
      <ol
        data-testid="mission-loop-path"
        className="relative grid grid-cols-4"
        aria-label={t("pathLabel")}
      >
        {MISSION_LOOP_STEPS.map((step) => (
          <li key={step} className="flex justify-center">
            <StepBead
              step={step}
              mark={marks[step]}
              label={t(STEP_COPY[step])}
              nowLabel={t("pathNow")}
              doneLabel={t("pathDone")}
              nextLabel={t("pathNext")}
              showWords={named}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

function StepBead({
  step,
  mark,
  label,
  nowLabel,
  doneLabel,
  nextLabel,
  showWords,
}: {
  step: MissionLoopStep;
  mark: MissionLoopMark;
  label: string;
  nowLabel: string;
  doneLabel: string;
  nextLabel: string;
  showWords: boolean;
}) {
  const state = mark === "now" ? nowLabel : mark === "done" ? doneLabel : nextLabel;
  return (
    <div
      className={`flex w-[4.75rem] min-w-0 flex-col items-center gap-0.5 ${
        mark === "pending" ? "opacity-45" : ""
      }`}
      aria-current={mark === "now" ? "step" : undefined}
      aria-label={`${label}, ${state}`}
    >
      <span
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${
          mark === "now"
            ? "bg-[#ffd84d] ring-4 ring-[#ffd84d]/40"
            : mark === "done"
              ? "bg-emerald text-white"
              : "bg-white"
        }`}
      >
        <StepMark step={step} />
      </span>
      {showWords ? (
        <span className="max-w-[4.6rem] text-center text-[11px] font-extrabold leading-tight">
          {mark === "now" ? nowLabel : label}
        </span>
      ) : mark === "now" ? (
        <span className="text-[11px] font-extrabold">{nowLabel}</span>
      ) : null}
    </div>
  );
}

function StepMark({ step }: { step: MissionLoopStep }) {
  if (step === "picture") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <rect x="4" y="6" width="16" height="12" rx="3" fill="#1b2b4b" />
        <circle cx="9" cy="11" r="2" fill="#ffd84d" />
      </svg>
    );
  }
  if (step === "real") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <path d="M5 20 V10 L12 4 L19 10 V20 H14 V14 H10 V20 Z" fill="#1b2b4b" />
      </svg>
    );
  }
  if (step === "back") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <circle cx="12" cy="12" r="8" fill="#1b2b4b" />
        <circle cx="9" cy="11" r="1.2" fill="#fff9ed" />
        <circle cx="15" cy="11" r="1.2" fill="#fff9ed" />
        <path d="M8 15 Q12 18 16 15" fill="none" stroke="#fff9ed" strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <rect x="11" y="10" width="2" height="8" fill="#1b2b4b" />
      <ellipse cx="12" cy="9" rx="6" ry="4" fill="#2f8a4c" />
    </svg>
  );
}
