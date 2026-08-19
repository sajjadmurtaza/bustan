"use client";

import { useLocale, useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import { PUBLIC_NAV } from "@/domains/marketing/public-copy";
import { parseLocale } from "@/i18n/config";
import { LanguageSwitcher } from "@/components/parent/language-switcher";
import { Link, usePathname } from "@/i18n/navigation";

const pill =
  "inline-flex min-h-11 items-center justify-center rounded-full px-4 text-sm font-extrabold leading-none";

function publicNavActive(path: string, href: string) {
  if (href === "/activities") {
    return path === "/activities" || path.startsWith("/activities/");
  }
  if (href === "/guides/screen-free-muslim-kids") {
    return path === href || path.startsWith("/guides/");
  }
  if (href === "/ramadan") {
    return path === "/ramadan" || path.startsWith("/ramadan/");
  }
  return path === href;
}

export function PublicHeader() {
  const locale = parseLocale(useLocale());
  const nav = PUBLIC_NAV[locale];
  const parentNav = useTranslations("parent.nav");
  const path = usePathname();
  const { ready, parent, child } = useApp();
  const signedIn = ready && Boolean(parent);
  const startLabel = child
    ? parentNav("startChildNamed", { name: child.nickname })
    : parentNav("startChild");
  const homeHref = signedIn ? (child ? "/parents/home" : "/onboarding") : "/parents";

  return (
    <header className="border-b border-[#e2d4b5] bg-[#fffaf0]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
        <Link
          href={signedIn ? homeHref : "/"}
          className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-emerald"
        >
          Bustan
        </Link>
        <nav className="flex flex-wrap items-center gap-2">
          <PublicPill
            href="/activities"
            label={nav.activities}
            active={publicNavActive(path, "/activities")}
          />
          <PublicPill
            href="/guides/screen-free-muslim-kids"
            label={nav.guides}
            active={publicNavActive(path, "/guides/screen-free-muslim-kids")}
          />
          <PublicPill
            href="/ramadan"
            label={nav.ramadan}
            active={publicNavActive(path, "/ramadan")}
          />
          <PublicPill
            href="/about"
            label={nav.about}
            active={publicNavActive(path, "/about")}
          />
          <Link href={homeHref} className={`${pill} bg-white text-navy`}>
            {signedIn ? parentNav("home") : nav.parents}
          </Link>
          {signedIn ? (
            <Link href="/child" className={`${pill} bg-emerald text-white`}>
              {startLabel}
            </Link>
          ) : null}
          <LanguageSwitcher className="w-auto" />
        </nav>
      </div>
    </header>
  );
}

function PublicPill({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${pill} ${
        active
          ? "bg-navy text-cream underline decoration-2 underline-offset-4"
          : "bg-white text-navy"
      }`}
    >
      {label}
    </Link>
  );
}
