import Link from "next/link";
import { ArrowLeft, Clock3, Film, Star } from "lucide-react";
import { notFound } from "next/navigation";
import { getMovieById } from "@/db/movies";

type MovieDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const statusLabels = {
  WANT_TO_WATCH: "Want to watch",
  NOT_FINISHED: "Not finished",
  WATCHED: "Watched",
};

export default async function MovieDetailsPage({
  params,
}: MovieDetailsPageProps) {
  const { id } = await params;
  const movieId = Number(id);

  if (!Number.isInteger(movieId)) {
    notFound();
  }

  const movie = await getMovieById(movieId);

  if (!movie) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-12">
      <Link
        href="/movies"
        className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
      >
        <ArrowLeft size={17} />
        Back to collection
      </Link>

      <article className="grid overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] md:grid-cols-[320px_1fr]">
        <div className="flex min-h-96 items-center justify-center bg-[var(--surface-light)]">
          {movie.posterPath ? (
            <img
              src={movie.posterPath}
              alt={`Poster for ${movie.title}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <Film size={64} className="text-[var(--text-secondary)]" />
          )}
        </div>

        <div className="p-7 sm:p-10">
          <span className="inline-flex rounded-full border border-[#5d4827] bg-[#241d12] px-3 py-1 text-xs font-medium text-[var(--accent)]">
            {statusLabels[movie.status]}
          </span>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            {movie.title}
          </h1>

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-[var(--text-secondary)]">
            {movie.releaseYear !== null && <span>{movie.releaseYear}</span>}

            {movie.durationMinutes !== null && (
              <span className="flex items-center gap-1">
                <Clock3 size={16} />
                {movie.durationMinutes} minutes
              </span>
            )}

            {movie.rating !== null && (
              <span className="flex items-center gap-1 text-[var(--accent)]">
                <Star size={16} fill="currentColor" />
                {movie.rating}/5
              </span>
            )}
          </div>

          <dl className="mt-8 grid gap-5 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
            {movie.director && (
              <div>
                <dt className="text-sm text-[var(--text-secondary)]">
                  Director
                </dt>
                <dd className="mt-1">{movie.director}</dd>
              </div>
            )}

            {movie.cast && (
              <div>
                <dt className="text-sm text-[var(--text-secondary)]">Cast</dt>
                <dd className="mt-1">{movie.cast}</dd>
              </div>
            )}

            {movie.genres.length > 0 && (
              <div>
                <dt className="text-sm text-[var(--text-secondary)]">Genres</dt>

                <dd className="mt-2 flex flex-wrap gap-2">
                  {movie.genres.map((movieGenre) => (
                    <span
                      key={movieGenre.genre}
                      className="rounded-full border border-[var(--border)] px-3 py-1 text-sm"
                    >
                      {movieGenre.genre
                        .replaceAll("_", " ")
                        .toLowerCase()
                        .replace(/\b\w/g, (letter) => letter.toUpperCase())}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>

          {movie.notes && (
            <section className="mt-8 border-t border-[var(--border)] pt-8">
              <h2 className="text-lg font-semibold text-[var(--accent)]">
                Personal notes
              </h2>

              <p className="mt-3 whitespace-pre-wrap leading-7 text-[var(--text-secondary)]">
                {movie.notes}
              </p>
            </section>
          )}
        </div>
      </article>
    </main>
  );
}
