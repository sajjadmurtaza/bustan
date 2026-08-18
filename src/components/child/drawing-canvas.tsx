"use client";

import { useRef, useState } from "react";

const COLORS = ["#1b2b4b", "#1f8a6e", "#e07a3d", "#c45c7a", "#f4c95d"] as const;
const DEFAULT_COLOR = COLORS[0];

export function DrawingCanvas({
  canvasRef,
}: {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}) {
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
        width={360}
        height={220}
        className="w-full touch-none rounded-[1.4rem] bg-white"
        onPointerDown={(e) => {
          const context = ctx();
          if (!context) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          snapshot();
          const rect = e.currentTarget.getBoundingClientRect();
          context.beginPath();
          context.moveTo(
            ((e.clientX - rect.left) / rect.width) * 360,
            ((e.clientY - rect.top) / rect.height) * 220,
          );
        }}
        onPointerMove={(e) => {
          if (e.buttons !== 1) return;
          const context = ctx();
          if (!context) return;
          const rect = e.currentTarget.getBoundingClientRect();
          context.lineTo(
            ((e.clientX - rect.left) / rect.width) * 360,
            ((e.clientY - rect.top) / rect.height) * 220,
          );
          context.strokeStyle = erasing ? "#ffffff" : color;
          context.lineWidth = erasing ? 16 : 6;
          context.lineCap = "round";
          context.stroke();
        }}
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {COLORS.map((item) => (
          <button
            key={item}
            type="button"
            aria-label={`Color ${item}`}
            onClick={() => {
              setColor(item);
              setErasing(false);
            }}
            className="min-h-12 min-w-12 rounded-full"
            style={{
              background: item,
              outline: color === item && !erasing ? "3px solid #1b2b4b" : "",
            }}
          />
        ))}
        <button
          type="button"
          className="min-h-12 rounded-full bg-white px-4"
          onClick={() => setErasing(true)}
        >
          Erase
        </button>
        <button
          type="button"
          className="min-h-12 rounded-full bg-white px-4"
          onClick={() => {
            const canvas = canvasRef.current;
            const context = ctx();
            const last = history.current.pop();
            if (canvas && context && last) context.putImageData(last, 0, 0);
          }}
        >
          Undo
        </button>
        <button
          type="button"
          className="min-h-12 rounded-full bg-white px-4"
          onClick={() => ctx()?.clearRect(0, 0, 360, 220)}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
