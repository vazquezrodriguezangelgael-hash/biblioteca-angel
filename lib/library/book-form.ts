import { coverValidationMessage } from "./cover";
import { progressFromPagesRead } from "./book-utils";
import { normalizeBook, normalizeBookFormState } from "./normalize";
import type { Book } from "./types";

export type BookFormState = {
  title: string;
  author: string;
  publisher: string;
  pages: string;
  pagesRead: string;
  price: string;
  cover: string;
};

export const EMPTY_BOOK_FORM: BookFormState = {
  title: "",
  author: "",
  publisher: "",
  pages: "",
  pagesRead: "0",
  price: "",
  cover: "",
};

export type BookFormErrors = Partial<Record<keyof BookFormState, string>>;

export function validateBookForm(
  form: BookFormState | Partial<BookFormState>,
): BookFormErrors | null {
  const f = normalizeBookFormState(form);
  const errors: BookFormErrors = {};

  if (!f.title.trim()) errors.title = "El título es obligatorio";
  if (!f.author.trim()) errors.author = "El autor es obligatorio";
  if (!f.publisher.trim()) {
    errors.publisher = "La editorial es obligatoria";
  }

  const pages = Number(f.pages);
  if (!f.pages.trim() || Number.isNaN(pages) || pages < 1) {
    errors.pages = "Indica un número de páginas válido (mín. 1)";
  }

  const read = Number(f.pagesRead);
  if (f.pagesRead.trim() === "" || Number.isNaN(read) || read < 0) {
    errors.pagesRead = "Indica las páginas leídas (mín. 0)";
  } else if (!errors.pages && read > pages) {
    errors.pagesRead = `No puede superar el total (${pages} págs.)`;
  }

  const coverError = coverValidationMessage(f.cover);
  if (coverError) errors.cover = coverError;

  const price = Number(f.price);
  if (f.price.trim() && (Number.isNaN(price) || price < 0)) {
    errors.price = "Indica un precio válido o deja el campo vacío";
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

export function bookFromForm(
  form: BookFormState | Partial<BookFormState>,
  existingBooks: Book[],
  existingId?: string,
): Book {
  const f = normalizeBookFormState(form);
  const pages = Math.round(Number(f.pages));
  const read = Math.round(Number(f.pagesRead));

  return normalizeBook({
    id: existingId ?? `book-${Date.now()}-${existingBooks.length}`,
    title: f.title.trim(),
    author: f.author.trim(),
    publisher: f.publisher.trim(),
    cover: f.cover.trim(),
    pages,
    progress: progressFromPagesRead(read, pages),
    price: f.price.trim() ? Number(f.price) : undefined,
  });
}

export function updateBookFromForm(
  book: Book,
  form: BookFormState | Partial<BookFormState>,
): Book {
  return { ...bookFromForm(form, [], book.id), year: book.year };
}

