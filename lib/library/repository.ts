import { BOOKS } from "./books-data";
import { applyLibraryQuery, DEFAULT_LIBRARY_QUERY } from "./query";
import type { Book, LibraryQuery } from "./types";

/**
 * Capa de acceso a datos. Hoy lee del array en memoria;
 * mañana puede delegar en fetch/Prisma/Drizzle sin tocar la UI.
 */
export function resolveLibraryBooks(
  source: Book[],
  query: LibraryQuery = DEFAULT_LIBRARY_QUERY,
): Book[] {
  return applyLibraryQuery(source, query);
}

export function getLibraryBooks(
  query: LibraryQuery = DEFAULT_LIBRARY_QUERY,
): Book[] {
  return resolveLibraryBooks(BOOKS, query);
}

export function getLibraryBookById(id: string): Book | undefined {
  return BOOKS.find((book) => book.id === id);
}

export function getAllPublishers(): string[] {
  return [...new Set(BOOKS.map((book) => book.publisher))].sort((a, b) =>
    a.localeCompare(b, "es"),
  );
}

// --- Punto de extensión para base de datos ---
//
// export async function fetchLibraryBooks(
//   query: LibraryQuery = DEFAULT_LIBRARY_QUERY,
// ): Promise<Book[]> {
//   const rows = await db.book.findMany({ ... });
//   return applyLibraryQuery(rows, query);
// }
