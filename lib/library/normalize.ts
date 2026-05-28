import { clampProgress, generateBookId, generateWishlistId, getPagesReadCount } from "./book-utils";
import type { BookFormState } from "./book-form";
import { EMPTY_BOOK_FORM } from "./book-form";
import { toControlledInputValue } from "./form-input";
import type { Book, WishlistBook, WishlistPriority } from "./types";

const DEFAULT_PAGES_READ = "0";

/** @deprecated Usa toControlledInputValue */
export function safeString(value: unknown, fallback = ""): string {
  return toControlledInputValue(value, fallback);
}

function safePositiveInt(value: unknown, fallback = 0): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.max(0, Math.round(value));
}

function safeOptionalMoney(value: unknown): number | undefined {
  if (value == null || value === "") return undefined;
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return undefined;
  return Math.round(parsed * 100) / 100;
}

function safePriority(value: unknown): WishlistPriority | undefined {
  return value === "low" || value === "medium" || value === "high"
    ? value
    : undefined;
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
    price: toControlledInputValue(base.price),
    cover: toControlledInputValue(base.cover),
  };
}

/** Normaliza un libro del almacén para evitar datos rotos en UI y formularios */
export function normalizeBook(book: Partial<Book> & { id?: string }): Book {
  const pages = safePositiveInt(book.pages, 1) || 1;
  const progress = clampProgress(safePositiveInt(book.progress, 0));

  /*
   * toControlledInputValue("", fallback) devuelve "" en lugar del fallback porque
   * el string vacío no es null ni undefined. Si un libro tuviese id: "", todos los
   * libros con el mismo ID vacío se borrarían/actualizarían a la vez.
   *
   * En su lugar: sólo aceptamos el id existente si es un string no vacío que
   * no sea uno de los valores-trampa de JavaScript serializado ("undefined", "NaN").
   * En cualquier otro caso generamos un UUID único.
   */
  const rawId = book.id;
  const id =
    typeof rawId === "string" &&
    rawId.trim().length > 0 &&
    rawId !== "undefined" &&
    rawId !== "NaN"
      ? rawId.trim()
      : generateBookId();

  return {
    id,
    title: toControlledInputValue(book.title, "Sin título"),
    author: toControlledInputValue(book.author, "Autor desconocido"),
    publisher: toControlledInputValue(book.publisher, "Editorial desconocida"),
    cover: toControlledInputValue(book.cover),
    pages: Math.max(1, pages),
    progress,
    ...(safeOptionalMoney(book.price) != null
      ? { price: safeOptionalMoney(book.price) }
      : {}),
    ...(book.year != null && Number.isFinite(book.year) ? { year: book.year } : {}),
  };
}

export function normalizeWishlistBook(
  book: Partial<WishlistBook> & { id?: string },
): WishlistBook {
  const pages = safePositiveInt(book.pages, 1) || 1;
  const price = safeOptionalMoney(book.price);
  const priority = safePriority(book.priority);

  const rawId = book.id;
  const id =
    typeof rawId === "string" &&
    rawId.trim().length > 0 &&
    rawId !== "undefined" &&
    rawId !== "NaN"
      ? rawId.trim()
      : generateWishlistId();

  return {
    id,
    title: toControlledInputValue(book.title, "Sin título"),
    author: toControlledInputValue(book.author, "Autor desconocido"),
    publisher: toControlledInputValue(book.publisher, "Editorial desconocida"),
    cover: toControlledInputValue(book.cover),
    pages: Math.max(1, pages),
    ...(price != null ? { price } : {}),
    ...(priority ? { priority } : {}),
    ...(toControlledInputValue(book.notes).trim()
      ? { notes: toControlledInputValue(book.notes).trim() }
      : {}),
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
    price: normalized.price != null ? String(normalized.price) : "",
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
