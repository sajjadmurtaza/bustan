"use client";

import { useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import { familyService } from "@/domains/family/family-service";

export function ChildSwitcher() {
  const t = useTranslations("parent.nav");
  const { child, children: kids, refresh } = useApp();
  if (!child) return null;
  if (kids.length < 2) {
    return (
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
        {child.nickname}
      </h1>
    );
  }
  return (
    <label className="flex min-w-0 items-center gap-1">
      <span className="sr-only">{t("switchChild")}</span>
      <select
        value={child.id}
        onChange={(event) => {
          familyService.setActive(event.target.value);
          refresh();
        }}
        className="max-w-[12rem] appearance-none bg-transparent font-[family-name:var(--font-display)] text-3xl font-extrabold"
      >
        {kids.map((item) => (
          <option key={item.id} value={item.id}>
            {item.nickname}
          </option>
        ))}
      </select>
      <span aria-hidden className="text-xl text-navy/45">
        ▾
      </span>
    </label>
  );
}
