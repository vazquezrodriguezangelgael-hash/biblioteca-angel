"use client";

import { useCallback } from "react";
import { useLibraryBooks } from "@/hooks/useLibraryBooks";
import type { WishlistBook } from "@/lib/library";
import { Modal } from "../Modal";

type DeleteWishlistBookModalProps = {
  book: WishlistBook | null;
  onClose: () => void;
};

export function DeleteWishlistBookModal({
  book,
  onClose,
}: DeleteWishlistBookModalProps) {
  const { deleteWishlistBook } = useLibraryBooks();

  const handleConfirm = useCallback(() => {
    if (!book) return;
    deleteWishlistBook(book.id);
    onClose();
  }, [book, deleteWishlistBook, onClose]);

  return (
    <Modal isOpen={book !== null} onClose={onClose} title="Eliminar deseo">
      {book ? (
        <>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            ¿Eliminar{" "}
            <span className="font-medium text-[var(--text-primary)]">
              {book.title}
            </span>{" "}
            de tu wishlist?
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
              className="rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2.5 text-sm font-medium text-red-300 transition-colors hover:border-red-500/50 hover:bg-red-500/20"
            >
              Sí, eliminar
            </button>
          </div>
        </>
      ) : null}
    </Modal>
  );
}
