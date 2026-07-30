import Link from "next/link";
import { Plus } from "lucide-react";
import MovieCard from "@/components/MovieCard";
import { getMovies } from "@/db/movies";

export default async function MoviesPage() {
  const movies = await getMovies();

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-6 py-12">
      <header className="mb-10 flex flex-col gap-6 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/"
            className="mb-2 inline-block text-sm uppercase tracking-[0.25em] text-[var(--accent)] transition hover:text-[var(--accent-hover)]"
          >
            Cinema Diary
          </Link>

          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            My Collection
          </h1>

          <p className="mt-3 text-[var(--text-secondary)]">
            Every film has a story and sometimes a memory attached to it.
          </p>
        </div>

        <Link
          href="/movies/new"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 font-medium text-black transition hover:bg-[var(--accent-hover)]"
        >
          <Plus size={18} />
          Add movie
        </Link>
      </header>

      {movies.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-6 py-20 text-center">
          <h2 className="text-xl font-medium">
            Your collection is still empty
          </h2>

          <p className="mx-auto mt-3 max-w-md text-[var(--text-secondary)]">
            Add the first film you watched or one you would like to see later.
          </p>
        </section>
      ) : (
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </section>
      )}
    </main>
  );
}
