import { loadStore, updateStore } from "@/lib/store/local-store";
import type { AuthState } from "@/lib/types";

export const authRepository = {
  get(): AuthState {
    return loadStore().auth;
  },
  save(auth: AuthState) {
    updateStore((store) => ({ ...store, auth }));
  },
};
