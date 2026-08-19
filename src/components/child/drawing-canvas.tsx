"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { canvasHasInk } from "@/domains/reflection/canvas-ink";

const COLORS = ["#1b2b4b", "#1f8a6e", "#e07a3d", "#f4c95d"] as const;
const DEFAULT_COLOR = COLORS[0];
const CANVAS_W = 400;
const CANVAS_H = 280;

export function DrawingCanvas({
  canvasRef,
  initialDataUrl,
  onChange,
}: {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  initialDataUrl?: string;
  onChange?: (drawingDataUrl: string | undefined) => void;
}) {
  const t = useTranslations("child.reflect");
  const [color, setColor] = useState<string>(DEFAULT_COLOR);
  const [erasing, setErasing] = useState(false);
  const [hasInk, setHasInk] = useState(false);
  const history = useRef<ImageData[]>([]);
  const restored = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !initialDataUrl || restored.current) return;
    restored.current = true;
    const image = new Image();
    image.onload = () => {
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      setHasInk(true);
    };
    image.src = initialDataUrl;
  }, [canvasRef, initialDataUrl]);

  function context() {
    return canvasRef.current?.getContext("2d", { willReadFrequently: true }) ?? null;
  }

  function snapshot() {
    const canvas = canvasRef.current;
    const ctx = context();
    if (!canvas || !ctx) return;
    history.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (history.current.length > 24) history.current.shift();
  }

  function paintAt(event: React.PointerEvent<HTMLCanvasElement>, mode: "start" | "move") {
    const ctx = context();
    if (!ctx) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * CANVAS_W;
    const y = ((event.clientY - rect.top) / rect.height) * CANVAS_H;
    if (mode === "start") {
      snapshot();
      ctx.beginPath();
      ctx.moveTo(x, y);
      return;
    }
    ctx.lineTo(x, y);
    ctx.strokeStyle = erasing ? "#ffffff" : color;
    ctx.lineWidth = erasing ? 22 : 12;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
    setHasInk(true);
  }

  function undo() {
    const canvas = canvasRef.current;
    const ctx = context();
    const previous = history.current.pop();
    if (!canvas || !ctx || !previous) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.putImageData(previous, 0, 0);
    setHasInk(previous.data.some((value) => value !== 0));
    saveDraft();
  }

  function clear() {
    const canvas = canvasRef.current;
    const ctx = context();
    if (!canvas || !ctx) return;
    snapshot();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasInk(false);
    onChange?.(undefined);
  }

  function saveDraft() {
    const canvas = canvasRef.current;
    if (!canvas || !canvasHasInk(canvas)) {
      onChange?.(undefined);
      return;
    }
    onChange?.(canvas.toDataURL());
  }

  return (
    <div>
      <div className="relative mx-auto w-full max-w-md">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="aspect-[10/7] h-auto min-h-[13rem] w-full touch-none rounded-[1.6rem] bg-white shadow-[0_10px_24px_rgba(27,43,75,0.06)]"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            paintAt(event, "start");
          }}
          onPointerMove={(event) => {
            if (event.buttons !== 1) return;
            paintAt(event, "move");
          }}
          onPointerUp={saveDraft}
          aria-label={t("drawPlaceholder")}
        />
        {!hasInk ? (
          <p className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center text-[length:var(--child-min)] font-extrabold text-navy/35">
            {t("drawPlaceholder")}
          </p>
        ) : null}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {COLORS.map((item) => (
          <button
            key={item}
            type="button"
            aria-label={t("color", { hex: item })}
            onClick={() => {
              setColor(item);
              setErasing(false);
            }}
            className="min-h-14 min-w-14 rounded-full border border-navy/10"
            style={{
              background: item,
              outline: color === item && !erasing ? "4px solid #1b2b4b" : "",
            }}
          />
        ))}
        <button
          type="button"
          className="min-h-14 rounded-full bg-white px-5 text-lg font-extrabold"
          onClick={() => setErasing(true)}
        >
          {t("erase")}
        </button>
        <button
          type="button"
          className="min-h-14 rounded-full bg-white px-5 text-lg font-extrabold"
          onClick={undo}
        >
          {t("undo")}
        </button>
        <button
          type="button"
          className="min-h-14 rounded-full bg-white px-5 text-lg font-extrabold"
          onClick={clear}
        >
          {t("clear")}
        </button>
      </div>
    </div>
  );
}
