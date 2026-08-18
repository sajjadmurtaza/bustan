"use client";

import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { useApp } from "@/components/app-provider";
import { ParentGateModal } from "@/components/parent-gate-modal";
import { LanguageSwitcher } from "@/components/parent/language-switcher";
import { SiteFooter } from "@/components/parent/site-footer";
import { familyService } from "@/domains/family/family-service";
import {
  PARENT_NAV,
  parentMoreNav,
  parentNavActive,
  parentPrimaryNav,
} from "@/domains/parent/navigation";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

export function ParentShell({ children }: { children: ReactNode }) {
  const t = useTranslations("parent.nav");
  const path = usePathname();
  const router = useRouter();
  const { ready, parentUnlocked, unlockParent, child, children: kids, refresh } = useApp();
  const [moreOpen, setMoreOpen] = useState(false);
  const locked = ready && !parentUnlocked;
  const startLabel = child
    ? t("startChildNamed", { name: child.nickname })
    : t("startChild");

  return (
    <div className="min-h-screen bg-[#f4efe2] pb-24 pt-[env(safe-area-inset-top)] lg:pb-[env(safe-area-inset-bottom)]">
      <header className="border-b border-[#e2d4b5] bg-[#fffaf0]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link
            href="/parents/home"
            className="font-[family-name:var(--font-display)] text-xl font-extrabold text-emerald"
          >
            Bustan
          </Link>
          <nav
            className="hidden flex-wrap items-center gap-1 md:flex"
            aria-label={t("menu")}
          >
            {PARENT_NAV.map((item) => (
              <NavPill
                key={item.id}
                href={item.href}
                label={t(item.id)}
                active={parentNavActive(path, item.href)}
              />
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-2">
            {kids.length > 0 ? (
              <label className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm">
                <span className="font-semibold text-navy/70">
                  {t("activeChildLabel")}
                </span>
                <select
                  aria-label={t("switchChild")}
                  value={child?.id ?? ""}
                  onChange={(event) => {
                    familyService.setActive(event.target.value);
                    refresh();
                  }}
                  className="max-w-36 bg-transparent font-extrabold text-navy"
                >
                  {kids.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.nickname}
                      {t("childAge", { age: item.age })}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <Link
              href="/child"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-emerald px-4 text-sm font-extrabold leading-none text-white shadow-sm"
            >
              {startLabel}
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      <SiteFooter />
      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e2d4b5] bg-[#fffaf0] pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label={t("menu")}
      >
        <div className="grid grid-cols-5 gap-1 px-2 py-2">
          {parentPrimaryNav().map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={parentNavActive(path, item.href) ? "page" : undefined}
              className={`flex min-h-12 flex-col items-center justify-center rounded-2xl text-[0.7rem] font-extrabold ${
                parentNavActive(path, item.href)
                  ? "bg-navy text-cream underline decoration-2 underline-offset-4"
                  : "text-navy"
              }`}
            >
              {t(item.id)}
            </Link>
          ))}
          <button
            type="button"
            className={`flex min-h-12 flex-col items-center justify-center rounded-2xl text-[0.7rem] font-extrabold ${
              moreOpen ? "bg-navy text-cream" : "text-navy"
            }`}
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen((open) => !open)}
          >
            {t("more")}
          </button>
        </div>
        {moreOpen ? (
          <div className="space-y-2 border-t border-[#e2d4b5] px-4 py-3">
            {parentMoreNav().map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="block rounded-xl bg-white px-3 py-2 font-extrabold"
                onClick={() => setMoreOpen(false)}
              >
                {t(item.id)}
              </Link>
            ))}
            <p className="text-xs font-semibold uppercase tracking-wide text-navy/50">
              {t("familyMenu")}
            </p>
            <LanguageSwitcher className="w-full" />
            <Link
              href="/child"
              className="block rounded-full bg-emerald px-3 py-3 text-center font-extrabold text-white"
              onClick={() => setMoreOpen(false)}
            >
              {startLabel}
            </Link>
          </div>
        ) : null}
      </nav>
      <ParentGateModal
        open={locked}
        onClose={() => router.push("/child")}
        onSuccess={unlockParent}
      />
    </div>
  );
}

function NavPill({
  href,
  label,
  active,
}: {
  href: (typeof PARENT_NAV)[number]["href"];
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`inline-flex h-11 items-center justify-center rounded-full px-3 text-sm font-extrabold leading-none md:px-4 ${
        active
          ? "bg-navy text-cream underline decoration-2 underline-offset-4"
          : "bg-white text-navy"
      }`}
    >
      {label}
    </Link>
  );
}
