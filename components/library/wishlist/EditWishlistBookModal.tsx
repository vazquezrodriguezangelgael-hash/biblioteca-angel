"use client";

import { useCallback, useMemo } from "react";
import { useLibraryBooks } from "@/hooks/useLibraryBooks";
import {
  validateWishlistBookForm,
  wishlistBookToFormState,
  type WishlistBook,
  type WishlistBookFormState,
} from "@/lib/library";
import { Modal } from "../Modal";
import { WishlistBookForm } from "./WishlistBookForm";

type EditWishlistBookModalProps = {
  book: WishlistBook | null;
  onClose: () => void;
};

export function EditWishlistBookModal({
  book,
  onClose,
}: EditWishlistBookModalProps) {
  const { updateWishlistBook } = useLibraryBooks();
  const initialValues = useMemo(
    () => (book ? wishlistBookToFormState(book) : null),
    [book],
  );

  const handleSubmit = useCallback(
    (form: WishlistBookFormState) => {
      if (!book) return null;
      const validationErrors = validateWishlistBookForm(form);
      if (validationErrors) return validationErrors;

      const result = updateWishlistBook(book.id, form);
      if (!result.ok) return result.errors as Record<string, string>;

      onClose();
      return null;
    },
    [book, updateWishlistBook, onClose],
  );

  return (
    <Modal isOpen={book !== null} onClose={onClose} title="Editar wishlist">
      {book && initialValues ? (
        <WishlistBookForm
          key={book.id}
          initialValues={initialValues}
          submitLabel="Guardar cambios"
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      ) : null}
    </Modal>
  );
}
