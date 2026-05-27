"use client";

import {
  createContext,
  useEffect,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";
import {
  bookFromForm,
  updateBookFromForm,
  validateBookForm,
  type BookFormState,
} from "@/lib/library/book-form";
import {
  updateWishlistBookFromForm,
  validateWishlistBookForm,
  wishlistBookFromForm,
  type WishlistBookFormState,
} from "@/lib/library/wishlist-form";
import { DEFAULT_LIBRARY_QUERY } from "@/lib/library/query";
import {
  createDefaultLibraryState,
  loadLibraryState,
  saveLibraryState,
} from "@/lib/library/persistence";
import {
  normalizeBook,
  normalizeBookFormState,
  normalizeWishlistBook,
} from "@/lib/library/normalize";
import type {
  Book,
  BookMutationResult,
  LibraryQuery,
  WishlistBook,
} from "@/lib/library/types";

type LibraryContextValue = {
  allBooks: Book[];
  query: LibraryQuery;
  setQuery: Dispatch<SetStateAction<LibraryQuery>>;
  wishlist: WishlistBook[];
  addBook: (form: BookFormState) => BookMutationResult;
  updateBook: (id: string, form: BookFormState) => BookMutationResult;
  deleteBook: (id: string) => void;
  addWishlistBook: (form: WishlistBookFormState) => BookMutationResult;
  updateWishlistBook: (id: string, form: WishlistBookFormState) => BookMutationResult;
  deleteWishlistBook: (id: string) => void;
  moveWishlistBookToCollection: (id: string) => void;
};

const LibraryContext = createContext<LibraryContextValue | null>(null);

function toMutationResult(
  errors: Partial<Record<string, string>> | null,
): BookMutationResult {
  if (!errors) return { ok: true };
  return { ok: false, errors: errors as Record<string, string> };
}

export function LibraryProvider({ children }: { children: ReactNode }) {
  const defaultState = useMemo(() => createDefaultLibraryState(), []);

  const [allBooks, setAllBooks] = useState<Book[]>(() =>
    defaultState.books,
  );
  const [query, setQuery] = useState<LibraryQuery>(() => ({
    ...DEFAULT_LIBRARY_QUERY,
  }));
  const [wishlist, setWishlist] = useState<WishlistBook[]>([]);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    const storedState = loadLibraryState();
    setAllBooks(storedState.books);
    setQuery(storedState.query);
    setWishlist(storedState.wishlist);
    setStorageReady(true);
  }, []);

  useEffect(() => {
    if (!storageReady) return;

    const timeoutId = window.setTimeout(() => {
      saveLibraryState({ books: allBooks, wishlist, query });
    }, 150);

    return () => window.clearTimeout(timeoutId);
  }, [allBooks, wishlist, query, storageReady]);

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

  const addWishlistBook = useCallback(
    (form: WishlistBookFormState): BookMutationResult => {
      const errors = validateWishlistBookForm(form);
      const result = toMutationResult(errors);
      if (!result.ok) return result;

      setWishlist((prev) => [
        ...prev,
        normalizeWishlistBook(wishlistBookFromForm(form, prev)),
      ]);
      return { ok: true };
    },
    [],
  );

  const updateWishlistBook = useCallback(
    (id: string, form: WishlistBookFormState): BookMutationResult => {
      const errors = validateWishlistBookForm(form);
      const result = toMutationResult(errors);
      if (!result.ok) return result;

      setWishlist((prev) =>
        prev.map((book) =>
          book.id === id
            ? normalizeWishlistBook(updateWishlistBookFromForm(book, form))
            : book,
        ),
      );
      return { ok: true };
    },
    [],
  );

  const deleteWishlistBook = useCallback((id: string) => {
    setWishlist((prev) => prev.filter((book) => book.id !== id));
  }, []);

  const moveWishlistBookToCollection = useCallback(
    (id: string) => {
      const bookToMove = wishlist.find((book) => book.id === id);
      if (!bookToMove) return;

      setWishlist((prev) => prev.filter((book) => book.id !== id));
      setAllBooks((books) => {
        const duplicate = books.some(
          (book) =>
            book.title.trim().toLowerCase() ===
              bookToMove.title.trim().toLowerCase() &&
            book.author.trim().toLowerCase() ===
              bookToMove.author.trim().toLowerCase(),
        );
        if (duplicate) return books;

        return [
          ...books,
          normalizeBook({
            id: `book-${Date.now()}-${books.length}`,
            title: bookToMove.title,
            author: bookToMove.author,
            publisher: bookToMove.publisher,
            cover: bookToMove.cover,
            pages: bookToMove.pages,
            progress: 0,
            price: bookToMove.price,
          }),
        ];
      });
    },
    [wishlist],
  );

  const value = useMemo(
    () => ({
      allBooks,
      query,
      setQuery,
      wishlist,
      addBook,
      updateBook,
      deleteBook,
      addWishlistBook,
      updateWishlistBook,
      deleteWishlistBook,
      moveWishlistBookToCollection,
    }),
    [
      allBooks,
      query,
      wishlist,
      addBook,
      updateBook,
      deleteBook,
      addWishlistBook,
      updateWishlistBook,
      deleteWishlistBook,
      moveWishlistBookToCollection,
    ],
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
