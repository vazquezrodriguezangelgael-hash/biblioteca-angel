import { coverValidationMessage } from "./cover";
import { generateWishlistId } from "./book-utils";
import { normalizeWishlistBook } from "./normalize";
import type { WishlistBook, WishlistPriority } from "./types";

export type WishlistBookFormState = {
  title: string;
  author: string;
  publisher: string;
  pages: string;
  price: string;
  priority: "" | WishlistPriority;
  notes: string;
  cover: string;
};

export const EMPTY_WISHLIST_BOOK_FORM: WishlistBookFormState = {
  title: "",
  author: "",
  publisher: "",
  pages: "",
  price: "",
  priority: "",
  notes: "",
  cover: "",
};

export type WishlistBookFormErrors = Partial<
  Record<keyof WishlistBookFormState, string>
>;

export function normalizeWishlistBookFormState(
  values?: Partial<WishlistBookFormState> | null,
): WishlistBookFormState {
  const base = values ?? {};
  return {
    title: base.title ?? "",
    author: base.author ?? "",
    publisher: base.publisher ?? "",
    pages: base.pages ?? "",
    price: base.price ?? "",
    priority:
      base.priority === "low" ||
      base.priority === "medium" ||
      base.priority === "high"
        ? base.priority
        : "",
    notes: base.notes ?? "",
    cover: base.cover ?? "",
  };
}

export function wishlistBookToFormState(
  book: WishlistBook,
): WishlistBookFormState {
  return normalizeWishlistBookFormState({
    title: book.title,
    author: book.author,
    publisher: book.publisher,
    pages: String(book.pages),
    price: book.price != null ? String(book.price) : "",
    priority: book.priority ?? "",
    notes: book.notes ?? "",
    cover: book.cover,
  });
}

export function validateWishlistBookForm(
  form: WishlistBookFormState | Partial<WishlistBookFormState>,
): WishlistBookFormErrors | null {
  const f = normalizeWishlistBookFormState(form);
  const errors: WishlistBookFormErrors = {};

  if (!f.title.trim()) errors.title = "El título es obligatorio";
  if (!f.author.trim()) errors.author = "El autor es obligatorio";
  if (!f.publisher.trim()) errors.publisher = "La editorial es obligatoria";

  const pages = Number(f.pages);
  if (!f.pages.trim() || Number.isNaN(pages) || pages < 1) {
    errors.pages = "Indica un número de páginas válido (mín. 1)";
  }

  const price = Number(f.price);
  if (f.price.trim() && (Number.isNaN(price) || price < 0)) {
    errors.price = "Indica un precio válido o deja el campo vacío";
  }

  const coverError = coverValidationMessage(f.cover);
  if (coverError) errors.cover = coverError;

  return Object.keys(errors).length > 0 ? errors : null;
}

export function wishlistBookFromForm(
  form: WishlistBookFormState | Partial<WishlistBookFormState>,
  /*
   * _existingBooks se mantiene por compatibilidad con el código que pasa `prev`,
   * pero ya no se usa para generar el ID (mismo motivo que en bookFromForm).
   */
  _existingBooks: WishlistBook[] = [],
  existingId?: string,
): WishlistBook {
  const f = normalizeWishlistBookFormState(form);

  const id =
    typeof existingId === "string" && existingId.trim().length > 0
      ? existingId.trim()
      : generateWishlistId();

  return normalizeWishlistBook({
    id,
    title: f.title.trim(),
    author: f.author.trim(),
    publisher: f.publisher.trim(),
    cover: f.cover.trim(),
    pages: Number(f.pages),
    price: f.price.trim() ? Number(f.price) : undefined,
    priority: f.priority || undefined,
    notes: f.notes.trim() || undefined,
  });
}

export function updateWishlistBookFromForm(
  book: WishlistBook,
  form: WishlistBookFormState | Partial<WishlistBookFormState>,
): WishlistBook {
  return wishlistBookFromForm(form, [], book.id);
}
