import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ChildShell } from "@/components/child/child-shell";
import { noindexMetadata } from "@/domains/marketing/seo-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return noindexMetadata(locale, "child");
}

export default function ChildLayout({ children }: { children: ReactNode }) {
  return <ChildShell>{children}</ChildShell>;
}
