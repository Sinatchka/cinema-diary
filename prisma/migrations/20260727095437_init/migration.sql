-- CreateTable
CREATE TABLE "Movie" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "director" TEXT,
    "cast" TEXT,
    "releaseYear" INTEGER,
    "durationMinutes" INTEGER,
    "mainGenre" TEXT,
    "secondaryGenre" TEXT,
    "status" TEXT NOT NULL DEFAULT 'WANT_TO_WATCH',
    "rating" INTEGER,
    "notes" TEXT,
    "posterPath" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
