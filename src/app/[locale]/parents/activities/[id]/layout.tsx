import type { Metadata } from "next";
import type { ReactNode } from "react";
import { noindexMetadata } from "@/domains/marketing/seo-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  return noindexMetadata(locale, `parents/activities/${id}`);
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
