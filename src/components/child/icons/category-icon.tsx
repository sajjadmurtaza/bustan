import type { CategoryId } from "@/lib/types";
import { childScale } from "@/shared/design/tokens";

export function CategoryIcon({
  id,
  size = childScale.icon,
  label,
}: {
  id: CategoryId;
  size?: number;
  label?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role={label ? "img" : "presentation"}
      aria-label={label}
    >
      {id === "think" && (
        <>
          <rect x="10" y="14" width="44" height="36" rx="10" fill="#6ec4e0" />
          <circle cx="24" cy="30" r="6" fill="#fffaf0" />
          <circle cx="40" cy="30" r="6" fill="#fffaf0" />
          <path d="M22 44 H42" stroke="#1b2b4b" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {id === "build" && (
        <>
          <rect x="14" y="28" width="36" height="18" rx="6" fill="#e07a3d" />
          <rect x="24" y="12" width="10" height="22" rx="4" fill="#c9844a" />
          <circle cx="29" cy="12" r="6" fill="#f4c95d" />
        </>
      )}
      {id === "nature" && (
        <>
          <rect x="29" y="30" width="6" height="20" rx="3" fill="#7a4a28" />
          <ellipse cx="32" cy="28" rx="16" ry="12" fill="#3fa05c" />
          <ellipse cx="22" cy="32" rx="8" ry="6" fill="#2f8a4c" />
        </>
      )}
      {id === "move" && (
        <>
          <rect x="14" y="36" width="6" height="18" fill="#c9844a" />
          <rect x="44" y="36" width="6" height="18" fill="#c9844a" />
          <path
            d="M14 38 C28 18 40 18 50 38"
            fill="none"
            stroke="#e07a3d"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="32" cy="50" r="6" fill="#2f6fed" />
        </>
      )}
      {id === "create" && (
        <>
          <circle cx="24" cy="28" r="10" fill="#c45c7a" />
          <circle cx="38" cy="24" r="8" fill="#6ec4e0" />
          <circle cx="36" cy="38" r="8" fill="#f4c95d" />
          <rect x="30" y="40" width="5" height="14" rx="2" fill="#7a4a28" />
        </>
      )}
      {id === "deen" && (
        <>
          <ellipse cx="32" cy="54" rx="18" ry="5" fill="#2f7a46" />
          <rect x="18" y="32" width="5" height="18" fill="#7a4a28" />
          <rect x="40" y="28" width="5" height="22" fill="#7a4a28" />
          <rect x="13" y="24" width="15" height="12" rx="3" fill="#c9844a" />
          <rect x="35" y="20" width="15" height="12" rx="3" fill="#c9844a" />
          <circle cx="20" cy="30" r="4" fill="#ffe08a" />
          <circle cx="43" cy="26" r="4" fill="#ffe08a" />
        </>
      )}
    </svg>
  );
}
