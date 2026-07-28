import Link from "next/link";
import { Clock3, Film, Star } from "lucide-react";
import type { Movie } from "@/generated/prisma/client";

type MovieCardProps = {
  movie: Movie;
};

const statusLabels = {
  WANT_TO_WATCH: "Want to watch",
  NOT_FINISHED: "Not finished",
  WATCHED: "Watched",
};

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition duration-300 hover:-translate-y-1 hover:border-[#4b4030] hover:shadow-2xl hover:shadow-black/30">
      <Link href={`/movies/${movie.id}`} className="block">
        <div className="flex aspect-[3/2] items-center justify-center bg-[var(--surface-light)]">
          {movie.posterPath ? (
            <img
              src={movie.posterPath}
              alt={`Poster for ${movie.title}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <Film
              size={50}
              className="text-[var(--text-secondary)] transition group-hover:text-[var(--accent)]"
            />
          )}
        </div>

        <div className="p-5">
          <div className="mt-4 flex items-center gap-1 text-[var(--accent)]">
            <span className="inline-flex rounded-full border border-[#5d4827] bg-[#241d12] px-3 py-1 text-xs font-medium text-[var(--accent)]">
              {statusLabels[movie.status]}
            </span>
            {movie.timesWatched > 0 && (
              <span className="text-sm font-medium">
                {movie.timesWatched === 1
                  ? "1 time"
                  : `${movie.timesWatched} times`}
              </span>
            )}
          </div>

          <h2 className="mt-4 line-clamp-2 text-xl font-semibold transition group-hover:text-[var(--accent)]">
            {movie.title}
          </h2>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
            {movie.releaseYear !== null && <span>{movie.releaseYear}</span>}

            {movie.durationMinutes !== null && (
              <span className="flex items-center gap-1">
                <Clock3 size={15} />
                {movie.durationMinutes} min
              </span>
            )}
          </div>

          {movie.rating !== null && (
            <div className="mt-4 flex items-center gap-1 text-[var(--accent)]">
              <Star size={15} fill="currentColor" />
              <span className="text-sm font-medium">{movie.rating}/5</span>
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
