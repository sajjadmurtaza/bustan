import { createId, hashSecret } from "@/lib/ids";
import { authRepository } from "@/repositories/auth-repository";
import type { ParentAccount } from "@/lib/types";

export const authService = {
  currentParent(): ParentAccount | null {
    const auth = authRepository.get();
    if (!auth.parent || auth.sessionParentId !== auth.parent.id) return null;
    return auth.parent;
  },
  signUp(email: string, password: string): ParentAccount {
    const trimmed = email.trim().toLowerCase();
    if (!trimmed.includes("@") || password.length < 6) {
      throw new Error(
        "Please use a valid email and a password of at least 6 characters.",
      );
    }
    const existing = authRepository.get().parent;
    if (existing) {
      throw new Error("A parent account already exists on this device.");
    }
    const parent: ParentAccount = {
      id: createId("parent"),
      email: trimmed,
      passwordHash: hashSecret(password),
    };
    authRepository.save({ parent, sessionParentId: parent.id });
    return parent;
  },
  login(email: string, password: string): ParentAccount {
    const auth = authRepository.get();
    if (!auth.parent) throw new Error("No parent account found on this device.");
    const matches =
      auth.parent.email === email.trim().toLowerCase() &&
      auth.parent.passwordHash === hashSecret(password);
    if (!matches) throw new Error("Email or password did not match.");
    authRepository.save({ ...auth, sessionParentId: auth.parent.id });
    return auth.parent;
  },
  logout() {
    const auth = authRepository.get();
    authRepository.save({ ...auth, sessionParentId: null });
  },
};
