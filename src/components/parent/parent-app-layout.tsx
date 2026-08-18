"use client";

import type { ReactNode } from "react";
import { ParentShell } from "@/components/parent/parent-shell";
import { usePathname } from "@/i18n/navigation";

export function ParentAppLayout({ children }: { children: ReactNode }) {
  const path = usePathname();
  if (path === "/parents") return children;
  return <ParentShell>{children}</ParentShell>;
}
