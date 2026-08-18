"use client";

import { DevQaPanel } from "@/components/dev/qa-panel";

export function DevTools() {
  if (process.env.NODE_ENV !== "development") return null;
  return <DevQaPanel />;
}
