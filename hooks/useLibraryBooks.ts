"use client";

import { useCallback, useMemo, useState } from "react";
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
} from "@/lib/library";

export function useLibraryBooks(
  initialQuery: LibraryQuery = DEFAULT_LIBRARY_QUERY,
) {
  const {
    allBooks,
    addBook: addBookToLibrary,
    updateBook: updateBookInLibrary,
    deleteBook: deleteBookFromLibrary,
  } = useLibrary();

  const [query, setQuery] = useState<LibraryQuery>(initialQuery);

  const books = useMemo(
    () => resolveLibraryBooks(allBooks, query),
    [allBooks, query],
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

  const setSort = useCallback((field: BookSortField, direction?: SortDirection) => {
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
  }, []);

  const setFilters = useCallback((filters: BookFilters) => {
    setQuery((prev) => ({
      ...prev,
      filters: { ...prev.filters, ...filters },
    }));
  }, []);

  const setView = useCallback((view: LibraryViewMode) => {
    setQuery((prev) => ({ ...prev, view }));
  }, []);

  const resetQuery = useCallback(() => {
    setQuery(DEFAULT_LIBRARY_QUERY);
  }, []);

  return {
    books,
    allBooks,
    query,
    setQuery,
    addBook,
    updateBook,
    deleteBook,
    setSort,
    setFilters,
    setView,
    resetQuery,
  };
}
