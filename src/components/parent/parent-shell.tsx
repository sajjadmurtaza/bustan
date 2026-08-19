"use client";

import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { useApp } from "@/components/app-provider";
import { ParentGateModal } from "@/components/parent-gate-modal";
import { LanguageSwitcher } from "@/components/parent/language-switcher";
import { ListMark, type ListMarkKind } from "@/components/parent/list-picture";
import { SiteFooter } from "@/components/parent/site-footer";
import { familyService } from "@/domains/family/family-service";
import {
  PARENT_NAV,
  parentMoreNav,
  parentMoreSectionActive,
  parentNavActive,
  parentPrimaryNav,
} from "@/domains/parent/navigation";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

export function ParentShell({ children }: { children: ReactNode }) {
  const t = useTranslations("parent.nav");
  const path = usePathname();
  const router = useRouter();
  const {
    ready,
    parentUnlocked,
    unlockParent,
    child,
    children: kids,
    refresh,
  } = useApp();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreActive = moreOpen || parentMoreSectionActive(path);
  const locked = ready && !parentUnlocked;
  const startLabel = child
    ? t("startChildNamed", { name: child.nickname })
    : t("startChild");

  return (
    <div className="min-h-screen bg-[#f4efe2] pb-24 pt-[env(safe-area-inset-top)] lg:pb-[env(safe-area-inset-bottom)]">
      <header className="border-b border-[#e2d4b5] bg-[#fffaf0]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 md:flex-row md:flex-wrap md:items-center md:justify-between">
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
          <div className="flex w-full min-w-0 flex-col gap-2 md:w-auto md:flex-row md:items-center">
            {kids.length > 0 ? (
              <label className="flex w-full min-w-0 items-center gap-2 rounded-2xl bg-white px-3 py-2 text-sm md:w-auto md:rounded-full md:py-1.5">
                <span className="shrink-0 font-semibold text-navy/70">
                  {t("activeChildLabel")}
                </span>
                <select
                  aria-label={t("activeChildLabel")}
                  value={child?.id ?? ""}
                  onChange={(event) => {
                    familyService.setActive(event.target.value);
                    refresh();
                  }}
                  className="min-w-0 flex-1 bg-transparent text-base font-extrabold text-navy md:max-w-36 md:text-sm"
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
            <LanguageSwitcher className="w-full md:w-auto" />
            <Link
              href="/child"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-emerald px-4 text-center text-sm font-extrabold leading-none text-white shadow-sm md:w-auto"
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
          {parentPrimaryNav().map((item) => {
            const active = !moreActive && parentNavActive(path, item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMoreOpen(false)}
                className={`flex min-h-12 flex-col items-center justify-center rounded-2xl text-[0.7rem] font-extrabold ${
                  active
                    ? "bg-navy text-cream underline decoration-2 underline-offset-4"
                    : "text-navy"
                }`}
              >
                {t(item.id)}
              </Link>
            );
          })}
          <button
            type="button"
            className={`flex min-h-12 flex-col items-center justify-center rounded-2xl text-[0.7rem] font-extrabold ${
              moreActive
                ? "bg-navy text-cream underline decoration-2 underline-offset-4"
                : "text-navy"
            }`}
            aria-expanded={moreOpen}
            aria-current={moreActive && !moreOpen ? "page" : undefined}
            onClick={() => setMoreOpen((open) => !open)}
          >
            {t("more")}
          </button>
        </div>
        {moreOpen ? (
          <div className="space-y-2 border-t border-[#e2d4b5] px-4 py-3">
            {parentMoreNav().map((item) => {
              const active = parentNavActive(path, item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2 font-extrabold ${
                    active ? "bg-navy text-cream" : "bg-white text-navy"
                  }`}
                  onClick={() => setMoreOpen(false)}
                >
                  <ListMark kind={item.id as ListMarkKind} />
                  {t(item.id)}
                </Link>
              );
            })}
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
