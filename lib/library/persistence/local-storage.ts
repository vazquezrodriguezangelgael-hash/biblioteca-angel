import { BOOKS } from "../books-data";
import { DEFAULT_LIBRARY_QUERY } from "../query";
import type {
  Book,
  BookFilters,
  BookSort,
  BookSortField,
  LibraryQuery,
  LibraryViewMode,
  WishlistBook,
} from "../types";
import { isLibraryViewMode } from "../views";
import { normalizeBook, normalizeWishlistBook } from "../normalize";

export const LIBRARY_STORAGE_KEY = "biblioteca-angel:library-state:v1";
export const LIBRARY_STORAGE_VERSION = 1;

const SORT_FIELDS: BookSortField[] = [
  "title",
  "author",
  "progress",
  "pages",
  "publisher",
];

export type LibraryPersistedState = {
  version: typeof LIBRARY_STORAGE_VERSION;
  books: Book[];
  wishlist: WishlistBook[];
  query: LibraryQuery;
  updatedAt: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isSortField(value: unknown): value is BookSortField {
  return typeof value === "string" && SORT_FIELDS.includes(value as BookSortField);
}

function normalizeSort(value: unknown): BookSort | undefined {
  if (!isRecord(value)) return undefined;
  if (!isSortField(value.field)) return undefined;
  return {
    field: value.field,
    direction: value.direction === "desc" ? "desc" : "asc",
  };
}

function normalizeFilters(value: unknown): BookFilters | undefined {
  if (!isRecord(value)) return undefined;

  const filters: BookFilters = {};
  if (typeof value.search === "string") filters.search = value.search;
  if (typeof value.publisher === "string") filters.publisher = value.publisher;
  if (typeof value.minProgress === "number" && Number.isFinite(value.minProgress)) {
    filters.minProgress = value.minProgress;
  }
  if (typeof value.maxProgress === "number" && Number.isFinite(value.maxProgress)) {
    filters.maxProgress = value.maxProgress;
  }

  return Object.keys(filters).length ? filters : undefined;
}

export function normalizeLibraryQuery(value: unknown): LibraryQuery {
  if (!isRecord(value)) return { ...DEFAULT_LIBRARY_QUERY };

  const query: LibraryQuery = { ...DEFAULT_LIBRARY_QUERY };
  if (typeof value.view === "string" && isLibraryViewMode(value.view)) {
    query.view = value.view as LibraryViewMode;
  }

  const sort = normalizeSort(value.sort);
  if (sort) query.sort = sort;

  const filters = normalizeFilters(value.filters);
  if (filters) query.filters = filters;

  return query;
}

function normalizeBooks(value: unknown): Book[] | null {
  if (!Array.isArray(value)) return null;
  return value
    .filter((book): book is Partial<Book> => isRecord(book))
    .map((book) => normalizeBook(book));
}

function normalizeWishlist(value: unknown): WishlistBook[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((book): book is Partial<WishlistBook> => isRecord(book))
    .map((book) => normalizeWishlistBook(book));
}

export function createDefaultLibraryState(): LibraryPersistedState {
  return {
    version: LIBRARY_STORAGE_VERSION,
    books: BOOKS.map((book) => normalizeBook(book)),
    wishlist: [],
    query: { ...DEFAULT_LIBRARY_QUERY },
    updatedAt: new Date().toISOString(),
  };
}

export function normalizeLibraryState(value: unknown): LibraryPersistedState {
  const fallback = createDefaultLibraryState();
  if (!isRecord(value)) return fallback;

  const books = normalizeBooks(value.books) ?? fallback.books;
  return {
    version: LIBRARY_STORAGE_VERSION,
    books,
    wishlist: normalizeWishlist(value.wishlist),
    query: normalizeLibraryQuery(value.query),
    updatedAt:
      typeof value.updatedAt === "string" ? value.updatedAt : fallback.updatedAt,
  };
}

export function loadLibraryState(): LibraryPersistedState {
  if (typeof window === "undefined") return createDefaultLibraryState();

  try {
    const raw = window.localStorage.getItem(LIBRARY_STORAGE_KEY);
    if (!raw) return createDefaultLibraryState();
    return normalizeLibraryState(JSON.parse(raw));
  } catch {
    return createDefaultLibraryState();
  }
}

export function saveLibraryState(
  state: Pick<LibraryPersistedState, "books" | "wishlist" | "query">,
): boolean {
  if (typeof window === "undefined") return false;

  try {
    const normalized = normalizeLibraryState({
      version: LIBRARY_STORAGE_VERSION,
      ...state,
      updatedAt: new Date().toISOString(),
    });
    window.localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(normalized));
    return true;
  } catch {
    return false;
  }
}

export function clearLibraryState(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(LIBRARY_STORAGE_KEY);
  } catch {
    // localStorage can be unavailable in privacy modes; ignore gracefully.
  }
}
