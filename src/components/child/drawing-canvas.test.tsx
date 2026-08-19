import { act } from "react";
import { createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import child from "@/i18n/locales/en/child.json";
import { DrawingCanvas } from "./drawing-canvas";

describe("DrawingCanvas draft restoration", () => {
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
    vi.unstubAllGlobals();
  });

  it("loads the persisted image once and does not replay later saved snapshots", async () => {
    const loadedSources: string[] = [];
    class FakeImage {
      onload: (() => void) | null = null;
      set src(value: string) {
        loadedSources.push(value);
      }
    }
    vi.stubGlobal("Image", FakeImage);
    const canvasRef = createRef<HTMLCanvasElement>();
    const render = (initialDataUrl: string) => (
      <NextIntlClientProvider locale="en" messages={{ child }}>
        <DrawingCanvas canvasRef={canvasRef} initialDataUrl={initialDataUrl} />
      </NextIntlClientProvider>
    );

    await act(async () => root.render(render("data:image/png;base64,restored")));
    await act(async () => root.render(render("data:image/png;base64,newer")));

    expect(loadedSources).toEqual(["data:image/png;base64,restored"]);
  });
});
