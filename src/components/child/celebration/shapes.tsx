import type { CelebrationType } from "@/domains/celebration/types";

export function CelebrationShape({
  type,
  className = "h-6 w-6",
}: {
  type: CelebrationType;
  className?: string;
}) {
  if (type === "flowers") return <FlowerShape className={className} />;
  if (type === "petals") return <PetalShape className={className} />;
  if (type === "leaves") return <LeafShape className={className} />;
  if (type === "sprout") return <SproutShape className={className} />;
  if (type === "lantern") return <LanternShape className={className} />;
  return <SparkleShape className={className} />;
}

function FlowerShape({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="8" r="5" fill="#c45c7a" />
      <circle cx="24" cy="16" r="5" fill="#e07a3d" />
      <circle cx="16" cy="24" r="5" fill="#c45c7a" />
      <circle cx="8" cy="16" r="5" fill="#e07a3d" />
      <circle cx="16" cy="16" r="4" fill="#f4c95d" />
    </svg>
  );
}

function PetalShape({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 32" className={className} aria-hidden>
      <path d="M12 4 C18 10 20 18 12 28 C4 18 6 10 12 4 Z" fill="#e8a0b4" />
      <path d="M12 8 C14 12 14 18 12 24" fill="none" stroke="#c45c7a" strokeWidth="1.4" />
    </svg>
  );
}

function LeafShape({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 28 32" className={className} aria-hidden>
      <path d="M6 22 C8 8 18 4 24 8 C22 20 14 28 6 22 Z" fill="#3fa05c" />
      <path
        d="M10 20 C14 14 18 10 22 10"
        fill="none"
        stroke="#2f8a4c"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function SparkleShape({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 2 L19 13 L30 16 L19 19 L16 30 L13 19 L2 16 L13 13 Z" fill="#ffd84d" />
    </svg>
  );
}

function SproutShape({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 28 32" className={className} aria-hidden>
      <rect x="12" y="14" width="4" height="16" rx="2" fill="#2f8a4c" />
      <ellipse cx="8" cy="14" rx="8" ry="5" fill="#3fa05c" />
      <ellipse cx="20" cy="12" rx="7" ry="4" fill="#72d572" />
    </svg>
  );
}

function LanternShape({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 28 32" className={className} aria-hidden>
      <rect x="8" y="8" width="12" height="16" rx="4" fill="#f4c95d" />
      <rect x="10" y="4" width="8" height="5" rx="2" fill="#e07a3d" />
      <ellipse cx="14" cy="16" rx="4" ry="5" fill="#fff4c4" />
      <path d="M10 24 H18 L16 28 H12 Z" fill="#e07a3d" />
    </svg>
  );
}
