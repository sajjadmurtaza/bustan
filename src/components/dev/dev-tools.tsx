"use client";

import { usePathname } from "@/i18n/navigation";
import { isDevQaEnabled } from "@/lib/dev/qa-tools";
import { DevQaPanel } from "@/components/dev/qa-panel";

export function DevTools() {
  const path = usePathname();
  if (!isDevQaEnabled()) return null;
  if (path.includes("/child")) return null;
  return <DevQaPanel />;
}
