"use server";
// Every exported async function in this file is a Server Action.

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { prisma } from "@/db/prisma";
import type { MovieFormState } from "@/types/movie-form-state";

import { validateMovieFormData } from "@/actions/movie-action-utils";

/* `createMovieAction` recieves 2 args:
  - MovieFormState: the last returned form state
  - FormaData: the values submitted by the form */
export async function createMovieAction(
  _previousState: MovieFormState,
  // the "_": required by the func but currently not using it
  formData: FormData,
): Promise<MovieFormState> {
  const validationResult = validateMovieFormData(formData);

  if (!validationResult.success) {
    return validationResult.formState;
  }

  const movie = validationResult.data; //data validated

  const { genres, ...movieData } = movie;

  try {
    await prisma.movie.create({
      data: {
        ...movieData, //spread all properties from movieDate into this object

        genres: {
          create: genres.map((genre) => ({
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

export async function updateMovieAction(
  movieId: number,
  _previousState: MovieFormState,
  formData: FormData,
): Promise<MovieFormState> {
  const validationResult = validateMovieFormData(formData);

  if (!validationResult.success) {
    return validationResult.formState;
  }

  const movie = validationResult.data;

  const { genres, ...movieData } = movie;

  try {
    await prisma.movie.update({
      where: {
        id: movieId,
      },

      data: {
        ...movieData,

        genres: {
          deleteMany: {},
          create: genres.map((genre) => ({
            genre,
            // Remove the old genre links and create the currently selected ones.
            // If no genres are selected, the movie will have no genre links.
          })),
        },
      },
    });
  } catch {
    return {
      message: "The movie could not be updated. Please try again.",
    };
  }

  revalidatePath("/movies");
  revalidatePath(`/movies/${movieId}`);

  redirect(`/movies/${movieId}`);
}

export async function deleteMovieAction(movieId: number): Promise<void> {
  try {
    await prisma.movie.delete({
      where: {
        id: movieId,
      },
    });
  } catch (error) {
    console.error("Failed to delete movie:", error);
    return;
  }

  revalidatePath("/movies");
  redirect("/movies");
}
