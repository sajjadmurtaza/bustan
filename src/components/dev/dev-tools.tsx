"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "@/i18n/navigation";
import { isDevQaEnabled } from "@/lib/dev/qa-tools";
import { DevQaPanel } from "@/components/dev/qa-panel";

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export function DevTools() {
  const mounted = useMounted();
  const path = usePathname();
  if (!mounted || !isDevQaEnabled()) return null;
  if (path.includes("/child")) return null;
  return <DevQaPanel />;
}
