"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import { motion as motionTokens, zIndex } from "@/shared/design/tokens";
import { dragCursor, isLifted, type DragState } from "@/domains/child-play/play-drag";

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
  dragState = "idle",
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
  dragState?: DragState;
  onPointerDown: (event: React.PointerEvent) => void;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const reduce = useSafeReducedMotion();
  const lifted = dragging || selected || isLifted(dragState);

  return (
    <motion.button
      type="button"
      aria-label={label}
      aria-grabbed={lifted}
      data-drag-state={dragState}
      disabled={placed}
      onPointerDown={onPointerDown}
      onClick={onClick}
      className={`relative touch-none disabled:pointer-events-none ${
        lifted ? "rounded-[1.6rem] ring-4 ring-[#ffd84d]" : ""
      }`}
      style={{
        zIndex: dragging ? zIndex.dragged : selected ? 8 : 1,
        cursor: dragCursor(dragState),
      }}
      animate={{
        x,
        y: reduce ? y : lifted && !dragging ? y - 6 : y,
        scale: reduce ? 1 : lifted || liftOnce ? 1.1 : 1,
        rotate: reduce ? 0 : dragging ? 3 : 0,
        filter:
          lifted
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
