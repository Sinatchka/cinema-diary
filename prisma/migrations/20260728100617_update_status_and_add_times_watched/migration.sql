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
    "mainGenre" TEXT,
    "secondaryGenre" TEXT,
    "status" TEXT NOT NULL DEFAULT 'WANT_TO_WATCH',
    "timesWatched" INTEGER NOT NULL DEFAULT 0,
    "rating" INTEGER,
    "notes" TEXT,
    "posterPath" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Movie" ("cast", "createdAt", "director", "durationMinutes", "id", "mainGenre", "notes", "posterPath", "rating", "releaseYear", "secondaryGenre", "status", "title", "updatedAt") SELECT "cast", "createdAt", "director", "durationMinutes", "id", "mainGenre", "notes", "posterPath", "rating", "releaseYear", "secondaryGenre", "status", "title", "updatedAt" FROM "Movie";
DROP TABLE "Movie";
ALTER TABLE "new_Movie" RENAME TO "Movie";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
