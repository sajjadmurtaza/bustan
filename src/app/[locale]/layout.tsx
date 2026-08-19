import type { Metadata, Viewport } from "next";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AppProvider } from "@/components/app-provider";
import { DevTools } from "@/components/dev/dev-tools";
import { buildMetadata } from "@/domains/marketing/seo-metadata";
import { bodyFont, displayFont, scriptFont } from "@/i18n/fonts";
import { LocaleSync } from "@/i18n/locale-sync";
import { htmlLang, localeDirection, parseLocale } from "@/i18n/config";
import { routing } from "@/i18n/routing";
import "../globals.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, "");
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const script = scriptFont(locale);
  const dir = localeDirection(locale);
  const lang = htmlLang(parseLocale(locale));

  return (
    <html
      lang={lang}
      dir={dir}
      className={`${displayFont.variable} ${bodyFont.variable} ${script?.variable ?? ""} h-full antialiased`}
    >
      <body className="min-h-full bg-cream font-sans text-navy">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <AppProvider>
            <LocaleSync />
            {children}
            <DevTools />
          </AppProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
