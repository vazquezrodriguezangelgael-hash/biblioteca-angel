"use client";

import { useCallback, useState } from "react";
import type { Book } from "@/lib/library";

/** Estado compartido de edición / eliminación entre todas las vistas */
export function useBookLibraryActions() {
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [deletingBook, setDeletingBook] = useState<Book | null>(null);

  const onEdit = useCallback((book: Book) => setEditingBook(book), []);
  const onDelete = useCallback((book: Book) => setDeletingBook(book), []);
  const closeEdit = useCallback(() => setEditingBook(null), []);
  const closeDelete = useCallback(() => setDeletingBook(null), []);

  return {
    editingBook,
    deletingBook,
    onEdit,
    onDelete,
    closeEdit,
    closeDelete,
  };
}
