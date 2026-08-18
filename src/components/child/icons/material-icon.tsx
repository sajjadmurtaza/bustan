const KINDS: Record<string, readonly string[]> = {
  spoon: [
    "spoon",
    "löffel",
    "cuill",
    "cuchar",
    "スプーン",
    "ملعق",
    "چمچ",
    "चम्मच",
    "চামচ",
    "kaşık",
    "sendok",
  ],
  box: [
    "cardboard",
    "box",
    "karton",
    "carton",
    "cartón",
    "schachtel",
    "ダンボール",
    "箱",
    "كرتون",
    "گتا",
    "डिब्बा",
    "বাক্স",
    "kutu",
    "kotak",
  ],
  tape: [
    "tape",
    "klebe",
    "ruban",
    "cinta",
    "テープ",
    "شريط",
    "ٹیپ",
    "टेप",
    "টেপ",
    "bant",
    "selotip",
  ],
  water: ["water", "wasser", "eau", "agua", "水", "ماء", "پانی", "पानी", "পানি"],
  soil: [
    "soil",
    "dirt",
    "erde",
    "terre",
    "tierra",
    "土",
    "تراب",
    "مٹی",
    "मिट्टी",
    "মাটি",
    "toprak",
    "tanah",
  ],
  seed: [
    "bean",
    "seed",
    "bohne",
    "haricot",
    "frijol",
    "豆",
    "فول",
    "پھلی",
    "बीन",
    "বিন",
    "fasulye",
    "kacang",
    "samen",
  ],
  cloth: [
    "cloth",
    "towel",
    "tuch",
    "tissu",
    "tela",
    "serviette",
    "布",
    "قماش",
    "كپڑ",
    "कपड़ा",
    "কাপড়",
    "bez",
    "kain",
  ],
};

function materialKind(name: string): keyof typeof KINDS | "thing" {
  const key = name.toLowerCase();
  const words = key.split(/[\s,/]+/);
  if (key === "su" || key === "air" || words.includes("su") || words.includes("air")) {
    return "water";
  }
  for (const [kind, needles] of Object.entries(KINDS)) {
    if (needles.some((needle) => key.includes(needle))) {
      return kind as keyof typeof KINDS;
    }
  }
  return "thing";
}

export function MaterialIcon({ name }: { name: string }) {
  const kind = materialKind(name);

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
