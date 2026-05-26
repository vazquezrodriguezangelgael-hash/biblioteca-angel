import type { Book, BookFilters, BookSort, LibraryQuery } from "./types";

const collator = new Intl.Collator("es", { sensitivity: "base" });

function matchesSearch(book: Book, search: string): boolean {
  const term = search.trim().toLowerCase();
  if (!term) return true;

  return (
    book.title.toLowerCase().includes(term) ||
    book.author.toLowerCase().includes(term) ||
    book.publisher.toLowerCase().includes(term)
  );
}

export function filterBooks(books: Book[], filters: BookFilters): Book[] {
  return books.filter((book) => {
    if (filters.search && !matchesSearch(book, filters.search)) {
      return false;
    }
    if (
      filters.publisher &&
      book.publisher.toLowerCase() !== filters.publisher.toLowerCase()
    ) {
      return false;
    }
    if (filters.minProgress != null && book.progress < filters.minProgress) {
      return false;
    }
    if (filters.maxProgress != null && book.progress > filters.maxProgress) {
      return false;
    }
    return true;
  });
}

export function sortBooks(books: Book[], sort: BookSort): Book[] {
  const sorted = [...books];
  const dir = sort.direction === "asc" ? 1 : -1;

  sorted.sort((a, b) => {
    switch (sort.field) {
      case "progress":
      case "pages":
        return (a[sort.field] - b[sort.field]) * dir;
      case "title":
      case "author":
      case "publisher":
        return collator.compare(a[sort.field], b[sort.field]) * dir;
      default:
        return 0;
    }
  });

  return sorted;
}

/** Aplica filtros y orden en cadena sobre una copia del array */
export function applyLibraryQuery(books: Book[], query: LibraryQuery): Book[] {
  let result = [...books];

  if (query.filters) {
    result = filterBooks(result, query.filters);
  }
  if (query.sort) {
    result = sortBooks(result, query.sort);
  }

  return result;
}

export const DEFAULT_LIBRARY_QUERY: LibraryQuery = {
  view: "covers",
};
