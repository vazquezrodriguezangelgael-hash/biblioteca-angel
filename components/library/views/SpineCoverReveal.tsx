"use client";

import { memo, useState } from "react";
import type { Book } from "@/lib/library";
import { formatProgress, getPagesReadCount } from "@/lib/library";
import { BookProgress } from "../BookProgress";
import { CoverImage } from "../cover/CoverImage";

type SpineCoverRevealProps = {
  book: Book;
  accent: string;
  visible: boolean;
  pinned?: boolean;
  onEdit: () => void;
  onDelete: () => void;
};

function SpineCoverRevealComponent({
  book,
  accent,
  visible,
  pinned = false,
  onEdit,
  onDelete,
}: SpineCoverRevealProps) {
  const [imageError, setImageError] = useState(false);
  const readCount = getPagesReadCount(book.pages, book.progress);

  if (!visible) return null;

  return (
    <div className="book-spine-reveal-card">
      <div className="book-spine-reveal-cover">
        {!imageError && book.cover.trim() ? (
          <CoverImage
            src={book.cover}
            alt={`Portada de ${book.title}`}
            fit="cover"
            position="object-top"
            sizes="140px"
            onError={() => setImageError(true)}
          />
        ) : (
          <div
            className="flex h-full flex-col items-center justify-center gap-2 p-3 text-center"
            style={{ color: accent }}
          >
            <span className="font-serif text-xs leading-tight line-clamp-4">
              {book.title}
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/[0.04]" />
        <div className="pointer-events-none absolute right-2 top-2">
          <BookProgress progress={book.progress} variant="badge" />
        </div>
      </div>

      <div className="book-spine-reveal-body">
        <h4 className="font-serif text-sm leading-snug text-[var(--text-primary)] line-clamp-2">
          {book.title}
        </h4>
        <p className="mt-1 text-xs text-[var(--text-muted)] line-clamp-1">
          {book.author}
        </p>
        <p className="mt-2 text-[10px] tracking-wide" style={{ color: accent }}>
          {readCount} / {book.pages} págs. · {formatProgress(book.progress)}
        </p>

        {pinned ? (
          <div className="book-spine-reveal-actions mt-3 flex gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-[10px] text-[var(--text-muted)] transition-[color,border-color] duration-150 hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
            >
              Editar
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="rounded-full border border-red-500/25 px-3 py-1 text-[10px] text-red-300/90 transition-[color,border-color,background-color] duration-150 hover:border-red-500/40 hover:bg-red-500/10"
            >
              Eliminar
            </button>
          </div>
        ) : (
          <p className="mt-2 text-[10px] text-[var(--text-muted)]/50">
            Clic en el lomo para fijar
          </p>
        )}
      </div>
      <div className="book-spine-reveal-arrow pointer-events-none" aria-hidden />
    </div>
  );
}

export const SpineCoverReveal = memo(SpineCoverRevealComponent);
