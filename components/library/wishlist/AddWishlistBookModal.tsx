"use client";

import { useCallback } from "react";
import { useLibraryBooks } from "@/hooks/useLibraryBooks";
import {
  EMPTY_WISHLIST_BOOK_FORM,
  normalizeWishlistBookFormState,
  validateWishlistBookForm,
  type WishlistBookFormState,
} from "@/lib/library";
import { Modal } from "../Modal";
import { WishlistBookForm } from "./WishlistBookForm";

type AddWishlistBookModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function AddWishlistBookModal({
  isOpen,
  onClose,
}: AddWishlistBookModalProps) {
  const { addWishlistBook } = useLibraryBooks();

  const handleSubmit = useCallback(
    (form: WishlistBookFormState) => {
      const payload = normalizeWishlistBookFormState(form);
      const validationErrors = validateWishlistBookForm(payload);
      if (validationErrors) return validationErrors;

      const result = addWishlistBook(payload);
      if (!result.ok) return result.errors as Record<string, string>;

      onClose();
      return null;
    },
    [addWishlistBook, onClose],
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Agregar a wishlist">
      {isOpen ? (
        <>
          <p className="mb-5 text-sm leading-relaxed text-[var(--text-muted)]">
            Guarda libros que quieres comprar, junto con precio, prioridad y notas.
          </p>
          <WishlistBookForm
            initialValues={EMPTY_WISHLIST_BOOK_FORM}
            submitLabel="Guardar deseo"
            onSubmit={handleSubmit}
            onCancel={onClose}
          />
        </>
      ) : null}
    </Modal>
  );
}
