"use client";

import {
  createContext,
  useEffect,
  useCallback,
  useContext,
  useMemo,
  useRef,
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
import { generateBookId } from "@/lib/library/book-utils";
import { DEFAULT_LIBRARY_QUERY } from "@/lib/library/query";
import {
  createDefaultLibraryState,
  loadLibraryState,
  saveLibraryState,
} from "@/lib/library/persistence";
import {
  normalizeBook,
  normalizeBookFormState,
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

  /*
   * Keep a ref that always points to the latest state values.
   * This lets the beforeunload handler read the current state without stale
   * closures, and without being included in any useEffect dependency array.
   */
  const latestStateRef = useRef({
    books: allBooks,
    wishlist,
    query,
    ready: false,
  });
  latestStateRef.current = { books: allBooks, wishlist, query, ready: storageReady };

  /* Load persisted state once, client-side, after hydration */
  useEffect(() => {
    const storedState = loadLibraryState();
    setAllBooks(storedState.books);
    setQuery(storedState.query);
    setWishlist(storedState.wishlist);
    setStorageReady(true);
  }, []);

  /* Debounced save — fires on every state change after the initial load */
  useEffect(() => {
    if (!storageReady) return;

    const timeoutId = window.setTimeout(() => {
      const ok = saveLibraryState({ books: allBooks, wishlist, query });
      if (!ok) {
        console.warn(
          "[Biblioteca] El estado no pudo guardarse en localStorage. " +
            "Los cambios pueden perderse al recargar.",
        );
      }
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [allBooks, wishlist, query, storageReady]);

  /*
   * Safety-net save when the tab/window is about to close.
   * This fires synchronously, bypassing the debounce, so changes made
   * within the last 300 ms are not lost if the user closes immediately
   * after adding or editing a book.
   */
  useEffect(() => {
    const handleBeforeUnload = () => {
      const { books, wishlist: wl, query: q, ready } = latestStateRef.current;
      if (!ready) return;
      saveLibraryState({ books, wishlist: wl, query: q });
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []); // empty deps — always reads latest values via latestStateRef

  const addBook = useCallback((form: BookFormState): BookMutationResult => {
    const normalizedForm = normalizeBookFormState(form);
    const errors = validateBookForm(normalizedForm);
    const result = toMutationResult(errors);
    if (!result.ok) return result;

    /*
     * bookFromForm ya llama a normalizeBook internamente.
     * El wrapper normalizeBook(bookFromForm(...)) era una doble normalización
     * innecesaria que no añadía corrección pero oscurecía el flujo de datos.
     */
    setAllBooks((prev) => [...prev, bookFromForm(normalizedForm, prev)]);
    return { ok: true };
  }, []);

  const updateBook = useCallback(
    (id: string, form: BookFormState): BookMutationResult => {
      const normalizedForm = normalizeBookFormState(form);
      const errors = validateBookForm(normalizedForm);
      const result = toMutationResult(errors);
      if (!result.ok) return result;

      /* updateBookFromForm → bookFromForm → normalizeBook: sin doble normalización */
      setAllBooks((prev) =>
        prev.map((book) =>
          book.id === id ? updateBookFromForm(book, normalizedForm) : book,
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

      /* wishlistBookFromForm ya llama a normalizeWishlistBook: sin doble normalización */
      setWishlist((prev) => [...prev, wishlistBookFromForm(form, prev)]);
      return { ok: true };
    },
    [],
  );

  const updateWishlistBook = useCallback(
    (id: string, form: WishlistBookFormState): BookMutationResult => {
      const errors = validateWishlistBookForm(form);
      const result = toMutationResult(errors);
      if (!result.ok) return result;

      /* updateWishlistBookFromForm → wishlistBookFromForm → normalizeWishlistBook */
      setWishlist((prev) =>
        prev.map((book) =>
          book.id === id ? updateWishlistBookFromForm(book, form) : book,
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
        /*
         * La deduplicación por título+autor fue eliminada porque:
         * 1. Fallaba silenciosamente sin informar al usuario.
         * 2. Impedía añadir ediciones diferentes del mismo libro (misma obra, distinta
         *    editorial, portada o paginación) que son libros físicos distintos.
         * Si el usuario quiere consolidar duplicados, puede hacerlo manualmente.
         *
         * El ID usa generateBookId() en lugar de book-${Date.now()}-${books.length}
         * para garantizar unicidad incluso en operaciones rápidas o batches de React.
         */
        return [
          ...books,
          normalizeBook({
            id: generateBookId(),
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
