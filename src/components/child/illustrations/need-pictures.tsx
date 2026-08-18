export function SeedPicture({ className = "h-28 w-28" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <ellipse cx="60" cy="68" rx="34" ry="22" fill="#6b3b1f" />
      <ellipse cx="52" cy="62" rx="10" ry="6" fill="#8a5330" />
      <path d="M60 46 C62 38 70 34 74 40" fill="none" stroke="#3fa05c" strokeWidth="4" />
    </svg>
  );
}

export function WaterPicture({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <path d="M30 42 H72 L66 86 H36 Z" fill="#6ec4e0" />
      <path d="M70 36 H96 L88 48 H70 Z" fill="#2f6fed" />
      <rect x="28" y="34" width="46" height="12" rx="4" fill="#2f6fed" />
      <circle cx="50" cy="104" r="5" fill="#59c7f2" />
      <circle cx="66" cy="110" r="4" fill="#59c7f2" />
      <circle cx="80" cy="100" r="5" fill="#59c7f2" />
    </svg>
  );
}

export function SoilPicture({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <path d="M34 48 H86 L78 96 H42 Z" fill="#c9844a" />
      <ellipse cx="60" cy="50" rx="28" ry="10" fill="#7a4a28" />
      <path d="M24 88 Q44 68 52 88" fill="#5f3a1d" />
      <circle cx="70" cy="58" r="5" fill="#5a3318" />
    </svg>
  );
}

export function SunPicture({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <circle cx="60" cy="60" r="22" fill="#ffd84d" />
      <g stroke="#ffa94d" strokeWidth="5" strokeLinecap="round">
        <path d="M60 16 V28" />
        <path d="M60 92 V104" />
        <path d="M16 60 H28" />
        <path d="M92 60 H104" />
        <path d="M30 30 L38 38" />
        <path d="M82 82 L90 90" />
        <path d="M90 30 L82 38" />
        <path d="M38 82 L30 90" />
      </g>
    </svg>
  );
}
