"use client";

import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

const COLORS = [
  "#1b2b4b",
  "#1f8a6e",
  "#e07a3d",
  "#c45c7a",
  "#f4c95d",
  "#6ec4e0",
  "#7a4a28",
  "#ffffff",
] as const;
const DEFAULT_COLOR = COLORS[0];

export function DrawingCanvas({
  canvasRef,
}: {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}) {
  const t = useTranslations("child.reflect");
  const [color, setColor] = useState<string>(DEFAULT_COLOR);
  const [erasing, setErasing] = useState(false);
  const history = useRef<ImageData[]>([]);

  function ctx() {
    return canvasRef.current?.getContext("2d") ?? null;
  }

  function snapshot() {
    const canvas = canvasRef.current;
    const context = ctx();
    if (!canvas || !context) return;
    history.current.push(context.getImageData(0, 0, canvas.width, canvas.height));
  }

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={400}
        height={280}
        className="w-full touch-none rounded-[1.6rem] bg-white"
        onPointerDown={(e) => {
          const context = ctx();
          if (!context) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          snapshot();
          const rect = e.currentTarget.getBoundingClientRect();
          context.beginPath();
          context.moveTo(
            ((e.clientX - rect.left) / rect.width) * 400,
            ((e.clientY - rect.top) / rect.height) * 280,
          );
        }}
        onPointerMove={(e) => {
          if (e.buttons !== 1) return;
          const context = ctx();
          if (!context) return;
          const rect = e.currentTarget.getBoundingClientRect();
          context.lineTo(
            ((e.clientX - rect.left) / rect.width) * 400,
            ((e.clientY - rect.top) / rect.height) * 280,
          );
          context.strokeStyle = erasing ? "#ffffff" : color;
          context.lineWidth = erasing ? 22 : 12;
          context.lineCap = "round";
          context.stroke();
        }}
      />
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
          onClick={() => {
            const canvas = canvasRef.current;
            const context = ctx();
            const last = history.current.pop();
            if (canvas && context && last) context.putImageData(last, 0, 0);
          }}
        >
          {t("undo")}
        </button>
      </div>
    </div>
  );
}
