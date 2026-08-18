"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/parent/language-switcher";
import { Link, usePathname } from "@/i18n/navigation";

const MAIN_LINKS = [
  { href: "/parents/home", key: "home" },
  { href: "/parents/now", key: "now" },
  { href: "/parents/activities", key: "library" },
  { href: "/parents/garden", key: "garden" },
] as const;

export function ParentShell({
  children,
  childName,
}: {
  children: React.ReactNode;
  childName?: string;
}) {
  const t = useTranslations("parent.nav");
  const path = usePathname();
  const onSettings = path === "/parents/settings";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4efe2] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <header className="border-b border-[#e2d4b5] bg-[#fffaf0]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
          <Link
            href="/parents/home"
            className="font-[family-name:var(--font-display)] text-xl font-extrabold text-emerald"
          >
            Bustan
          </Link>
          <nav className="hidden flex-wrap gap-2 lg:flex" aria-label={t("home")}>
            {MAIN_LINKS.map((link) => (
              <NavPill
                key={link.href}
                href={link.href}
                label={t(link.key)}
                active={path === link.href}
              />
            ))}
            <NavPill href="/parents/settings" label={t("settings")} active={onSettings} />
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            {!onSettings ? <LanguageSwitcher /> : null}
            {childName ? (
              <p className="text-sm text-navy/70">
                {t("activeChild", { name: childName })}
              </p>
            ) : null}
          </div>
          <div className="relative lg:hidden">
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {t("familyMenu")}
            </button>
            {menuOpen ? (
              <div className="absolute end-0 z-20 mt-2 w-64 rounded-2xl bg-white p-3 shadow-lg">
                <nav className="flex flex-col gap-2">
                  {MAIN_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-xl px-3 py-2 font-semibold"
                      onClick={() => setMenuOpen(false)}
                    >
                      {t(link.key)}
                    </Link>
                  ))}
                  <Link
                    href="/parents/settings"
                    className="rounded-xl px-3 py-2 font-semibold"
                    onClick={() => setMenuOpen(false)}
                  >
                    {t("settings")}
                  </Link>
                </nav>
                {!onSettings ? (
                  <div className="mt-3 border-t border-navy/10 pt-3">
                    <LanguageSwitcher className="w-full" />
                  </div>
                ) : null}
                {childName ? (
                  <p className="mt-3 text-sm text-navy/70">
                    {t("activeChild", { name: childName })}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}

function NavPill({
  href,
  label,
  active,
}: {
  href:
    | "/parents/home"
    | "/parents/now"
    | "/parents/activities"
    | "/parents/garden"
    | "/parents/settings";
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex h-11 items-center justify-center rounded-full px-4 text-sm font-semibold leading-none ${
        active ? "bg-navy text-cream" : "bg-white text-navy"
      }`}
    >
      {label}
    </Link>
  );
}
