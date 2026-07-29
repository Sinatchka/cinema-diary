import type { Genre } from "@/generated/prisma/enums";

export function formatGenre(genre: Genre) {
  return genre
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

     /* regular expressions
    Find the first letter of every word in the text and change it to uppercase.
     */
}