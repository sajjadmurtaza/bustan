import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ParentAppLayout } from "@/components/parent/parent-app-layout";
import { buildMetadata } from "@/domains/marketing/seo-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, "parents");
}

export default function ParentsLayout({ children }: { children: ReactNode }) {
  return <ParentAppLayout>{children}</ParentAppLayout>;
}
