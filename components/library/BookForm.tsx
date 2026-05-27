"use client";

import { useMemo, type FormEvent } from "react";
import { useBookForm } from "@/hooks/useBookForm";
import {
  EMPTY_BOOK_FORM,
  formatProgress,
  normalizeBookFormState,
  progressFromPagesRead,
  type BookFormErrors,
  type BookFormState,
} from "@/lib/library";
import { CoverInput } from "./cover/CoverInput";
import { FormField } from "./FormField";

const TEXT_FIELDS: {
  name: keyof Omit<BookFormState, "cover">;
  label: string;
  type: string;
  placeholder: string;
  min?: number;
  max?: number;
  step?: string;
}[] = [
  { name: "title", label: "Título", type: "text", placeholder: "Ej. Cien años de soledad" },
  { name: "author", label: "Autor", type: "text", placeholder: "Ej. Gabriel García Márquez" },
  { name: "publisher", label: "Editorial", type: "text", placeholder: "Ej. Debolsillo" },
  { name: "pages", label: "Páginas totales", type: "number", placeholder: "320", min: 1 },
  {
    name: "pagesRead",
    label: "Páginas leídas",
    type: "number",
    placeholder: "0",
    min: 0,
  },
  {
    name: "price",
    label: "Precio opcional",
    type: "number",
    placeholder: "0.00",
    min: 0,
    step: "0.01",
  },
];

type BookFormProps = {
  initialValues?: Partial<BookFormState> | null;
  submitLabel: string;
  onSubmit: (form: BookFormState) => BookFormErrors | null;
  onCancel: () => void;
};

export function BookForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}: BookFormProps) {
  const { form, errors, setField, setFormErrors, getNormalizedForm } =
    useBookForm({
      initialValues: normalizeBookFormState(initialValues ?? EMPTY_BOOK_FORM),
    });

  const progressHint = useMemo(() => {
    const total = Number(form.pages);
    const read = Number(form.pagesRead);
    if (total > 0 && !Number.isNaN(read) && read >= 0 && read <= total) {
      return `Progreso calculado: ${formatProgress(progressFromPagesRead(read, total))}`;
    }
    return undefined;
  }, [form.pages, form.pagesRead]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const payload = getNormalizedForm();
    const validationErrors = onSubmit(payload);
    if (validationErrors) {
      setFormErrors(validationErrors);
      return;
    }
    setFormErrors(null);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <CoverInput
        value={form.cover}
        onChange={(cover) => setField("cover", cover)}
        error={errors.cover}
      />

      {TEXT_FIELDS.map(({ name, label, type, placeholder, min, max, step }) => (
        <FormField
          key={name}
          id={name}
          label={label}
          type={type}
          placeholder={placeholder}
          value={form[name]}
          error={errors[name]}
          hint={name === "pagesRead" ? progressHint : undefined}
          min={min}
          step={step}
          max={
            name === "pagesRead" && form.pages
              ? Number(form.pages)
              : max
          }
          onChange={(value) => setField(name, value)}
        />
      ))}

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-[var(--border-subtle)] px-5 py-2.5 text-sm text-[var(--text-muted)] transition-colors hover:border-white/10 hover:text-[var(--text-primary)]"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[#0a0908] transition-all hover:bg-[var(--accent)]/90 hover:shadow-[0_4px_20px_rgba(201,169,98,0.25)]"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
