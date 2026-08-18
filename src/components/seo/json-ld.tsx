import { jsonLd } from "@/domains/marketing/seo";

export function SeoJsonLd({
  pathname,
  topic,
  description,
}: {
  pathname: string;
  topic?: string;
  description?: string;
}) {
  return (
    <script
      id="seo-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd(pathname, topic, description)),
      }}
    />
  );
}
