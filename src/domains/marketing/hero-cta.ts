export type HeroCtaKind = "start_family" | "start_child";

/** One primary marketing CTA. Header already owns “For Parents”. */
export function heroCtaKind(hasActiveChild: boolean): HeroCtaKind {
  return hasActiveChild ? "start_child" : "start_family";
}
