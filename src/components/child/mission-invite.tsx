"use client";

import type { ComponentProps } from "react";
import { Character } from "@/components/characters/character";
import { CategoryIcon } from "@/components/child/icons/category-icon";
import { ChildPrimaryAction } from "@/components/child/play/child-primary-action";
import { Link } from "@/i18n/navigation";
import type { CategoryId, CharacterId } from "@/lib/types";

export function MissionInvite({
  title,
  categoryId,
  character,
  actionLabel,
  departing = false,
  onClick,
  href,
}: {
  title: string;
  categoryId: CategoryId;
  character: CharacterId;
  actionLabel: string;
  departing?: boolean;
  onClick?: () => void;
  href?: ComponentProps<typeof Link>["href"];
}) {
  return (
    <div className="w-full min-w-0 rounded-[1.6rem] bg-[#fff9ed] p-5 shadow-[0_10px_24px_rgba(27,43,75,0.12)]">
      <div className="flex flex-col items-center text-center">
        <CategoryIcon id={categoryId} size={128} label={title} />
        <h2
          dir="auto"
          className="mt-3 font-[family-name:var(--font-display)] text-[length:var(--child-title)] font-extrabold leading-tight text-balance"
        >
          {title}
        </h2>
        <Character
          id={character}
          state={departing ? "point" : "encourage"}
          size={104}
          showName={false}
        />
      </div>
      <div className="mt-2">
        <ChildPrimaryAction href={href} onClick={onClick} pulseOnce arrivalGuard>
          {actionLabel}
        </ChildPrimaryAction>
      </div>
    </div>
  );
}
