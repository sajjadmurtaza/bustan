import type { ButtonHTMLAttributes, ReactNode } from "react";
import { parentAction } from "@/shared/design/tokens";

const VARIANTS = {
  primary: parentAction.primary,
  navy: parentAction.navy,
  secondary: parentAction.secondary,
  quiet: parentAction.quiet,
} as const;

export type ParentButtonVariant = keyof typeof VARIANTS;

export function ParentButton({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ParentButtonVariant;
  children: ReactNode;
}) {
  return (
    <button
      type={props.type ?? "button"}
      className={`${VARIANTS[variant]} ${className ?? ""}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
