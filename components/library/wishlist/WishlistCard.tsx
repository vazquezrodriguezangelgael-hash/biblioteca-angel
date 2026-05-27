"use client";

import { useState } from "react";
import { formatMoney, type WishlistBook } from "@/lib/library";
import { CoverImage } from "../cover/CoverImage";

type WishlistCardProps = {
  book: WishlistBook;
  onEdit: (book: WishlistBook) => void;
  onDelete: (book: WishlistBook) => void;
  onMoveToCollection: (book: WishlistBook) => void;
};

const PRIORITY_LABELS = {
  high: "Alta",
  medium: "Media",
  low: "Baja",
} as const;

export function WishlistCard({
  book,
  onEdit,
  onDelete,
  onMoveToCollection,
}: WishlistCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 p-3 transition-colors hover:border-[var(--accent)]/20">
      <div className="flex gap-4">
        <div className="relative aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-sm border border-white/[0.06] bg-[var(--bg-primary)] shadow-[var(--shadow-book)]">
          {!imageError && book.cover.trim() ? (
            <CoverImage
              src={book.cover}
              alt={`Portada de ${book.title}`}
              sizes="80px"
              className="object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex h-full items-center justify-center p-2 text-center font-serif text-xs text-[var(--accent)]/80">
              {book.title}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-serif text-lg leading-tight text-[var(--text-primary)] line-clamp-2">
                {book.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)] line-clamp-1">
                {book.author}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]/70 line-clamp-1">
                {book.publisher}
              </p>
            </div>
            {book.priority ? (
              <span className="rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/5 px-2 py-0.5 text-[10px] text-[var(--accent)]">
                {PRIORITY_LABELS[book.priority]}
              </span>
            ) : null}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            {book.price != null ? (
              <span className="text-[var(--accent)]">{formatMoney(book.price)}</span>
            ) : (
              <span className="text-[var(--text-muted)]/60">Sin precio</span>
            )}
            <span className="text-[var(--text-muted)]/70">· {book.pages} págs.</span>
            {book.notes ? (
              <span className="text-[var(--text-muted)]/70 line-clamp-1">
                · {book.notes}
              </span>
            ) : null}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onMoveToCollection(book)}
              className="rounded-full bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-[#0a0908] transition-colors hover:bg-[var(--accent)]/90"
            >
              Mover a colección
            </button>
            <button
              type="button"
              onClick={() => onEdit(book)}
              className="rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--accent)]/30 hover:text-[var(--accent)]"
            >
              Editar
            </button>
            <button
              type="button"
              onClick={() => onDelete(book)}
              className="rounded-full border border-red-500/20 px-3 py-1.5 text-xs text-red-300/80 transition-colors hover:border-red-500/40 hover:bg-red-500/10"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
