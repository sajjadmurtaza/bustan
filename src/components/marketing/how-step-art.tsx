export type HowStep = "see" | "try" | "outside" | "back" | "grow";

const NAVY = "#263238";
const CREAM = "#fff9ed";
const EMERALD = "#2f8a4c";
const SKY = "#59c7f2";
const CORAL = "#ff786b";
const SUN = "#ffd84d";

export function HowStepArt({ step }: { step: HowStep }) {
  return (
    <svg viewBox="0 0 160 110" className="h-28 w-full" aria-hidden>
      <rect width="160" height="110" rx="18" fill={CREAM} />
      <ellipse cx="80" cy="98" rx="54" ry="7" fill={NAVY} opacity="0.1" />
      {step === "see" ? <SeeArt /> : null}
      {step === "try" ? <TryArt /> : null}
      {step === "outside" ? <OutsideArt /> : null}
      {step === "back" ? <BackArt /> : null}
      {step === "grow" ? <GrowArt /> : null}
    </svg>
  );
}

function SeeArt() {
  return (
    <>
      <rect x="22" y="20" width="72" height="54" rx="12" fill={SKY} />
      <rect x="28" y="26" width="60" height="36" rx="8" fill="#c9ecff" />
      <circle cx="48" cy="42" r="7" fill={EMERALD} />
      <circle cx="46" cy="40" r="2" fill="#fff" />
      <path
        d="M42 50 C46 47 54 47 58 50"
        stroke={NAVY}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <rect x="46" y="74" width="24" height="8" rx="3" fill="#7a4a28" />
      <circle cx="118" cy="46" r="18" fill={SUN} />
      <circle cx="112" cy="42" r="3.2" fill={NAVY} />
      <circle cx="124" cy="42" r="3.2" fill={NAVY} />
      <circle cx="111" cy="41" r="1" fill="#fff" />
      <circle cx="123" cy="41" r="1" fill="#fff" />
      <path
        d="M110 52 Q118 58 126 52"
        stroke={NAVY}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M132 50 L144 46" stroke="#ff8a3d" strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

function TryArt() {
  return (
    <>
      <rect
        x="28"
        y="28"
        width="48"
        height="48"
        rx="14"
        fill={SUN}
        stroke="#e6b82a"
        strokeWidth="3"
      />
      <circle cx="52" cy="52" r="10" fill={EMERALD} />
      <path
        d="M92 34 C108 42 118 54 124 70"
        fill="none"
        stroke={CORAL}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="124" cy="74" r="12" fill={CORAL} />
      <circle cx="120" cy="70" r="3" fill="#fff" opacity="0.7" />
    </>
  );
}

function OutsideArt() {
  return (
    <>
      <circle cx="128" cy="28" r="12" fill={SUN} />
      <rect x="18" y="48" width="46" height="40" rx="8" fill="#c9844a" />
      <path d="M16 50 L41 26 L66 50" fill={CORAL} />
      <rect x="30" y="62" width="16" height="26" rx="4" fill="#7a4a28" />
      <rect x="92" y="68" width="8" height="22" rx="3" fill="#7a4a28" />
      <ellipse cx="96" cy="56" rx="20" ry="15" fill={EMERALD} />
      <ellipse cx="108" cy="60" rx="12" ry="10" fill="#4fb86a" />
      <path
        d="M66 86 C80 70 96 78 114 64"
        fill="none"
        stroke={NAVY}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </>
  );
}

function BackArt() {
  return (
    <>
      <path d="M30 58 L80 24 L130 58 V94 H30 Z" fill={SKY} />
      <path
        d="M30 58 L80 24 L130 58"
        fill="none"
        stroke={NAVY}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect x="66" y="64" width="28" height="30" rx="6" fill={CREAM} />
      <circle cx="50" cy="70" r="15" fill={SUN} />
      <circle cx="45" cy="67" r="2.4" fill={NAVY} />
      <circle cx="55" cy="67" r="2.4" fill={NAVY} />
      <path
        d="M44 74 Q50 79 56 74"
        stroke={NAVY}
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}

function GrowArt() {
  return (
    <>
      <path d="M54 80 L62 42 Q80 30 98 42 L106 80 Z" fill="#d4894a" />
      <ellipse cx="80" cy="42" rx="26" ry="9" fill="#6b3b1f" />
      <path
        d="M80 42 C82 24 78 14 80 6"
        fill="none"
        stroke={EMERALD}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M80 18 C64 10 58 26 74 28 C78 22 80 20 80 18 Z" fill={EMERALD} />
      <path d="M80 16 C98 8 106 24 88 28 C84 20 80 18 80 16 Z" fill="#4fb86a" />
      <ellipse cx="80" cy="90" rx="36" ry="8" fill="#8ed37a" />
    </>
  );
}
