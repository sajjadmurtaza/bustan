export const PARENT_NAV_IDS = [
  "home",
  "now",
  "library",
  "garden",
  "settings",
  "help",
] as const;

export type ParentNavId = (typeof PARENT_NAV_IDS)[number];

export type ParentNavItem = {
  id: ParentNavId;
  href:
    | "/parents/home"
    | "/parents/now"
    | "/parents/activities"
    | "/parents/garden"
    | "/parents/settings"
    | "/parents/help";
  mobilePrimary: boolean;
};

export const PARENT_NAV: readonly ParentNavItem[] = [
  { id: "home", href: "/parents/home", mobilePrimary: true },
  { id: "now", href: "/parents/now", mobilePrimary: true },
  { id: "library", href: "/parents/activities", mobilePrimary: true },
  { id: "garden", href: "/parents/garden", mobilePrimary: true },
  { id: "settings", href: "/parents/settings", mobilePrimary: false },
  { id: "help", href: "/parents/help", mobilePrimary: false },
] as const;

export function parentNavActive(path: string, href: ParentNavItem["href"]): boolean {
  if (href === "/parents/home") return path === "/parents/home";
  if (href === "/parents/activities") {
    return path === "/parents/activities" || path.startsWith("/parents/activities/");
  }
  return path === href || path.startsWith(`${href}/`);
}

export function parentPrimaryNav(): ParentNavItem[] {
  return PARENT_NAV.filter((item) => item.mobilePrimary);
}

export function parentMoreNav(): ParentNavItem[] {
  return PARENT_NAV.filter((item) => !item.mobilePrimary);
}

export function parentMoreSectionActive(path: string): boolean {
  return parentMoreNav().some((item) => parentNavActive(path, item.href));
}
