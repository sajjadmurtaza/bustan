import { useEffect } from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { parentSession } from "@/domains/settings/parent-session";
import { AppProvider, useApp } from "./app-provider";

function ChildLockProbe() {
  const { lockParent, unlockParent } = useApp();
  useEffect(() => {
    lockParent();
  }, [lockParent]);
  return (
    <button type="button" onClick={unlockParent}>
      unlock
    </button>
  );
}

describe("AppProvider parent session", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT =
      true;
    sessionStorage.clear();
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    host.remove();
    sessionStorage.clear();
  });

  it("does not lock again after Parents unlocks while Child Mode is still mounted", async () => {
    await act(async () => {
      root.render(
        <AppProvider>
          <ChildLockProbe />
        </AppProvider>,
      );
    });

    expect(parentSession.isUnlocked()).toBe(false);

    await act(async () => {
      host.querySelector("button")?.click();
    });

    expect(parentSession.isUnlocked()).toBe(true);
  });
});
