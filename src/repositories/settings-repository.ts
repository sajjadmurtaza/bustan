import { loadStore, updateStore } from "@/lib/store/local-store";
import type { SettingsState } from "@/lib/types";

export const settingsRepository = {
  get(): SettingsState {
    return loadStore().settings;
  },
  save(settings: SettingsState) {
    updateStore((store) => ({ ...store, settings }));
  },
};
