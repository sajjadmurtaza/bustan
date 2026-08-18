"use client";

import Link from "next/link";
import { Button } from "@/shared/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f4efe2] px-6 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
        Something went wrong
      </h1>
      <p className="mt-2 text-navy/70">You can try again, or return home.</p>
      <div className="mt-6 flex gap-3">
        <Button type="button" onClick={reset}>
          Try again
        </Button>
        <Link
          href="/"
          className="min-h-12 rounded-full bg-[#fffaf0] px-5 py-3 font-semibold"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
