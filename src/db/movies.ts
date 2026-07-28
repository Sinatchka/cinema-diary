//db query functions for movies
import { prisma } from "@/db/prisma";

export async function getMovies() {
  return prisma.movie.findMany({
    include: {
      genres: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getMovieById(id: number) {
  return prisma.movie.findUnique({
    where: {
      id,
    },
    include: {
      genres: true,
    },
  });
}
