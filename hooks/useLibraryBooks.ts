"use client";

import { useCallback, useMemo } from "react";
import { useLibrary } from "@/context/LibraryProvider";
import {
  DEFAULT_LIBRARY_QUERY,
  resolveLibraryBooks,
  type BookFilters,
  type BookFormState,
  type BookSortField,
  type LibraryQuery,
  type LibraryViewMode,
  type SortDirection,
  type WishlistBookFormState,
} from "@/lib/library";

export function useLibraryBooks(
  initialQuery: LibraryQuery = DEFAULT_LIBRARY_QUERY,
) {
  const {
    allBooks,
    query,
    setQuery,
    wishlist,
    addBook: addBookToLibrary,
    updateBook: updateBookInLibrary,
    deleteBook: deleteBookFromLibrary,
    addWishlistBook: addWishlistBookToLibrary,
    updateWishlistBook: updateWishlistBookInLibrary,
    deleteWishlistBook: deleteWishlistBookFromLibrary,
    moveWishlistBookToCollection,
  } = useLibrary();
  const activeQuery = query ?? initialQuery;

  const books = useMemo(
    () => resolveLibraryBooks(allBooks, activeQuery),
    [allBooks, activeQuery],
  );

  const addBook = useCallback(
    (form: BookFormState) => addBookToLibrary(form),
    [addBookToLibrary],
  );

  const updateBook = useCallback(
    (id: string, form: BookFormState) => updateBookInLibrary(id, form),
    [updateBookInLibrary],
  );

  const deleteBook = useCallback(
    (id: string) => deleteBookFromLibrary(id),
    [deleteBookFromLibrary],
  );

  const addWishlistBook = useCallback(
    (form: WishlistBookFormState) => addWishlistBookToLibrary(form),
    [addWishlistBookToLibrary],
  );

  const updateWishlistBook = useCallback(
    (id: string, form: WishlistBookFormState) =>
      updateWishlistBookInLibrary(id, form),
    [updateWishlistBookInLibrary],
  );

  const deleteWishlistBook = useCallback(
    (id: string) => deleteWishlistBookFromLibrary(id),
    [deleteWishlistBookFromLibrary],
  );

  const setSort = useCallback(
    (field: BookSortField, direction?: SortDirection) => {
      setQuery((prev) => ({
        ...prev,
        sort: {
          field,
          direction:
            direction ??
            (prev.sort?.field === field && prev.sort.direction === "asc"
              ? "desc"
              : "asc"),
        },
      }));
    },
    [setQuery],
  );

  const setFilters = useCallback(
    (filters: BookFilters) => {
      setQuery((prev) => ({
        ...prev,
        filters: { ...prev.filters, ...filters },
      }));
    },
    [setQuery],
  );

  const setView = useCallback(
    (view: LibraryViewMode) => {
      setQuery((prev) => ({ ...prev, view }));
    },
    [setQuery],
  );

  const resetQuery = useCallback(() => {
    setQuery(DEFAULT_LIBRARY_QUERY);
  }, [setQuery]);

  return {
    books,
    allBooks,
    query: activeQuery,
    setQuery,
    wishlist,
    addBook,
    updateBook,
    deleteBook,
    addWishlistBook,
    updateWishlistBook,
    deleteWishlistBook,
    moveWishlistBookToCollection,
    setSort,
    setFilters,
    setView,
    resetQuery,
  };
}
