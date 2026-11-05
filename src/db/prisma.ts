/* 
- Imports the SQLite adapter and generated Prisma Client.
- Connects Prisma to DATABASE_URL, with prisma/dev.db as the local fallback.
- Creates one reusable Prisma Client.
- Prevents multiple clients during Next.js hot reloads.
- Exports prisma, which we can use in database queries.

Prisma Client is the interface through which our code talks to the database, 
while the adapter handles the actual SQLite connection.

*/

import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./prisma/dev.db",
});

// Create a single instance of Prisma Client to be used throughout the app
// which avoids creating multiple instances during Next.js hot reloads in development.

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
