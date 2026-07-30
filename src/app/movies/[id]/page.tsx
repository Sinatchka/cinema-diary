import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Film,
  Pencil,
  Star,
} from "lucide-react";

import { getMovieById } from "@/db/movies";
import { formatGenre } from "@/utils/formatGenre";

import { deleteMovieAction } from "@/actions/movie-actions";
import DeleteMovieButton from "@/components/DeleteMovieButton";

type MovieDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const statusLabels = {
  WANT_TO_WATCH: "Want to watch",
  NOT_FINISHED: "Not finished",
  WATCHED: "Watched",
};

export default async function MovieDetailPage({
  params,
}: MovieDetailPageProps) {
  const { id } = await params;
  const movieId = Number(id);

  if (!Number.isInteger(movieId)) {
    notFound();
  }

  const movie = await getMovieById(movieId);

  if (!movie) {
    notFound();
  }

  const deleteAction = deleteMovieAction.bind(null, movie.id);
  /*
    This turns: deleteMovieAction(movieId)  
    into a new function where the ID is already fixed
  */

  return (
    <main className="min-h-screen bg-[var(--background)]">
      <div className="mx-auto w-full max-w-6xl px-6 py-10 sm:py-12">
        <Link
          href="/movies"
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
        >
          <ArrowLeft size={17} />
          Back to collection
        </Link>

        <article className="mt-8">
          <header className="flex flex-col gap-6 border-b border-[var(--border)] pb-8 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <span className="inline-flex rounded-full border border-[#5d4827] bg-[#241d12] px-3 py-1 text-xs font-medium text-[var(--accent)]">
                {statusLabels[movie.status]}
              </span>

              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                {movie.title}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[var(--text-secondary)]">
                {movie.releaseYear !== null && (
                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {movie.releaseYear}
                  </span>
                )}

                {movie.durationMinutes !== null && (
                  <span className="flex items-center gap-2">
                    <Clock3 size={16} />
                    {movie.durationMinutes} minutes
                  </span>
                )}

                {movie.rating !== null && (
                  <span className="flex items-center gap-2 text-[var(--accent)]">
                    <Star size={16} fill="currentColor" />
                    {movie.rating}/5
                  </span>
                )}

                {movie.timesWatched > 0 && (
                  <span>
                    Watched{" "}
                    {movie.timesWatched === 1
                      ? "1 time"
                      : `${movie.timesWatched} times`}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/movies/${movie.id}/edit`}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[var(--accent-hover)]"
              >
                <Pencil size={16} />
                Edit
              </Link>

              <DeleteMovieButton action={deleteAction} />
            </div>
          </header>

          <div className="mt-10 grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-14">
            <section>
              <div className="flex aspect-[2/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-light)]">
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
            </section>

            <div>
              <section>
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                  Movie information
                </h2>

                <dl className="mt-5 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {movie.director && (
                    <div className="grid gap-2 py-5 sm:grid-cols-[160px_1fr]">
                      <dt className="text-sm text-[var(--text-secondary)]">
                        Director
                      </dt>

                      <dd className="text-[var(--text-primary)]">
                        {movie.director}
                      </dd>
                    </div>
                  )}

                  {movie.cast && (
                    <div className="grid gap-2 py-5 sm:grid-cols-[160px_1fr]">
                      <dt className="text-sm text-[var(--text-secondary)]">
                        Cast
                      </dt>

                      <dd className="leading-7 text-[var(--text-primary)]">
                        {movie.cast}
                      </dd>
                    </div>
                  )}

                  {movie.genres.length > 0 && (
                    <div className="grid gap-3 py-5 sm:grid-cols-[160px_1fr]">
                      <dt className="text-sm text-[var(--text-secondary)]">
                        Genres
                      </dt>

                      <dd className="flex flex-wrap gap-2">
                        {movie.genres.map((movieGenre) => (
                          <span
                            key={movieGenre.genre}
                            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-sm text-[var(--text-primary)]"
                          >
                            {formatGenre(movieGenre.genre)}
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}

                  {movie.releaseYear !== null && (
                    <div className="grid gap-2 py-5 sm:grid-cols-[160px_1fr]">
                      <dt className="text-sm text-[var(--text-secondary)]">
                        Release year
                      </dt>

                      <dd className="text-[var(--text-primary)]">
                        {movie.releaseYear}
                      </dd>
                    </div>
                  )}

                  {movie.durationMinutes !== null && (
                    <div className="grid gap-2 py-5 sm:grid-cols-[160px_1fr]">
                      <dt className="text-sm text-[var(--text-secondary)]">
                        Duration
                      </dt>

                      <dd className="text-[var(--text-primary)]">
                        {movie.durationMinutes} minutes
                      </dd>
                    </div>
                  )}

                  {movie.rating !== null && (
                    <div className="grid gap-2 py-5 sm:grid-cols-[160px_1fr]">
                      <dt className="text-sm text-[var(--text-secondary)]">
                        My Rating
                      </dt>

                      <dd className="flex items-center gap-2 text-[var(--accent)]">
                        <Star size={16} fill="currentColor" />
                        {movie.rating}/5
                      </dd>
                    </div>
                  )}

                  <div className="grid gap-2 py-5 sm:grid-cols-[160px_1fr]">
                    <dt className="text-sm text-[var(--text-secondary)]">
                      Status
                    </dt>

                    <dd className="text-[var(--text-primary)]">
                      {statusLabels[movie.status]}
                    </dd>
                  </div>

                  {movie.timesWatched > 0 && (
                    <div className="grid gap-2 py-5 sm:grid-cols-[160px_1fr]">
                      <dt className="text-sm text-[var(--text-secondary)]">
                        Times watched
                      </dt>

                      <dd className="text-[var(--text-primary)]">
                        {movie.timesWatched}
                      </dd>
                    </div>
                  )}
                </dl>
              </section>

              {movie.notes && (
                <section className="mt-10">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                    Personal notes
                  </h2>

                  <div className="mt-4 border-l-2 border-[var(--accent)] pl-5">
                    <p className="whitespace-pre-wrap leading-8 text-[var(--text-secondary)]">
                      {movie.notes}
                    </p>
                  </div>
                </section>
              )}
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
