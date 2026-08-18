"use client";

import { useTranslations } from "next-intl";
import { ChildPrimaryAction } from "@/components/child/play/child-primary-action";

export default function ChildErrorPage() {
  const t = useTranslations("common.errors");
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#9fd4ea] px-6 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {t("childTrailTitle")}
      </h1>
      <p className="mt-3 text-xl">{t("childTrailBody")}</p>
      <div className="mx-auto mt-8 w-full max-w-md">
        <ChildPrimaryAction href="/child">{t("tryAgain")}</ChildPrimaryAction>
      </div>
    </div>
  );
}
