import { beforeEach, describe, expect, it } from "vitest";
import { resetMemoryStore } from "@/lib/store/local-store";
import { authService } from "./auth-service";

describe("authService", () => {
  beforeEach(() => {
    resetMemoryStore();
  });

  it("creates a local parent session and rejects a second signup", () => {
    const parent = authService.signUp("Parent@Example.com", "secret1");
    expect(parent.email).toBe("parent@example.com");
    expect(authService.currentParent()?.id).toBe(parent.id);
    expect(() => authService.signUp("other@example.com", "secret1")).toThrow(
      /already exists/,
    );
  });

  it("logs in with the same email and password", () => {
    authService.signUp("parent@example.com", "secret1");
    authService.logout();
    expect(authService.currentParent()?.email).toBe("parent@example.com");
    const parent = authService.login("parent@example.com", "secret1");
    expect(parent.email).toBe("parent@example.com");
    expect(() => authService.login("parent@example.com", "wrong")).toThrow(
      /did not match/,
    );
  });
});
