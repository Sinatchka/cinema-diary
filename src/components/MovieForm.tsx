"use client";

import { useActionState, useState } from "react";
//useActionState connects Client to Server Action
import { useFormStatus } from "react-dom";
//tells wether form is currently being submitted
import Link from "next/link";

import { createMovieAction } from "@/actions/movie-actions";
import { Genre, MovieStatus } from "@/generated/prisma/enums";
import { formatGenre } from "@/utils/formatGenre";

import type { MovieFormState } from "@/types/movie-form-state";
//describes the object returned from Server Action
import type { MovieFormProps } from "@/types/movie-form";

const initialState: MovieFormState = {};
// means no validation errors not messages

const statusLabels = {
  WANT_TO_WATCH: "Want to watch",
  NOT_FINISHED: "Not finished",
  WATCHED: "Watched",
};

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors) {
    return null;
  }

  return (
    <div className="mt-2 space-y-1">
      {errors.map((error) => (
        //react needs a key when rendering a list
        <p key={error} className="text-sm text-red-400">
          {error}
        </p>
      ))}
    </div>
  );
}

type SubmitButtonProps = {
  submitLabel: string;
  pendingLabel: string;
};

function SubmitButton({ submitLabel, pendingLabel }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-xl bg-[var(--accent)] px-5 py-3 font-semibold text-black transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? pendingLabel : submitLabel}
    </button>
  );
}

export default function MovieForm({
  action = createMovieAction,
  initialValues,
  submitLabel = "Add movie",
  pendingLabel = "Saving movie..",
  cancelHref,
}: MovieFormProps) {
  const [state, formAction] = useActionState(action, initialState);

  const [selectedGenres, setSelectedGenres] = useState<Genre[]>(
    initialValues?.genres ?? [],
  );
  // edit-mode takes existing genres
  //create-mode takes an empty array

  const [selectedStatus, setSelectedStatus] = useState<MovieStatus>(
    initialValues?.status ?? MovieStatus.WANT_TO_WATCH,
  );

  function addGenre(genre: Genre) {
    if (selectedGenres.includes(genre)) {
      return;
      // stop function and prevent duplicates
    }

    if (selectedGenres.length >= 3) {
      return;
      // prevent adding more than 3 Genres
    }

    setSelectedGenres((currentGenres) => [...currentGenres, genre]);
    //copies all existing genres and adds the new one to it
  }

  function removeGenre(genre: Genre) {
    setSelectedGenres((currentGenres) =>
      currentGenres.filter((selectedGenre) => selectedGenre !== genre),
    ); // filter creates new array and keeps only genres that are not equal to the genre we want
  }

  const availableGenres = Object.values(Genre).filter(
    (genre) => !selectedGenres.includes(genre),
  );

  return (
    <form
      key={state.submissionId ?? "initial"}
      action={formAction}
      className="space-y-8 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
    >
      <section>
        <h2 className="text-xl font-semibold">Basic information</h2>

        <div className="mt-5 grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="title"
              className="text-sm font-medium text-[var(--text-primary)]"
            >
              Title
            </label>

            <input
              id="title"
              name="title"
              type="text"
              required
              defaultValue={state.values?.title ?? initialValues?.title ?? ""}
              placeholder="For example: Interstellar"
              aria-describedby="title-error"
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-light)] px-4 py-3 outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)]"
            />

            <div id="title-error">
              <FieldError errors={state.errors?.title} />
            </div>
          </div>

          <div>
            <label htmlFor="director" className="text-sm font-medium">
              Director
            </label>

            <input
              id="director"
              name="director"
              type="text"
              defaultValue={
                state.values?.director ?? initialValues?.director ?? ""
              }
              placeholder="Christopher Nolan"
              aria-describedby="director-error"
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-light)] px-4 py-3 outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)]"
            />

            <div id="director-error">
              <FieldError errors={state.errors?.director} />
            </div>
          </div>

          <div>
            <label htmlFor="cast" className="text-sm font-medium">
              Cast
            </label>

            <input
              id="cast"
              name="cast"
              type="text"
              defaultValue={state.values?.cast ?? initialValues?.cast ?? ""}
              placeholder="Matthew McConaughey, Anne Hathaway"
              aria-describedby="cast-error"
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-light)] px-4 py-3 outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)]"
            />
            <div id="cast-error">
              <FieldError errors={state.errors?.cast} />
            </div>
          </div>

          <div>
            <label htmlFor="releaseYear" className="text-sm font-medium">
              Release year
            </label>

            <input
              id="releaseYear"
              name="releaseYear"
              type="number"
              min="1888"
              defaultValue={
                state.values?.releaseYear ?? initialValues?.releaseYear ?? ""
              }
              placeholder="2014"
              aria-describedby="releaseYear-error"
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-light)] px-4 py-3 outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)]"
            />
            <div id="releaseYear-error">
              <FieldError errors={state.errors?.releaseYear} />
            </div>
          </div>

          <div>
            <label htmlFor="durationMinutes" className="text-sm font-medium">
              Duration in minutes
            </label>

            <input
              id="durationMinutes"
              name="durationMinutes"
              type="number"
              min="1"
              defaultValue={
                state.values?.durationMinutes ??
                initialValues?.durationMinutes ??
                ""
              }
              placeholder="169"
              aria-describedby="durationMinutes-error"
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-light)] px-4 py-3 outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)]"
            />
            <div id="durationMinutes-error">
              <FieldError errors={state.errors?.durationMinutes} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border)] pt-8">
        <h2 className="text-xl font-semibold">Genres</h2>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Select up to three genres.
        </p>

        <div className="mt-4">
          <label htmlFor="genre-select" className="text-sm font-medium">
            Add genre
          </label>

          <select
            id="genre-select"
            aria-describedby="genres-error"
            value=""
            disabled={selectedGenres.length >= 3}
            onChange={(event) => {
              if (event.target.value) {
                addGenre(event.target.value as Genre);
              }
            }}
            className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-light)] px-4 py-3 outline-none transition focus:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value="">
              {selectedGenres.length >= 3
                ? "Maximum of three genres selected"
                : "Choose a genre"}
            </option>

            {availableGenres.map((genre) => (
              <option key={genre} value={genre}>
                {formatGenre(genre)}
              </option>
            ))}
          </select>
        </div>

        {selectedGenres.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedGenres.map((genre) => (
              <div key={genre}>
                <input type="hidden" name="genres" value={genre} />

                <button
                  type="button"
                  onClick={() => removeGenre(genre)}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface-light)] px-3 py-1.5 text-sm transition hover:border-red-700 hover:text-red-400"
                >
                  {formatGenre(genre)} ×
                </button>
              </div>
            ))}
          </div>
        )}
        <div id="genres-error">
          <FieldError errors={state.errors?.genres} />
        </div>
      </section>

      <section className="border-t border-[var(--border)] pt-8">
        <h2 className="text-xl font-semibold">Watching information</h2>

        <div className="mt-5 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="status" className="text-sm font-medium">
              Status
            </label>

            <select
              id="status"
              name="status"
              value={selectedStatus}
              onChange={(event) =>
                setSelectedStatus(event.target.value as MovieStatus)
              }
              aria-describedby="status-error"
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-light)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
            >
              {Object.values(MovieStatus).map((status) => (
                <option key={status} value={status}>
                  {statusLabels[status]}
                </option>
              ))}
            </select>
            <div id="status-error">
              <FieldError errors={state.errors?.status} />
            </div>
          </div>

          <div>
            {selectedStatus === MovieStatus.WATCHED && (
              <div>
                <label htmlFor="timesWatched" className="text-sm font-medium">
                  How many times?
                </label>

                <input
                  id="timesWatched"
                  name="timesWatched"
                  type="number"
                  min="1"
                  defaultValue={
                    state.values?.timesWatched ??
                    initialValues?.timesWatched ??
                    1
                  }
                  aria-describedby="timesWatched-error"
                  className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-light)] px-4 py-3 outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)]"
                />

                <div id="timesWatched-error">
                  <FieldError errors={state.errors?.timesWatched} />
                </div>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="rating" className="text-sm font-medium">
              Rating
            </label>

            <select
              id="rating"
              name="rating"
              defaultValue={state.values?.rating ?? initialValues?.rating ?? ""}
              aria-describedby="rating-error"
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-light)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
            >
              <option value="">No rating</option>
              <option value="1">1 star</option>
              <option value="2">2 stars</option>
              <option value="3">3 stars</option>
              <option value="4">4 stars</option>
              <option value="5">5 stars</option>
            </select>
            <div id="rating-error">
              <FieldError errors={state.errors?.rating} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border)] pt-8">
        <h2 className="text-xl font-semibold">Additional information</h2>

        <div className="mt-5 space-y-6">
          <div>
            <label htmlFor="posterPath" className="text-sm font-medium">
              Poster URL
            </label>

            <input
              id="posterPath"
              name="posterPath"
              type="url"
              defaultValue={
                state.values?.posterPath ?? initialValues?.posterPath ?? ""
              }
              placeholder="https://example.com/poster.jpg"
              aria-describedby="posterPath-error"
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-light)] px-4 py-3 outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)]"
            />
            <div id="posterPath-error">
              <FieldError errors={state.errors?.posterPath} />
            </div>
          </div>

          <div>
            <label htmlFor="notes" className="text-sm font-medium">
              Personal notes
            </label>

            <textarea
              id="notes"
              name="notes"
              rows={6}
              defaultValue={state.values?.notes ?? initialValues?.notes ?? ""}
              placeholder="What did you think about the movie?"
              aria-describedby="notes-error"
              className="mt-2 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--surface-light)] px-4 py-3 outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)]"
            />
            <div id="notes-error">
              <FieldError errors={state.errors?.notes} />
            </div>
          </div>
        </div>
      </section>

      {state.message && (
        <p
          role="alert"
          className="rounded-xl border border-red-900/50 bg-red-950/20 px-4 py-3 text-sm text-red-400"
        >
          {state.message}
        </p>
      )}

      <div className="flex justify-end gap-3 border-t border-[var(--border)] pt-6">
        {cancelHref && (
          <Link
            href={cancelHref}
            className="rounded-xl border border-[var(--border)] px-5 py-3 font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Cancel
          </Link>
        )}

        <SubmitButton submitLabel={submitLabel} pendingLabel={pendingLabel} />
      </div>
    </form>
  );
}
