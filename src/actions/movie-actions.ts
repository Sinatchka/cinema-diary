"use server";
// means every exported async function in this file is a Server Action

import { redirect } from "next/navigation";
//It immediately stops execution
//and sends the user's browser to a entirely new URL page.

import { revalidatePath } from "next/cache";
//clears Next.js's data cache for a specific route
//and forces the server to regenerate that page with the newest data.
import { z } from "zod";

import { prisma } from "@/db/prisma";
import { movieSchema } from "@/validation/movie-schema";
import type { MovieFormState } from "@/types/movie-form-state";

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

//this func recieves 2 args:
// - MovieFormState: the last returned form state
// - FormaData: the values submitted by the form
export async function createMovieAction(
  // the "_": required by the func but currently not using it
  _previousState: MovieFormState,
  formData: FormData,
): Promise<MovieFormState> {
  /* formData.get() returns first value found
  formDate.getAll() returns all submitted values of genres */
  const rawGenres = formData
    .getAll("genres")
    .filter((value): value is string => typeof value === "string");

  const rawMovie = {
    title: formData.get("title"),
    director: optionalText(formData.get("director")),
    cast: optionalText(formData.get("cast")),
    releaseYear: optionalNumber(formData.get("releaseYear")),
    durationMinutes: optionalNumber(formData.get("durationMinutes")),
    genres: rawGenres,
    status: formData.get("status"),
    rating: optionalNumber(formData.get("rating")),
    notes: optionalText(formData.get("notes")),
    posterPath: optionalText(formData.get("posterPath")),
  };

  const validationResult = movieSchema.safeParse(rawMovie);
  /* safely validate all your form data on the server 
    without throwing an application-crashing error if the data is invalid*/

  /* Instead of using standard parse(), which throws an error immediately, 
    safeParse() returns a clean object telling you exactly what went wrong */

  if (!validationResult.success) {
    const flattenedErrors = z.flattenError(validationResult.error);

    return {
      errors: flattenedErrors.fieldErrors,
      message: "Please correct the highlighted fields.",
    };
  }

  const movie = validationResult.data; //data validated

  const timesWatched = movie.status === "WATCHED" ? 1 : 0;

  try {
    await prisma.movie.create({
      data: {
        title: movie.title,
        director: movie.director,
        cast: movie.cast,
        releaseYear: movie.releaseYear,
        durationMinutes: movie.durationMinutes,
        status: movie.status,
        timesWatched,
        rating: movie.rating,
        notes: movie.notes,
        posterPath: movie.posterPath,

        genres: {
          create: movie.genres.map((genre) => ({
            genre,
          })),
        },
      },
    });
  } catch {
    return {
      message: "The movie could not be saved. Please try again.",
    };
  }

  revalidatePath("/movies");
  redirect("/movies");
}
