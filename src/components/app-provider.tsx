"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { emptyStore } from "@/lib/store/migrate";
import { loadStore, localStorageAdapter, setStoreAdapter } from "@/lib/store/local-store";
import { parentSession } from "@/domains/settings/parent-session";
import type { Child, LocalStore, ParentAccount, SettingsState } from "@/lib/types";

type AppContextValue = {
  ready: boolean;
  store: LocalStore;
  refresh: () => void;
  parent: ParentAccount | null;
  child: Child | null;
  children: Child[];
  settings: SettingsState;
  parentUnlocked: boolean;
  unlockParent: () => void;
  lockParent: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);
const serverStore = emptyStore();
let snapshot: LocalStore = serverStore;
let snapshotRaw = "";

function readClientStore(): LocalStore {
  setStoreAdapter(localStorageAdapter);
  const next = loadStore();
  const raw = JSON.stringify(next);
  if (raw === snapshotRaw) return snapshot;
  snapshotRaw = raw;
  snapshot = next;
  return snapshot;
}

function subscribe(onChange: () => void) {
  const handler = () => onChange();
  window.addEventListener("storage", handler);
  window.addEventListener("bustan:update", handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("bustan:update", handler);
  };
}

const emptySubscribe = () => () => {};

/** True only after hydration so localStorage never leaks into SSR HTML. */
function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

function activeChild(store: LocalStore): Child | null {
  return (
    store.family.children.find((child) => child.id === store.family.activeChildId) ?? null
  );
}

function currentParent(store: LocalStore): ParentAccount | null {
  return store.auth.parent ?? null;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const store = useSyncExternalStore(subscribe, readClientStore, () => serverStore);
  const hydrated = useHydrated();
  const sessionUnlocked = useSyncExternalStore(
    parentSession.subscribe,
    parentSession.isUnlocked,
    () => true,
  );
  const parentUnlocked = hydrated ? sessionUnlocked : true;

  const refresh = useCallback(() => {
    snapshotRaw = "";
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("bustan:update"));
    }
  }, []);
  const unlockParent = useCallback(() => parentSession.unlock(), []);
  const lockParent = useCallback(() => parentSession.lock(), []);

  // Serve the empty snapshot until mount so SSR HTML matches the first client paint.
  const view = hydrated ? store : serverStore;

  const value = useMemo<AppContextValue>(
    () => ({
      ready: hydrated,
      store: view,
      refresh,
      parent: currentParent(view),
      child: activeChild(view),
      children: view.family.children,
      settings: view.settings,
      parentUnlocked,
      unlockParent,
      lockParent,
    }),
    [hydrated, view, refresh, parentUnlocked, unlockParent, lockParent],
  );

  const a11y = view.settings.accessibility;
  return (
    <AppContext.Provider value={value}>
      <div
        className={`${a11y.highContrast ? "high-contrast" : ""} ${
          a11y.textScale === "large" ? "text-large" : ""
        }`}
      >
        {children}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
