"use client";

import Link from "next/link";
import { routes } from "@/config/routes";

export default function ChildErrorPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#9fd4ea] px-6 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        Misk lost the trail.
      </h1>
      <p className="mt-3 text-xl">Let&apos;s go home.</p>
      <Link
        href={routes.childHome}
        className="mt-8 min-h-14 rounded-full bg-emerald px-6 text-lg font-bold text-white"
      >
        Return home
      </Link>
    </div>
  );
}
