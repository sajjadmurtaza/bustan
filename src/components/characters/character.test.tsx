import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import common from "@/i18n/locales/en/common.json";
import { AppProvider } from "@/components/app-provider";
import { Character } from "./character";

describe("Character semantics", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT =
      true;
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
  });

  afterEach(() => {
    act(() => root.unmount());
    host.remove();
  });

  it("keeps a decorative loading character out of keyboard and accessibility trees", async () => {
    await act(async () => {
      root.render(
        <NextIntlClientProvider locale="en" messages={{ common }}>
          <AppProvider>
            <Character id="misk" decorative showName={false} />
          </AppProvider>
        </NextIntlClientProvider>,
      );
    });

    expect(host.querySelector("button")).toBeNull();
    expect(host.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it("describes a non-action character without exposing a dead button", async () => {
    await act(async () => {
      root.render(
        <NextIntlClientProvider locale="en" messages={{ common }}>
          <AppProvider>
            <Character id="noor" showName={false} />
          </AppProvider>
        </NextIntlClientProvider>,
      );
    });

    expect(host.querySelector("button")).toBeNull();
    expect(host.querySelector('[role="img"]')?.getAttribute("aria-label")).toContain(
      "Noor",
    );
  });
});
