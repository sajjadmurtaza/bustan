"use client";

import { useTranslations } from "next-intl";
import {
  ChildActionStack,
  ChildPrimaryAction,
} from "@/components/child/play/child-primary-action";

export function MissingEntity({
  title,
  detail,
  homeHref = "/child",
  homeLabel,
  secondaryHref,
  secondaryLabel,
}: {
  title?: string;
  detail?: string;
  homeHref?: string;
  homeLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  const t = useTranslations("common.errors");
  return (
    <div className="mx-auto max-w-lg px-4 py-10 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold break-words">
        {title ?? t("notFoundTitle")}
      </h1>
      <p className="mt-3 text-lg text-navy/75 break-words">
        {detail ?? t("missingMission")}
      </p>
      <ChildActionStack>
        <ChildPrimaryAction href={homeHref}>
          {homeLabel ?? t("goHome")}
        </ChildPrimaryAction>
        {secondaryHref && secondaryLabel && (
          <ChildPrimaryAction href={secondaryHref} tone="cream" size="secondary">
            {secondaryLabel}
          </ChildPrimaryAction>
        )}
      </ChildActionStack>
    </div>
  );
}
