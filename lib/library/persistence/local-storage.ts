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

/**
 * Returns true if the string is a base64 data URL (e.g. from a local file upload).
 * These can be several hundred KB each and easily push the serialised state past
 * localStorage's ~5 MB quota.
 */
function isDataUrl(value: string): boolean {
  return typeof value === "string" && value.startsWith("data:");
}

function stripDataUrlCovers(books: Book[]): Book[] {
  return books.map((b) => (isDataUrl(b.cover) ? { ...b, cover: "" } : b));
}

function stripDataUrlWishlistCovers(wishlist: WishlistBook[]): WishlistBook[] {
  return wishlist.map((w) =>
    w.cover && isDataUrl(w.cover) ? { ...w, cover: "" } : w,
  );
}

function buildPayload(
  books: Book[],
  wishlist: WishlistBook[],
  query: LibraryPersistedState["query"],
): string {
  const toSave: LibraryPersistedState = {
    version: LIBRARY_STORAGE_VERSION,
    books,
    wishlist,
    query,
    updatedAt: new Date().toISOString(),
  };
  return JSON.stringify(toSave);
}

function isQuotaError(err: unknown): boolean {
  return (
    err instanceof DOMException &&
    (err.name === "QuotaExceededError" ||
      err.name === "NS_ERROR_DOM_QUOTA_REACHED")
  );
}

export function saveLibraryState(
  state: Pick<LibraryPersistedState, "books" | "wishlist" | "query">,
): boolean {
  if (typeof window === "undefined") return false;

  /*
   * Escribimos el estado tal como está en memoria sin re-normalizarlo.
   * Los datos ya pasan por normalizeBook/normalizeWishlistBook al entrar
   * al estado de React (add/update/load), por lo que normalizar de nuevo
   * aquí sólo añade overhead y, en versiones anteriores del código, podía
   * regenerar IDs de libros con IDs vacíos/nulos en cada guardado.
   *
   * normalizeLibraryState() sigue disponible para hidratar datos al leer
   * desde localStorage (loadLibraryState).
   */
  try {
    window.localStorage.setItem(
      LIBRARY_STORAGE_KEY,
      buildPayload(state.books, state.wishlist, state.query),
    );
    return true;
  } catch (err) {
    if (!isQuotaError(err)) {
      console.error("[Biblioteca] Error al guardar el estado de la biblioteca:", err);
      return false;
    }

    /*
     * localStorage lleno (QuotaExceededError).
     * Causa más común: portadas subidas como archivos locales almacenadas
     * como data URLs de base64 (~300-700 KB por portada).
     * Reintentamos sin esas portadas para preservar al menos los metadatos.
     */
    console.warn(
      "[Biblioteca] localStorage lleno. Reintentando sin portadas locales…",
    );
    try {
      window.localStorage.setItem(
        LIBRARY_STORAGE_KEY,
        buildPayload(
          stripDataUrlCovers(state.books),
          stripDataUrlWishlistCovers(state.wishlist),
          state.query,
        ),
      );
      console.warn(
        "[Biblioteca] Estado guardado sin portadas locales. " +
          "Las portadas subidas desde archivo se perderán al recargar la página.",
      );
      return true;
    } catch (fallbackErr) {
      console.error(
        "[Biblioteca] Imposible guardar el estado incluso sin portadas locales. " +
          "La biblioteca no se persistirá en esta sesión.",
        fallbackErr,
      );
      return false;
    }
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
