"use client";

import { useCallback, useMemo } from "react";
import { useLibraryBooks } from "@/hooks/useLibraryBooks";
import {
  bookToFormState,
  EMPTY_BOOK_FORM,
  normalizeBook,
  normalizeBookFormState,
  validateBookForm,
  type Book,
  type BookFormState,
} from "@/lib/library";
import { BookForm } from "./BookForm";
import { Modal } from "./Modal";

type EditBookModalProps = {
  book: Book | null;
  onClose: () => void;
};

export function EditBookModal({ book, onClose }: EditBookModalProps) {
  const { updateBook } = useLibraryBooks();
  const isOpen = book !== null;

  const safeBook = useMemo(() => {
    if (!book) return null;
    return normalizeBook(book);
  }, [book]);

  const initialFormValues = useMemo(
    () => (safeBook ? bookToFormState(safeBook) : EMPTY_BOOK_FORM),
    [safeBook],
  );

  const handleSubmit = useCallback(
    (form: BookFormState) => {
      if (!safeBook) return null;

      const payload = normalizeBookFormState(form);
      const validationErrors = validateBookForm(payload);
      if (validationErrors) return validationErrors;

      const result = updateBook(safeBook.id, payload);
      if (!result.ok) return result.errors as Record<string, string>;

      onClose();
      return null;
    },
    [safeBook, updateBook, onClose],
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Editar libro">
      {safeBook ? (
        <>
          <p className="mb-5 text-sm leading-relaxed text-[var(--text-muted)]">
            Modifica los datos de{" "}
            <span className="text-[var(--text-primary)]">{safeBook.title}</span>.
            Puedes cambiar la portada subiendo una imagen o actualizando la URL.
          </p>
          <BookForm
            key={safeBook.id}
            initialValues={initialFormValues}
            submitLabel="Guardar cambios"
            onSubmit={handleSubmit}
            onCancel={onClose}
          />
        </>
      ) : null}
    </Modal>
  );
}
