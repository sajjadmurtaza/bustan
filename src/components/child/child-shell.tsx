"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/components/app-provider";
import { ParentGateModal } from "@/components/parent-gate-modal";

export function ChildLoading({ message = "Finding the path…" }: { message?: string }) {
  return (
    <ChildShell>
      <p className="text-xl">{message}</p>
    </ChildShell>
  );
}

export function ChildShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { unlockParent } = useApp();
  const [gate, setGate] = useState(false);

  return (
    <div className="min-h-screen bg-[#eaf6ee] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <header className="flex items-center justify-between px-4 py-3 ps-[max(1rem,env(safe-area-inset-left))] pe-[max(1rem,env(safe-area-inset-right))]">
        <Link
          href="/child"
          className="min-h-12 rounded-full bg-[#fffaf0] px-5 py-2 text-lg font-bold shadow-sm"
        >
          Home
        </Link>
        <button
          type="button"
          className="min-h-12 rounded-full bg-navy px-5 py-2 font-semibold text-cream"
          onClick={() => setGate(true)}
        >
          Parents
        </button>
      </header>
      <main className="px-4 pb-12">{children}</main>
      <ParentGateModal
        open={gate}
        onClose={() => setGate(false)}
        onSuccess={() => {
          unlockParent();
          setGate(false);
          router.push("/parents/home");
        }}
      />
    </div>
  );
}
