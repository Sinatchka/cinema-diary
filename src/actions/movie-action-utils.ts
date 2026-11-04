import { z } from "zod";

import type { MovieFormState } from "@/types/movie-form-state";
import { movieSchema } from "@/validation/movie-schema";

function optionalText(value: FormDataEntryValue | null) {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmedValue = value.trim();

  return trimmedValue === "" ? undefined : trimmedValue;
}

function optionalNumber(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return undefined;
  }

  return Number(value);
}

export function getRawMovieData(formData: FormData) {
  //rawMovieData is the submitted form data before Zod validation
  const formValues = Object.fromEntries(formData);

  /* formData.get() returns first value found
  formDate.getAll() returns all submitted values of genres */

  const genres = formData
    .getAll("genres")
    .filter((value): value is string => typeof value === "string");

  return {
    ...formValues,

    director: optionalText(formData.get("director")),
    cast: optionalText(formData.get("cast")),
    releaseYear: optionalNumber(formData.get("releaseYear")),
    durationMinutes: optionalNumber(formData.get("durationMinutes")),
    genres,
    status: formData.get("status"),
    timesWatched: optionalNumber(formData.get("timesWatched")) ?? 0,
    rating: optionalNumber(formData.get("rating")),
    notes: optionalText(formData.get("notes")),
    posterPath: optionalText(formData.get("posterPath")),
  };
}

/* validateMovieFormData can return one of two result object:
    - validation failed: success: false as const
    - validation succeeded: success: true as const

*/

type ValidatedMovieData = z.infer<typeof movieSchema>;

type ValidationResult =
  | {
      success: false;
      formState: MovieFormState;
    }
  | {
      success: true;
      data: ValidatedMovieData;
    };

export function validateMovieFormData(formData: FormData): ValidationResult {
  const rawMovie = getRawMovieData(formData);

  const validationResult = movieSchema.safeParse(rawMovie);
  /* safely validate all your form data on the server 
    without throwing an application-crashing error if the data is invalid

    Instead of using standard parse(), which throws an error immediately, 
    safeParse() returns a clean object telling you exactly what went wrong */

  if (!validationResult.success) {
    const flattenedErrors = z.flattenError(validationResult.error);
    //field-based errors

    const formState: MovieFormState = {
      errors: flattenedErrors.fieldErrors,
      message: "Please correct the highlighted fields.",

      values: {
        title: String(formData.get("title") ?? ""),
        director: String(formData.get("director") ?? ""),
        cast: String(formData.get("cast") ?? ""),
        releaseYear: String(formData.get("releaseYear") ?? ""),
        durationMinutes: String(formData.get("durationMinutes") ?? ""),
        status: String(formData.get("status") ?? ""),
        timesWatched: String(formData.get("timesWatched") ?? ""),
        rating: String(formData.get("rating") ?? ""),
        notes: String(formData.get("notes") ?? ""),
        posterPath: String(formData.get("posterPath") ?? ""),
      },

      submissionId: Date.now(),
    };

    return {
      success: false,
      formState,
    };
  }

  return {
    success: true,
    data: validationResult.data,
  };
}
