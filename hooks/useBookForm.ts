"use client";

import { useCallback, useState } from "react";
import {
  EMPTY_BOOK_FORM,
  normalizeBookFormState,
  normalizeFormErrors,
  type BookFormErrors,
  type BookFormState,
} from "@/lib/library";
import { toControlledInputValue } from "@/lib/library/form-input";

type UseBookFormOptions = {
  initialValues?: Partial<BookFormState> | null;
};

export function useBookForm({ initialValues }: UseBookFormOptions = {}) {
  const [form, setForm] = useState<BookFormState>(() =>
    normalizeBookFormState(initialValues ?? EMPTY_BOOK_FORM),
  );
  const [errors, setErrors] = useState<BookFormErrors>({});

  const setField = useCallback(
    (name: keyof BookFormState, value: unknown) => {
      const fallback = name === "pagesRead" ? "0" : "";
      const safeValue = toControlledInputValue(value, fallback);

      setForm((prev) =>
        normalizeBookFormState({ ...prev, [name]: safeValue }),
      );

      setErrors((prev) => {
        if (!prev[name]) return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      });
    },
    [],
  );

  const setFormErrors = useCallback(
    (nextErrors: BookFormErrors | null) => {
      setErrors(normalizeFormErrors(nextErrors));
    },
    [],
  );

  const resetForm = useCallback(
    (values?: Partial<BookFormState> | null) => {
      setForm(normalizeBookFormState(values ?? EMPTY_BOOK_FORM));
      setErrors({});
    },
    [],
  );

  const getNormalizedForm = useCallback(
    (): BookFormState => normalizeBookFormState(form),
    [form],
  );

  return {
    form,
    errors,
    setField,
    setFormErrors,
    resetForm,
    getNormalizedForm,
  };
}
