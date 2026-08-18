"use client";

import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { LivingWorld } from "@/components/world/living-world";
import { CATEGORY_META } from "@/lib/types";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";
import { ACTIVITIES } from "@/domains/activities/seed";

export default function HomePage() {
  const reduce = useReducedMotion();
  const samples = ACTIVITIES.filter((a) =>
    ["nature-grow-bean", "build-cardboard-bridge", "deen-kindness-jar"].includes(a.id),
  );

  return (
    <div className="bg-cream text-navy">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <p className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-emerald">
          Bustan
        </p>
        <Link
          href="/parents"
          className="min-h-12 rounded-full bg-white px-5 py-2 font-semibold shadow"
        >
          For Parents
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald">
              A living garden for growing children
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight sm:text-6xl">
              Grow Curious. Grow Capable. Grow With Deen.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-navy/80">
              Short real-world missions that help Muslim children think, create, explore,
              move, build practical skills, and develop beautiful character.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/parents"
                className="min-h-14 rounded-full bg-emerald px-6 py-3 text-lg font-bold text-white"
              >
                Start Today&apos;s Adventure
              </Link>
              <Link
                href="/parents"
                className="min-h-14 rounded-full bg-white px-6 py-3 text-lg font-bold shadow"
              >
                For Parents
              </Link>
            </div>
          </div>
          <LivingWorld compact gardenLevel={reduce ? 0 : 2} />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
            Less passive watching. More real doing.
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-navy/75">
            Children learn through movement, conversation, building, exploring, helping,
            and creating — not endless videos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
          One small adventure every day
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {samples.map((activity) => (
            <article key={activity.id} className="rounded-3xl bg-white p-5 shadow">
              <p className="text-sm text-emerald">
                {CATEGORY_META[activity.categoryId].label}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold">
                {activity.title}
              </h3>
              <p className="mt-2 text-navy/70">{activity.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-navy py-16 text-cream">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
            Develop the whole child
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_IDS.map((id) => (
              <div key={id} className="rounded-3xl bg-white/10 p-5">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold">
                  {CATEGORY_META[id].label}
                </h3>
                <p className="mt-2 text-cream/80">{CATEGORY_META[id].place}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
          Rooted in Islamic character
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-navy/75">
          Gratitude, patience, kindness, responsibility, cleanliness, honesty, and love of
          learning are woven into ordinary days — not stuck on as decoration.
        </p>
      </section>

      <section className="bg-emerald py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
            Built for real life
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-white/90">
            About 5 minutes online, then a real activity, then an optional reflection. The
            website is meant to send children back into the world.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
          Your child&apos;s garden grows with them
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-navy/75">
          Small steps grow into something beautiful. Missed days never reset progress.
        </p>
        <div className="mt-6">
          <LivingWorld gardenLevel={3} />
        </div>
      </section>
    </div>
  );
}
