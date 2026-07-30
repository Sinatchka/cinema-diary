import { Genre, MovieStatus } from "@/generated/prisma/enums";
import type { MovieFormState } from "@/types/movie-form-state";

export type MovieFormAction = (
  previousState: MovieFormState,
  formData: FormData,
) => Promise<MovieFormState>;

export type MovieFormInitialValues = {
  title: string;
  director: string | null;
  cast: string | null;
  releaseYear: number | null;
  durationMinutes: number | null;
  genres: Genre[];
  status: MovieStatus;
  timesWatched: number;
  rating: number | null;
  notes: string | null;
  posterPath: string | null;
};

//the props the reusable MovieForm can receive
export type MovieFormProps = {
  action?: MovieFormAction; /*Create or Update*/
  initialValues?: MovieFormInitialValues; /* existing movie data for edit */
  submitLabel?: string; /*Add movie or Save changes*/
  pendingLabel?: string;
   cancelHref?: string;
};