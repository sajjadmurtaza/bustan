import Link from "next/link";

export function MissingEntity({
  title,
  detail,
  homeHref = "/child",
  homeLabel = "Go home",
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  detail: string;
  homeHref?: string;
  homeLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="mx-auto max-w-lg px-4 py-10 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold break-words">
        {title}
      </h1>
      <p className="mt-3 text-lg text-navy/75 break-words">{detail}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href={homeHref}
          className="inline-flex min-h-14 items-center rounded-full bg-emerald px-6 text-lg font-bold text-white"
        >
          {homeLabel}
        </Link>
        {secondaryHref && secondaryLabel && (
          <Link
            href={secondaryHref}
            className="inline-flex min-h-14 items-center rounded-full bg-white px-6 text-lg font-bold"
          >
            {secondaryLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
