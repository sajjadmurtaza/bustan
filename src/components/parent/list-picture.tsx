import { CategoryIcon } from "@/components/child/icons/category-icon";
import type { HelpCategoryId } from "@/domains/help/topics";
import type { CategoryId } from "@/lib/types";

const CREAM = "#fff9ed";
const NAVY = "#263238";
const EMERALD = "#2f8a4c";
const SKY = "#59c7f2";
const CORAL = "#ff786b";
const SUN = "#ffd84d";

export function CategoryScene({
  id,
  size = 48,
  className = "h-12 w-12",
}: {
  id: CategoryId;
  size?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${className}`}>
      <CategoryIcon id={id} size={size} />
    </span>
  );
}

export type ListMarkKind =
  | CategoryId
  | HelpCategoryId
  | "noAds"
  | "noProfiles"
  | "noStreaks"
  | "parent"
  | "realWorld"
  | "indoor"
  | "outdoor"
  | "either"
  | "likes_category"
  | "fits_minutes"
  | "fits_moment"
  | "variety"
  | "safe_age"
  | "settings"
  | "help"
  | "step";

export function ListMark({
  kind,
  className = "h-10 w-10",
}: {
  kind: ListMarkKind;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" className={`shrink-0 ${className}`} aria-hidden>
      <MarkGlyph kind={kind} />
    </svg>
  );
}

function MarkGlyph({ kind }: { kind: ListMarkKind }) {
  if (kind === "think" || kind === "likes_category") {
    return (
      <>
        <rect x="8" y="10" width="24" height="18" rx="6" fill={SKY} />
        <circle cx="16" cy="18" r="3" fill={CREAM} />
        <circle cx="24" cy="18" r="3" fill={CREAM} />
      </>
    );
  }
  if (kind === "build") {
    return <rect x="10" y="16" width="20" height="12" rx="4" fill="#e07a3d" />;
  }
  if (kind === "nature" || kind === "garden") {
    return (
      <>
        <rect x="18" y="18" width="4" height="12" rx="2" fill="#7a4a28" />
        <ellipse cx="20" cy="16" rx="8" ry="6" fill={EMERALD} />
      </>
    );
  }
  if (kind === "move") {
    return (
      <path
        d="M10 26 C16 14 24 14 30 26"
        fill="none"
        stroke={CORAL}
        strokeWidth="4"
        strokeLinecap="round"
      />
    );
  }
  if (kind === "create") {
    return <circle cx="20" cy="20" r="8" fill="#c45c7a" />;
  }
  if (kind === "deen" || kind === "islamic") {
    return <circle cx="20" cy="20" r="8" fill={SUN} />;
  }
  if (kind === "noAds") {
    return (
      <>
        <rect x="10" y="12" width="20" height="16" rx="4" fill={CORAL} />
        <path d="M12 28 L28 12" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
      </>
    );
  }
  if (kind === "noProfiles") {
    return (
      <>
        <circle cx="20" cy="15" r="5" fill={NAVY} />
        <path d="M10 30 C12 22 28 22 30 30" fill={NAVY} />
        <path d="M12 12 L28 28" stroke={CORAL} strokeWidth="3" strokeLinecap="round" />
      </>
    );
  }
  if (kind === "noStreaks") {
    return (
      <>
        <path d="M12 26 L20 10 L28 26" fill={SUN} />
        <path d="M14 22 L26 22" stroke={NAVY} strokeWidth="2" />
      </>
    );
  }
  if (kind === "parent" || kind === "parent-mode" || kind === "settings") {
    return (
      <>
        <circle cx="20" cy="14" r="5" fill={NAVY} />
        <path d="M10 30 C12 21 28 21 30 30" fill={NAVY} />
      </>
    );
  }
  if (kind === "realWorld" || kind === "real-world" || kind === "outdoor") {
    return (
      <>
        <circle cx="28" cy="12" r="5" fill={SUN} />
        <ellipse cx="16" cy="26" rx="8" ry="6" fill={EMERALD} />
      </>
    );
  }
  if (kind === "indoor") {
    return <path d="M8 22 L20 10 L32 22 V32 H8 Z" fill={SKY} />;
  }
  if (kind === "either") {
    return (
      <>
        <path d="M8 22 L16 14 L24 22 V30 H8 Z" fill={SKY} />
        <ellipse cx="28" cy="26" rx="6" ry="5" fill={EMERALD} />
      </>
    );
  }
  if (kind === "fits_minutes") {
    return <circle cx="20" cy="20" r="9" fill="none" stroke={NAVY} strokeWidth="3" />;
  }
  if (kind === "variety") {
    return (
      <>
        <circle cx="14" cy="20" r="5" fill={SKY} />
        <circle cx="26" cy="20" r="5" fill={SUN} />
      </>
    );
  }
  if (kind === "safe_age") {
    return (
      <path
        d="M12 20 L18 26 L28 14"
        fill="none"
        stroke={EMERALD}
        strokeWidth="4"
        strokeLinecap="round"
      />
    );
  }
  if (kind === "getting-started" || kind === "child-mode") {
    return <rect x="10" y="12" width="20" height="16" rx="4" fill={SKY} />;
  }
  if (kind === "language") {
    return <ellipse cx="20" cy="20" rx="10" ry="8" fill={SKY} />;
  }
  if (kind === "voice") {
    return <path d="M12 16 H18 L26 10 V30 L18 24 H12 Z" fill={NAVY} />;
  }
  if (kind === "accessibility") {
    return <circle cx="20" cy="20" r="8" fill={SUN} />;
  }
  if (kind === "pin") {
    return <rect x="12" y="14" width="16" height="14" rx="4" fill={NAVY} />;
  }
  if (kind === "privacy") {
    return (
      <>
        <path d="M12 18 H28 V30 H12 Z" fill={NAVY} />
        <path
          d="M16 18 V14 C16 10 24 10 24 14 V18"
          fill="none"
          stroke={NAVY}
          strokeWidth="3"
        />
      </>
    );
  }
  if (
    kind === "troubleshooting" ||
    kind === "help" ||
    kind === "step" ||
    kind === "fits_moment"
  ) {
    return (
      <>
        <circle cx="20" cy="20" r="10" fill={SUN} />
        <path d="M20 14 V22" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
        <circle cx="20" cy="27" r="1.6" fill={NAVY} />
      </>
    );
  }
  return <circle cx="20" cy="20" r="7" fill={EMERALD} />;
}
