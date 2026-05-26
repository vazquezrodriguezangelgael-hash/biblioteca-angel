"use client";

import { useLibraryBooks } from "@/hooks/useLibraryBooks";
import { DEFAULT_VIEW_MODE } from "@/lib/library";
import { AddBookButton } from "./AddBookButton";
import { LibraryViewRenderer } from "./views/LibraryViewRenderer";

export function LibrarySection() {
  const { books, query, setView } = useLibraryBooks();

  const completedCount = books.filter((b) => b.progress >= 100).length;
  const activeView = query.view ?? DEFAULT_VIEW_MODE;

  return (
    <section
      id="mi-biblioteca"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
            Colección curada
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Mi Biblioteca
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            Explora tu colección en distintos modos: tarjetas con portadas o una
            estantería con lomos como en una biblioteca real.
          </p>
        </div>
        <AddBookButton />
      </div>

      <LibraryViewRenderer
        books={books}
        activeView={activeView}
        onViewChange={setView}
      />

      <p className="mt-12 text-center text-xs tracking-wide text-[var(--text-muted)]/60">
        {books.length} títulos · {completedCount} completados
      </p>
    </section>
  );
}
