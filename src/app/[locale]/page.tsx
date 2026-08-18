import type { Metadata } from "next";
import { HomePage } from "./home-page";
import { SeoJsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/domains/marketing/seo-metadata";
import { localePath } from "@/domains/marketing/seo";
import { parseLocale } from "@/i18n/config";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, "");
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  return (
    <>
      <SeoJsonLd pathname={localePath(parseLocale(locale))} />
      <HomePage />
    </>
  );
}
