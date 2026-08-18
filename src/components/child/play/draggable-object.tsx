"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motion as motionTokens, zIndex } from "@/shared/design/tokens";

const spring = motionTokens.spring.lift;
const wiggleTween = {
  type: "tween" as const,
  duration: motionTokens.duration.wiggle,
};

export function DraggableObject({
  label,
  dragging,
  selected,
  liftOnce,
  wiggle,
  placed,
  x,
  y,
  onPointerDown,
  onClick,
  children,
}: {
  label: string;
  dragging: boolean;
  selected: boolean;
  liftOnce: boolean;
  wiggle: boolean;
  placed: boolean;
  x: number;
  y: number;
  onPointerDown: (event: React.PointerEvent) => void;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="button"
      aria-label={label}
      aria-grabbed={dragging || selected}
      disabled={placed}
      onPointerDown={onPointerDown}
      onClick={onClick}
      className={`relative touch-none disabled:pointer-events-none ${
        dragging || selected ? "rounded-[1.6rem] ring-4 ring-[#ffd84d]" : ""
      }`}
      style={{ zIndex: dragging ? zIndex.dragged : selected ? 8 : 1 }}
      animate={{
        x,
        y,
        scale: reduce ? 1 : dragging || selected || liftOnce ? 1.12 : 1,
        filter:
          dragging || selected
            ? "drop-shadow(0 18px 14px rgba(27,43,75,0.32))"
            : "drop-shadow(0 6px 4px rgba(27,43,75,0.12))",
      }}
      transition={
        dragging
          ? { x: { duration: 0 }, y: { duration: 0 }, scale: spring, filter: spring }
          : spring
      }
    >
      <motion.span
        className="block"
        animate={reduce ? undefined : { rotate: wiggle ? [0, -8, 8, -4, 0] : 0 }}
        transition={wiggleTween}
      >
        {children}
      </motion.span>
    </motion.button>
  );
}
