import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { updateMovieAction } from "@/actions/movie-actions";
import MovieForm from "@/components/MovieForm";
import { getMovieById } from "@/db/movies";
import type { MovieFormInitialValues } from "@/types/movie-form";

type EditMoviePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditMoviePage({ params }: EditMoviePageProps) {
  const { id } = await params;
  const movieId = Number(id);

  if (!Number.isInteger(movieId)) {
    notFound();
  }

  const movie = await getMovieById(movieId);

  if (!movie) {
    notFound();
  }

  const initialValues: MovieFormInitialValues = {
    title: movie.title,
    director: movie.director,
    cast: movie.cast,
    releaseYear: movie.releaseYear,
    durationMinutes: movie.durationMinutes,
    genres: movie.genres.map((movieGenre) => movieGenre.genre),
    status: movie.status,
    timesWatched: movie.timesWatched,
    rating: movie.rating,
    notes: movie.notes,
    posterPath: movie.posterPath,
  };

  const updateAction = updateMovieAction.bind(null, movie.id);
  //bind film Id with the update action

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-10 sm:py-12">
      <Link
        href={`/movies/${movie.id}`}
        className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
      >
        <ArrowLeft size={17} />
        Back to movie
      </Link>

      <header className="mt-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
          Edit entry
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Edit {movie.title}
        </h1>

        <p className="mt-4 text-[var(--text-secondary)]">
          Update the information stored in your cinema diary.
        </p>
      </header>

      <div className="mt-10">
        <MovieForm
          action={updateAction}
          initialValues={initialValues}
          submitLabel="Save changes"
          pendingLabel="Saving changes..."
          cancelHref={`/movies/${movie.id}`}
        />
      </div>
    </main>
  );
}
