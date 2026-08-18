import type { HTMLAttributes } from "react";
import { RTL_LOCALES, type SupportedLocale } from "@/i18n/config";

/** Isolates a string that should not inherit the page direction. */
export function MixedText({
  lang,
  children,
  className,
  ...rest
}: {
  lang: SupportedLocale | "en";
  children: React.ReactNode;
} & HTMLAttributes<HTMLSpanElement>) {
  const dir = RTL_LOCALES.includes(lang as SupportedLocale) ? "rtl" : "ltr";
  return (
    <span lang={lang} dir={dir} className={className} {...rest}>
      {children}
    </span>
  );
}
