"use client";

import { useCallback } from "react";
import { useLibraryBooks } from "@/hooks/useLibraryBooks";
import type { Book } from "@/lib/library";
import { normalizeBook } from "@/lib/library";
import { Modal } from "./Modal";

type DeleteBookModalProps = {
  book: Book | null;
  onClose: () => void;
};

export function DeleteBookModal({ book, onClose }: DeleteBookModalProps) {
  const { deleteBook } = useLibraryBooks();
  const isOpen = book !== null;

  const safeBook = book ? normalizeBook(book) : null;

  const handleConfirm = useCallback(() => {
    if (!safeBook) return;
    deleteBook(safeBook.id);
    onClose();
  }, [safeBook, deleteBook, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Eliminar libro">
      {safeBook ? (
        <>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            ¿Seguro que quieres eliminar{" "}
            <span className="font-medium text-[var(--text-primary)]">
              {safeBook.title}
            </span>{" "}
            de tu biblioteca? Esta acción no se puede deshacer.
          </p>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[var(--border-subtle)] px-5 py-2.5 text-sm text-[var(--text-muted)] transition-colors hover:border-white/10 hover:text-[var(--text-primary)]"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2.5 text-sm font-medium text-red-300 transition-all hover:border-red-500/50 hover:bg-red-500/20"
            >
              Sí, eliminar
            </button>
          </div>
        </>
      ) : null}
    </Modal>
  );
}
