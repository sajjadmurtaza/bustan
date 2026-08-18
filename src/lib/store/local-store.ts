import type { LocalStore, StoreAdapter } from "@/lib/types";
import { emptyStore, migrateStore } from "@/lib/store/migrate";
import { logger } from "@/shared/lib/logger";

const KEY = "bustan.local.v1";

const memory = new Map<string, string>();

export const memoryAdapter: StoreAdapter = {
  get: () => memory.get(KEY) ?? null,
  set: (value) => {
    memory.set(KEY, value);
  },
  clear: () => {
    memory.delete(KEY);
  },
};

export const localStorageAdapter: StoreAdapter = {
  get: () => {
    if (typeof localStorage === "undefined") return null;
    return localStorage.getItem(KEY);
  },
  set: (value) => {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(KEY, value);
  },
  clear: () => {
    if (typeof localStorage === "undefined") return;
    localStorage.removeItem(KEY);
  },
};

let adapter: StoreAdapter =
  typeof localStorage === "undefined" ? memoryAdapter : localStorageAdapter;

export function setStoreAdapter(next: StoreAdapter) {
  adapter = next;
}

export function resetMemoryStore() {
  memory.clear();
  adapter = memoryAdapter;
}

export function loadStore(): LocalStore {
  const raw = adapter.get();
  if (!raw) {
    const fresh = emptyStore();
    adapter.set(JSON.stringify(fresh));
    return structuredClone(fresh);
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    const migrated = migrateStore(parsed);
    adapter.set(JSON.stringify(migrated));
    return structuredClone(migrated);
  } catch {
    const fresh = emptyStore();
    adapter.set(JSON.stringify(fresh));
    return structuredClone(fresh);
  }
}

export function saveStore(store: LocalStore) {
  const next: LocalStore = { ...store, schemaVersion: store.schemaVersion || 2 };
  try {
    adapter.set(JSON.stringify(next));
  } catch {
    logger.warn("Storage write failed; keeping the last in-memory snapshot.");
    return;
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("bustan:update"));
  }
}

export function updateStore(updater: (store: LocalStore) => LocalStore): LocalStore {
  const next = updater(loadStore());
  saveStore(next);
  return loadStore();
}
