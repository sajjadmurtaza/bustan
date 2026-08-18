"use client";

import { useTranslations } from "next-intl";
import {
  ChildActionStack,
  ChildPrimaryAction,
} from "@/components/child/play/child-primary-action";

export function ContinuePath({
  label,
  onClick,
}: {
  label?: string;
  onClick: () => void;
}) {
  const t = useTranslations("child.play");

  return (
    <ChildActionStack pin>
      <ChildPrimaryAction tone="clay" onClick={onClick}>
        {label ?? t("comeAlong")}
      </ChildPrimaryAction>
    </ChildActionStack>
  );
}
