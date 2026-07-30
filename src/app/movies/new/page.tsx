import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import MovieForm from "@/components/MovieForm";

export default function NewMoviePage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-10 sm:py-12">
      <Link
        href="/movies"
        className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
      >
        <ArrowLeft size={17} />
        Back to collection
      </Link>

      <header className="mt-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
          New entry
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Add a movie
        </h1>

        <p className="mt-4 text-[var(--text-secondary)]">
          Add a movie to your personal cinema diary.
        </p>
      </header>

      <div className="mt-10">
        <MovieForm cancelHref="/movies"  />
      </div>
    </main>
  );
}