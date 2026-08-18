export function MaterialIcon({ name }: { name: string }) {
  const key = name.toLowerCase();
  const kind =
    key.includes("spoon") || key.includes("ملعق")
      ? "spoon"
      : key.includes("cardboard") || key.includes("box") || key.includes("كرتون")
        ? "box"
        : key.includes("tape") || key.includes("شريط")
          ? "tape"
          : key.includes("water") || key.includes("ماء")
            ? "water"
            : key.includes("soil") || key.includes("dirt") || key.includes("تراب")
              ? "soil"
              : key.includes("bean") || key.includes("seed") || key.includes("فول")
                ? "seed"
                : key.includes("cloth") || key.includes("towel")
                  ? "cloth"
                  : "thing";

  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden>
      {kind === "spoon" && (
        <>
          <ellipse cx="22" cy="20" rx="10" ry="12" fill="#c9a07a" />
          <rect x="20" y="28" width="6" height="26" rx="3" fill="#c9a07a" />
        </>
      )}
      {kind === "box" && (
        <rect x="12" y="18" width="40" height="30" rx="6" fill="#e07a3d" />
      )}
      {kind === "tape" && (
        <circle cx="32" cy="32" r="16" fill="#f4c95d" stroke="#c9844a" strokeWidth="6" />
      )}
      {kind === "water" && (
        <path d="M32 12 C44 32 44 48 32 52 C20 48 20 32 32 12 Z" fill="#6ec4e0" />
      )}
      {kind === "soil" && <ellipse cx="32" cy="40" rx="20" ry="12" fill="#7a4a28" />}
      {kind === "seed" && <ellipse cx="32" cy="34" rx="10" ry="14" fill="#5b331d" />}
      {kind === "cloth" && (
        <rect x="14" y="20" width="36" height="24" rx="8" fill="#d8eef6" />
      )}
      {kind === "thing" && <circle cx="32" cy="32" r="16" fill="#8fcd7d" />}
    </svg>
  );
}
