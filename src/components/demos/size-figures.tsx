import type { SizeId } from "@/domains/child-play/sort-sizes";

export function SizeFigure({ id, huge = false }: { id: SizeId; huge?: boolean }) {
  if (id === "large") {
    return (
      <svg
        viewBox="0 0 140 128"
        className={huge ? "h-40 w-44 sm:h-48 sm:w-52" : "h-28 w-32 sm:h-32 sm:w-36"}
        aria-hidden
      >
        <ellipse cx="70" cy="118" rx="40" ry="8" fill="#1b2b4b" opacity="0.12" />
        <rect x="62" y="78" width="16" height="36" fill="#7a4a28" />
        <ellipse cx="70" cy="58" rx="48" ry="40" fill="#2f8a4c" />
        <ellipse cx="42" cy="70" rx="22" ry="16" fill="#3fa05c" />
        <ellipse cx="98" cy="68" rx="20" ry="14" fill="#3fa05c" />
      </svg>
    );
  }
  if (id === "medium") {
    return (
      <svg
        viewBox="0 0 100 96"
        className={huge ? "h-28 w-32 sm:h-32 sm:w-36" : "h-20 w-24 sm:h-24 sm:w-28"}
        aria-hidden
      >
        <ellipse cx="50" cy="88" rx="28" ry="6" fill="#1b2b4b" opacity="0.12" />
        <rect x="46" y="58" width="10" height="26" fill="#7a4a28" />
        <ellipse cx="50" cy="48" rx="28" ry="22" fill="#5eae72" />
        <ellipse cx="34" cy="54" rx="12" ry="9" fill="#3fa05c" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 72 72"
      className={huge ? "h-20 w-24 sm:h-24 sm:w-28" : "h-14 w-16 sm:h-16 sm:w-18"}
      aria-hidden
    >
      <ellipse cx="36" cy="66" rx="16" ry="4" fill="#1b2b4b" opacity="0.12" />
      <rect x="33" y="40" width="6" height="22" fill="#7a4a28" />
      <ellipse cx="36" cy="36" rx="14" ry="10" fill="#8fcd7d" />
    </svg>
  );
}
