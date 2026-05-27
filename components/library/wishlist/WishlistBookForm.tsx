"use client";

import { useState, type FormEvent } from "react";
import {
  EMPTY_WISHLIST_BOOK_FORM,
  normalizeWishlistBookFormState,
  type WishlistBookFormErrors,
  type WishlistBookFormState,
} from "@/lib/library";
import { CoverInput } from "../cover/CoverInput";
import { FormField } from "../FormField";

type WishlistBookFormProps = {
  initialValues?: Partial<WishlistBookFormState> | null;
  submitLabel: string;
  onSubmit: (form: WishlistBookFormState) => WishlistBookFormErrors | null;
  onCancel: () => void;
};

export function WishlistBookForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}: WishlistBookFormProps) {
  const [form, setForm] = useState<WishlistBookFormState>(() =>
    normalizeWishlistBookFormState(initialValues ?? EMPTY_WISHLIST_BOOK_FORM),
  );
  const [errors, setErrors] = useState<WishlistBookFormErrors>({});

  const setField = (name: keyof WishlistBookFormState, value: string) => {
    setForm((prev) => normalizeWishlistBookFormState({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const payload = normalizeWishlistBookFormState(form);
    const validationErrors = onSubmit(payload);
    if (validationErrors) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <CoverInput
        value={form.cover}
        onChange={(cover) => setField("cover", cover)}
        error={errors.cover}
      />

      <FormField
        id="wishlist-title"
        label="Título"
        type="text"
        placeholder="Libro que quieres comprar"
        value={form.title}
        error={errors.title}
        onChange={(value) => setField("title", value)}
      />
      <FormField
        id="wishlist-author"
        label="Autor"
        type="text"
        placeholder="Autor"
        value={form.author}
        error={errors.author}
        onChange={(value) => setField("author", value)}
      />
      <FormField
        id="wishlist-publisher"
        label="Editorial"
        type="text"
        placeholder="Editorial"
        value={form.publisher}
        error={errors.publisher}
        onChange={(value) => setField("publisher", value)}
      />
      <FormField
        id="wishlist-price"
        label="Precio opcional"
        type="number"
        placeholder="0.00"
        value={form.price}
        error={errors.price}
        min={0}
        step="0.01"
        onChange={(value) => setField("price", value)}
      />
      <FormField
        id="wishlist-pages"
        label="Páginas"
        type="number"
        placeholder="320"
        value={form.pages}
        error={errors.pages}
        min={1}
        onChange={(value) => setField("pages", value)}
      />

      <div>
        <label
          htmlFor="wishlist-priority"
          className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]"
        >
          Prioridad
        </label>
        <select
          id="wishlist-priority"
          value={form.priority}
          onChange={(e) => setField("priority", e.target.value)}
          className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors hover:border-white/10 focus:border-[var(--accent)]/50 focus:ring-1 focus:ring-[var(--accent)]/20"
        >
          <option value="">Sin prioridad</option>
          <option value="high">Alta</option>
          <option value="medium">Media</option>
          <option value="low">Baja</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="wishlist-notes"
          className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]"
        >
          Notas
        </label>
        <textarea
          id="wishlist-notes"
          value={form.notes}
          placeholder="Edición, tienda, motivo..."
          rows={3}
          onChange={(e) => setField("notes", e.target.value)}
          className="w-full resize-none rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/40 outline-none transition-colors hover:border-white/10 focus:border-[var(--accent)]/50 focus:ring-1 focus:ring-[var(--accent)]/20"
        />
      </div>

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
