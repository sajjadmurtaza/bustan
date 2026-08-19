import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SeoJsonLd } from "@/components/seo/json-ld";
import { PublicHeader } from "@/components/public/public-header";
import { SiteFooter } from "@/components/parent/site-footer";
import { localePath } from "@/domains/marketing/seo";
import { parseLocale } from "@/i18n/config";
import { parentAction } from "@/shared/design/tokens";

export function PublicFrame({
  locale,
  rest,
  topic,
  description,
  children,
}: {
  locale: string;
  rest: string;
  topic?: string;
  description?: string;
  children: ReactNode;
}) {
  const lang = parseLocale(locale);
  return (
    <div className="min-h-screen bg-[#f4efe2] text-navy">
      <SeoJsonLd
        pathname={localePath(lang, rest)}
        topic={topic}
        description={description}
      />
      <PublicHeader />
      <main className="mx-auto max-w-5xl px-4 py-8 pb-16">{children}</main>
      <SiteFooter />
    </div>
  );
}

export async function PublicCrumbs({
  items,
}: {
  items: { href: string; label: string }[];
}) {
  const t = await getTranslations("common");
  return (
    <nav aria-label={t("breadcrumb")} className="text-sm text-navy/70">
      <ol className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <li key={`${item.href}-${index}`} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden>/</span> : null}
            {index === items.length - 1 ? (
              <span className="text-navy">{item.label}</span>
            ) : (
              <Link href={item.href} className="underline-offset-4 hover:underline">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function TryCta({ href, label }: { href: string; label: string }) {
  return (
    <p className="mt-8">
      <Link href={href} className={parentAction.primary}>
        {label}
      </Link>
    </p>
  );
}
