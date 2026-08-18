import { loadStore, updateStore } from "@/lib/store/local-store";
import type { ProgressState } from "@/lib/types";

export const progressRepository = {
  get(): ProgressState {
    return loadStore().progress;
  },
  save(progress: ProgressState) {
    updateStore((store) => ({ ...store, progress }));
  },
};
