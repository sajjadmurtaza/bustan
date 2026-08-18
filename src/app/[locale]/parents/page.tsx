import { SeoJsonLd } from "@/components/seo/json-ld";
import { localePath } from "@/domains/marketing/seo";
import { parseLocale } from "@/i18n/config";
import { ParentsAuthPage } from "./parents-auth-page";

type PageProps = { params: Promise<{ locale: string }> };

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  return (
    <>
      <SeoJsonLd pathname={localePath(parseLocale(locale), "parents")} />
      <ParentsAuthPage />
    </>
  );
}
