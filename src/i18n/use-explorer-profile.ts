"use client";

import { useApp } from "@/components/app-provider";
import {
  explorerProfile,
  type ExplorerProfile,
} from "@/domains/child-play/explorer-band";

export function useExplorerProfile(): ExplorerProfile {
  const { child } = useApp();
  return explorerProfile(child?.age ?? 7);
}
