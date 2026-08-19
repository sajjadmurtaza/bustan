import type { SizeId } from "@/domains/child-play/sort-sizes";

export type SizeTheme = "size" | "spoon";

const SIZE = {
  large: { className: "h-28 w-20 sm:h-32 sm:w-24", huge: "h-40 w-28 sm:h-48 sm:w-32" },
  medium: { className: "h-20 w-16 sm:h-24 sm:w-18", huge: "h-28 w-20 sm:h-32 sm:w-24" },
  small: { className: "h-14 w-10 sm:h-16 sm:w-12", huge: "h-20 w-14 sm:h-24 sm:w-16" },
} as const;

function SpoonFigure({ huge, size }: { huge?: boolean; size: SizeId }) {
  const box = SIZE[size];
  return (
    <svg viewBox="0 0 72 140" className={huge ? box.huge : box.className} aria-hidden>
      <ellipse cx="36" cy="132" rx="18" ry="5" fill="#1b2b4b" opacity="0.12" />
      <rect x="30" y="58" width="12" height="62" rx="6" fill="#b7c0cc" />
      <rect x="32" y="62" width="4" height="50" rx="2" fill="#e8eef4" />
      <ellipse cx="36" cy="36" rx="22" ry="28" fill="#c5cdd6" />
      <ellipse cx="30" cy="30" rx="10" ry="14" fill="#e8eef4" opacity="0.85" />
      <ellipse
        cx="36"
        cy="36"
        rx="16"
        ry="20"
        fill="none"
        stroke="#8a93a0"
        strokeWidth="2"
      />
    </svg>
  );
}

function BlobFigure({ huge, size }: { huge?: boolean; size: SizeId }) {
  const box = SIZE[size];
  return (
    <svg viewBox="0 0 72 72" className={huge ? box.huge : box.className} aria-hidden>
      <ellipse cx="36" cy="64" rx="20" ry="6" fill="#1b2b4b" opacity="0.12" />
      <circle cx="36" cy="32" r="26" fill="#7ecf8a" />
      <circle cx="28" cy="26" r="8" fill="#c8efc4" opacity="0.8" />
    </svg>
  );
}

export function SizeFigure({
  id,
  huge = false,
  theme = "size",
}: {
  id: SizeId;
  huge?: boolean;
  theme?: SizeTheme;
}) {
  if (theme === "spoon") return <SpoonFigure size={id} huge={huge} />;
  return <BlobFigure size={id} huge={huge} />;
}
