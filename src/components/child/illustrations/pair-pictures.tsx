import type { MatchFace, MatchPictureId } from "@/domains/child-play/match-pairs";

export function PairPicture({
  picture,
  face = "object",
  className = "h-16 w-16",
}: {
  picture: MatchPictureId;
  face?: MatchFace;
  className?: string;
}) {
  const shadow = face === "shadow";
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      {picture === "leaf" ? (
        <>
          <path
            d="M16 48 C28 12 68 16 64 40 C60 64 28 68 16 48 Z"
            fill={shadow ? "#1b2b4b" : "#3fa05c"}
          />
          <path
            d="M24 50 C40 28 56 36 58 44"
            fill="none"
            stroke={shadow ? "#0f1729" : "#2f6a32"}
            strokeWidth="3"
          />
        </>
      ) : null}
      {picture === "moon" ? (
        <>
          <circle cx="40" cy="40" r="22" fill={shadow ? "#1b2b4b" : "#ffe08a"} />
          <circle cx="50" cy="34" r="16" fill={shadow ? "#fff9ed" : "#9fd4f0"} />
        </>
      ) : null}
      {picture === "seed" ? (
        <ellipse cx="40" cy="44" rx="16" ry="22" fill={shadow ? "#1b2b4b" : "#7a4a28"} />
      ) : null}
      {picture === "sun" ? (
        <>
          <circle cx="40" cy="40" r="16" fill={shadow ? "#1b2b4b" : "#ffd84d"} />
          <path
            d="M40 10 V18 M40 62 V70 M10 40 H18 M62 40 H70 M18 18 L24 24 M56 56 L62 62 M62 18 L56 24 M24 56 L18 62"
            stroke={shadow ? "#1b2b4b" : "#ffa94d"}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      ) : null}
    </svg>
  );
}

export function CardBack({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <rect x="8" y="8" width="64" height="64" rx="16" fill="#1f8a6e" />
      <circle cx="40" cy="40" r="14" fill="#f4c95d" />
      <path d="M40 24 C44 32 52 36 40 48 C28 36 36 32 40 24 Z" fill="#3fa05c" />
    </svg>
  );
}
