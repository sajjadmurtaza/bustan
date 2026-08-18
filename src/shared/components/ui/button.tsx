import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "childLarge";

const styles: Record<Variant, string> = {
  primary: "min-h-12 rounded-full bg-emerald px-5 font-bold text-white",
  secondary: "min-h-12 rounded-full bg-[#fffaf0] px-5 font-semibold text-navy",
  childLarge: "min-h-16 rounded-full bg-emerald px-8 text-xl font-extrabold text-white",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={`${styles[variant]} ${className}`} {...props} />;
}
