"use client";

import { useCallback } from "react";
import { useLibraryBooks } from "@/hooks/useLibraryBooks";
import {
  EMPTY_BOOK_FORM,
  normalizeBookFormState,
  validateBookForm,
  type BookFormState,
} from "@/lib/library";
import { BookForm } from "./BookForm";
import { Modal } from "./Modal";

type AddBookModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function AddBookModal({ isOpen, onClose }: AddBookModalProps) {
  const { addBook } = useLibraryBooks();

  const handleSubmit = useCallback(
    (form: BookFormState) => {
      const payload = normalizeBookFormState(form);
      const validationErrors = validateBookForm(payload);
      if (validationErrors) return validationErrors;

      const result = addBook(payload);
      if (!result.ok) return result.errors as Record<string, string>;

      onClose();
      return null;
    },
    [addBook, onClose],
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Agregar libro">
      {isOpen ? (
        <>
          <p className="mb-5 text-sm leading-relaxed text-[var(--text-muted)]">
            Sube una portada desde tu dispositivo o pega una URL. El progreso se
            calcula automáticamente según las páginas leídas.
          </p>
          <BookForm
            key="add-book-form"
            initialValues={EMPTY_BOOK_FORM}
            submitLabel="Guardar libro"
            onSubmit={handleSubmit}
            onCancel={onClose}
          />
        </>
      ) : null}
    </Modal>
  );
}
