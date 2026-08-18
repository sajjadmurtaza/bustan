"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/parents/home", label: "Home" },
  { href: "/parents/now", label: "Right now" },
  { href: "/parents/activities", label: "Library" },
  { href: "/parents/garden", label: "Garden" },
  { href: "/parents/settings", label: "Settings" },
];

export function ParentShell({
  children,
  childName,
}: {
  children: React.ReactNode;
  childName?: string;
}) {
  const path = usePathname();
  return (
    <div className="min-h-screen bg-[#f4efe2] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <header className="border-b border-[#e2d4b5] bg-[#fffaf0]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Link
            href="/parents/home"
            className="font-[family-name:var(--font-display)] text-xl font-extrabold text-emerald"
          >
            Bustan
          </Link>
          <nav className="flex flex-wrap gap-2">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold ${
                  path === link.href ? "bg-navy text-cream" : "bg-white text-navy"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {childName && <p className="text-sm text-navy/70">Active child: {childName}</p>}
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
