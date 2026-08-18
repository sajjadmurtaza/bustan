import { loadStore, updateStore } from "@/lib/store/local-store";
import type { FamilyState } from "@/lib/types";

export const familyRepository = {
  get(): FamilyState {
    return loadStore().family;
  },
  save(family: FamilyState) {
    updateStore((store) => ({ ...store, family }));
  },
};
