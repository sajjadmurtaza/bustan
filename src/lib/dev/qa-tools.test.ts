import { beforeEach, describe, expect, it } from "vitest";
import { emptyStore } from "@/lib/store/migrate";
import {
  loadStore,
  resetMemoryStore,
  saveStore,
  setStoreAdapter,
  memoryAdapter,
} from "@/lib/store/local-store";
import { loadQaProfile, resetGardenProgress } from "./qa-tools";

describe("QA tools", () => {
  beforeEach(() => {
    resetMemoryStore();
    setStoreAdapter(memoryAdapter);
  });

  it("loads a known profile into the store", () => {
    loadQaProfile("E");
    const store = loadStore();
    expect(store.family.children[0]?.nickname).toBe("Lina");
    expect(store.progress.missions.child_qa_5?.missionStatus).toBe("digital_demo");
  });

  it("can clear garden completions without dropping the family", () => {
    loadQaProfile("C");
    resetGardenProgress();
    const store = loadStore();
    expect(store.family.children).toHaveLength(1);
    expect(store.progress.completions).toEqual([]);
  });

  it("starts from a writable empty store in memory", () => {
    saveStore(emptyStore());
    expect(loadStore().family.children).toEqual([]);
  });
});
