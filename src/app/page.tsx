import Link from "next/link";
import { ArrowRight, Film } from "lucide-react";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="mx-auto w-full max-w-5xl text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex size-14 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
            <Film className="text-[var(--accent)]" size={26} />
          </div>
        </div>

        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-[var(--accent)]">
          Your personal screen diary
        </p>

        <Link
          href="/"
          className="text-5xl font-semibold tracking-tight transition hover:text-[var(--accent)] sm:text-6xl lg:text-7xl"
        >
          Cinema Diary
        </Link>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
          A quiet place for the films you watched, loved, remembered, or still
          want to discover.
        </p>

        <div className="mt-10 flex justify-center">
          <Link
            href="/movies"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-medium text-black transition hover:bg-[var(--accent-hover)]"
          >
            Browse collection
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
