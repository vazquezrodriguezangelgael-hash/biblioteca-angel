import { clampProgress, getPagesReadCount } from "./book-utils";
import type { BookFormState } from "./book-form";
import { EMPTY_BOOK_FORM } from "./book-form";
import { toControlledInputValue } from "./form-input";
import type { Book } from "./types";

const DEFAULT_PAGES_READ = "0";

/** @deprecated Usa toControlledInputValue */
export function safeString(value: unknown, fallback = ""): string {
  return toControlledInputValue(value, fallback);
}

function safePositiveInt(value: unknown, fallback = 0): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.max(0, Math.round(value));
}

/**
 * Garantiza un estado de formulario completo (sin undefined).
 * Usar al inicializar inputs y al hidratar libros incompletos.
 */
export function normalizeBookFormState(
  values?: Partial<BookFormState> | null,
): BookFormState {
  const base = values ?? {};

  const pagesRaw = toControlledInputValue(base.pages);
  const pagesNum = Number(pagesRaw);
  const hasValidPages = pagesRaw.trim() !== "" && !Number.isNaN(pagesNum) && pagesNum >= 1;

  let pagesRead = toControlledInputValue(base.pagesRead, DEFAULT_PAGES_READ);
  if (!pagesRead.trim()) pagesRead = DEFAULT_PAGES_READ;

  if (hasValidPages) {
    const readNum = Number(pagesRead);
    if (Number.isNaN(readNum) || readNum < 0) {
      pagesRead = DEFAULT_PAGES_READ;
    } else if (readNum > pagesNum) {
      pagesRead = String(Math.round(pagesNum));
    }
  }

  return {
    title: toControlledInputValue(base.title),
    author: toControlledInputValue(base.author),
    publisher: toControlledInputValue(base.publisher),
    pages: hasValidPages ? String(Math.round(pagesNum)) : pagesRaw,
    pagesRead,
    cover: toControlledInputValue(base.cover),
  };
}

/** Normaliza un libro del almacén para evitar datos rotos en UI y formularios */
export function normalizeBook(book: Partial<Book> & { id?: string }): Book {
  const pages = safePositiveInt(book.pages, 1) || 1;
  const progress = clampProgress(safePositiveInt(book.progress, 0));

  const id = toControlledInputValue(
    book.id,
    `book-${Date.now()}`,
  );

  return {
    id,
    title: toControlledInputValue(book.title, "Sin título"),
    author: toControlledInputValue(book.author, "Autor desconocido"),
    publisher: toControlledInputValue(book.publisher, "Editorial desconocida"),
    cover: toControlledInputValue(book.cover),
    pages: Math.max(1, pages),
    progress,
    ...(book.year != null && Number.isFinite(book.year) ? { year: book.year } : {}),
  };
}

export function bookToFormState(
  book: Partial<Book> & { id?: string },
): BookFormState {
  if (!book || !toControlledInputValue(book.id)) {
    return { ...EMPTY_BOOK_FORM };
  }

  const normalized = normalizeBook(book);
  const pagesReadCount = getPagesReadCount(normalized.pages, normalized.progress);

  return normalizeBookFormState({
    title: normalized.title,
    author: normalized.author,
    publisher: normalized.publisher,
    pages: String(normalized.pages),
    pagesRead: String(pagesReadCount),
    cover: normalized.cover,
  });
}

/** Normaliza errores de validación para que ningún campo sea undefined en UI */
export function normalizeFormErrors(
  errors: Partial<Record<keyof BookFormState, string | undefined>> | null,
): Partial<Record<keyof BookFormState, string>> {
  if (!errors) return {};
  const result: Partial<Record<keyof BookFormState, string>> = {};
  for (const key of Object.keys(errors) as (keyof BookFormState)[]) {
    const message = errors[key];
    if (message) result[key] = message;
  }
  return result;
}
