import { z } from "zod";
import { Genre, MovieStatus } from "@/generated/prisma/enums";

export const movieSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, "Title is required")
      .max(150, "Title must not be longer than 150 characters"),

    director: z
      .string()
      .trim()
      .max(100, "Director must not be longer than 100 characters")
      .optional(),

    cast: z
      .string()
      .trim()
      .max(500, "Cast must not be longer than 500 characters")
      .optional(),

    releaseYear: z
      .number()
      .int("Release year must be a whole number")
      .min(1888, "Release year cannot be earlier than 1888")
      .max(
        new Date().getFullYear() + 5,
        "Release year is too far in the future",
      )
      .optional(),

    durationMinutes: z
      .number()
      .int("Duration must be a whole number")
      .positive("Duration must be greater than 0")
      .max(1000, "Duration is too large")
      .optional(),

    genres: z
      .array(z.enum(Genre))
      .max(3, "You can select a maximum of three genres")
      .refine(
        // Set returns array with no duplicates
        (genres) => new Set(genres).size === genres.length,
        "The same genre cannot be selected twice",
      ),

    status: z.enum(MovieStatus),

    timesWatched: z
      .number()
      .int("Times watched must be a whole number")
      .min(0, "Times watched cannot be negative"),

    rating: z
      .number()
      .int("Rating must be a whole number")
      .min(1, "Rating must be at least 1")
      .max(5, "Rating cannot be greater than 5")
      .optional(),

    notes: z
      .string()
      .trim()
      .max(3000, "Notes must not be longer than 3000 characters")
      .optional(),

    posterPath: z
      .string()
      .trim()
      .max(500, "Poster path must not be longer than 500 characters")
      .optional(),
  })
  .refine(
    (movie) => {
      if (movie.releaseYear === undefined) {
        return true;
      }

      const currentYear = new Date().getFullYear();

      if (movie.releaseYear > currentYear) {
        return movie.status === MovieStatus.WANT_TO_WATCH;
      }

      return true;
    },
    {
      message:
        "Future movies can only be added with the status 'Want to Watch'",
      path: ["status"],
    },
  )
  .refine(
  (movie) => {
    if (movie.status === MovieStatus.WATCHED) {
      return movie.timesWatched >= 1;
    }

    return movie.timesWatched === 0;
  },
  {
    message:
      "Watched movies need at least 1 watch, and other statuses must have 0.",
    path: ["timesWatched"],
  },
);

export type MovieFormValues = z.infer<typeof movieSchema>;
