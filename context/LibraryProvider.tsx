"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { BOOKS } from "@/lib/library/books-data";
import {
  bookFromForm,
  updateBookFromForm,
  validateBookForm,
  type BookFormState,
} from "@/lib/library/book-form";
import { normalizeBook, normalizeBookFormState } from "@/lib/library/normalize";
import type { Book, BookMutationResult } from "@/lib/library/types";

type LibraryContextValue = {
  allBooks: Book[];
  addBook: (form: BookFormState) => BookMutationResult;
  updateBook: (id: string, form: BookFormState) => BookMutationResult;
  deleteBook: (id: string) => void;
};

const LibraryContext = createContext<LibraryContextValue | null>(null);

function toMutationResult(
  errors: ReturnType<typeof validateBookForm>,
): BookMutationResult {
  if (!errors) return { ok: true };
  return { ok: false, errors: errors as Record<string, string> };
}

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [allBooks, setAllBooks] = useState<Book[]>(() =>
    BOOKS.map((book) => normalizeBook(book)),
  );

  const addBook = useCallback((form: BookFormState): BookMutationResult => {
    const normalizedForm = normalizeBookFormState(form);
    const errors = validateBookForm(normalizedForm);
    const result = toMutationResult(errors);
    if (!result.ok) return result;

    setAllBooks((prev) => [
      ...prev,
      normalizeBook(bookFromForm(normalizedForm, prev)),
    ]);
    return { ok: true };
  }, []);

  const updateBook = useCallback(
    (id: string, form: BookFormState): BookMutationResult => {
      const normalizedForm = normalizeBookFormState(form);
      const errors = validateBookForm(normalizedForm);
      const result = toMutationResult(errors);
      if (!result.ok) return result;

      setAllBooks((prev) =>
        prev.map((book) =>
          book.id === id
            ? normalizeBook(updateBookFromForm(book, normalizedForm))
            : book,
        ),
      );
      return { ok: true };
    },
    [],
  );

  const deleteBook = useCallback((id: string) => {
    setAllBooks((prev) => prev.filter((book) => book.id !== id));
  }, []);

  const value = useMemo(
    () => ({ allBooks, addBook, updateBook, deleteBook }),
    [allBooks, addBook, updateBook, deleteBook],
  );

  return (
    <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error("useLibrary debe usarse dentro de LibraryProvider");
  }
  return context;
}
