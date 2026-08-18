import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#9fd4ea] px-6 text-center">
      <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-navy">
        Misk flew the wrong way!
      </p>
      <p className="mt-3 text-xl text-navy/80">Let&apos;s go back home.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/child"
          className="min-h-14 rounded-full bg-emerald px-6 text-lg font-bold text-white"
        >
          Go home
        </Link>
        <Link
          href="/"
          className="min-h-14 rounded-full bg-[#fffaf0] px-6 text-lg font-bold"
        >
          Bustan
        </Link>
      </div>
    </div>
  );
}
