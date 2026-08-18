import type { Metadata } from "next";
import type { ReactNode } from "react";
import { noindexMetadata } from "@/domains/marketing/seo-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return noindexMetadata(locale, "onboarding");
}

export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return children;
}
