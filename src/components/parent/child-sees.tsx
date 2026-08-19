import { useTranslations } from "next-intl";

export function ChildSees({ title }: { title: string }) {
  const t = useTranslations("parent.mission");
  if (!title) return null;
  return (
    <p className="mt-2 text-navy/80">
      <span className="font-semibold">{t("childSees")}:</span> “{title}”
    </p>
  );
}
