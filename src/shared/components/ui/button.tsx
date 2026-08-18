import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "childLarge";

const styles: Record<Variant, string> = {
  primary:
    "inline-flex min-h-12 items-center justify-center rounded-full bg-emerald px-5 font-bold leading-none text-white",
  secondary:
    "inline-flex min-h-12 items-center justify-center rounded-full bg-[#fffaf0] px-5 font-semibold leading-none text-navy",
  childLarge:
    "inline-flex min-h-16 items-center justify-center rounded-full bg-emerald px-8 text-xl font-extrabold leading-none text-white",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={`${styles[variant]} ${className}`} {...props} />;
}
