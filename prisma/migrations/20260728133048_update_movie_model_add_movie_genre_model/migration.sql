/*
  Warnings:

  - You are about to drop the column `mainGenre` on the `Movie` table. All the data in the column will be lost.
  - You are about to drop the column `secondaryGenre` on the `Movie` table. All the data in the column will be lost.

*/
-- CreateTable
CREATE TABLE "MovieGenre" (
    "movieId" INTEGER NOT NULL,
    "genre" TEXT NOT NULL,

    PRIMARY KEY ("movieId", "genre"),
    CONSTRAINT "MovieGenre_movieId_fkey" FOREIGN KEY ("movieId") REFERENCES "Movie" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Movie" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "director" TEXT,
    "cast" TEXT,
    "releaseYear" INTEGER,
    "durationMinutes" INTEGER,
    "status" TEXT NOT NULL DEFAULT 'WANT_TO_WATCH',
    "timesWatched" INTEGER NOT NULL DEFAULT 0,
    "rating" INTEGER,
    "notes" TEXT,
    "posterPath" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Movie" ("cast", "createdAt", "director", "durationMinutes", "id", "notes", "posterPath", "rating", "releaseYear", "status", "timesWatched", "title", "updatedAt") SELECT "cast", "createdAt", "director", "durationMinutes", "id", "notes", "posterPath", "rating", "releaseYear", "status", "timesWatched", "title", "updatedAt" FROM "Movie";
DROP TABLE "Movie";
ALTER TABLE "new_Movie" RENAME TO "Movie";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
