"use client";

import { useState } from "react";
import type { Book } from "@/lib/library";
import { formatMoney, formatProgress, getPagesReadCount } from "@/lib/library";
import { BookActions } from "../BookActions";
import { BookProgress } from "../BookProgress";
import { CoverImage } from "../cover/CoverImage";

type BookCoverCardProps = {
  book: Book;
  index: number;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
};

export function BookCoverCard({
  book,
  index,
  onEdit,
  onDelete,
}: BookCoverCardProps) {
  const [imageError, setImageError] = useState(false);
  const readCount = getPagesReadCount(book.pages, book.progress);

  return (
    <article
      className="book-item group relative flex flex-col"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-md border border-white/[0.06] bg-[var(--bg-elevated)] shadow-[var(--shadow-book)] transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-[var(--shadow-book-hover)]">
        {!imageError ? (
          <CoverImage
            src={book.cover}
            alt={`Portada de ${book.title}`}
            fit="contain"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px"
            className="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            onError={() => setImageError(true)}
            priority={index < 4}
          />
        ) : (
          <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#1a1816] to-[#0f0e0d] p-4">
            <p className="font-serif text-sm text-[var(--accent)]/90">{book.title}</p>
            <p className="text-xs text-[var(--text-muted)]">{book.author}</p>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-white/5" />

        <div className="absolute right-2 top-2 z-10">
          <BookProgress progress={book.progress} variant="badge" />
        </div>

        <BookActions onEdit={() => onEdit(book)} onDelete={() => onDelete(book)} />

        <div className="absolute bottom-0 left-0 right-0 z-[1] px-3 pb-3">
          <BookProgress progress={book.progress} className="h-0.5" />
        </div>
      </div>

      <div className="mt-4 px-0.5">
        <h3 className="font-serif text-base leading-snug text-[var(--text-primary)] line-clamp-2">
          {book.title}
        </h3>
        <p className="mt-1 text-sm text-[var(--text-muted)] line-clamp-1">
          {book.author}
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]/70 line-clamp-1">
          {book.publisher}
        </p>
        <p className="mt-2 text-[11px] tracking-wide text-[var(--accent)]/80">
          {readCount} / {book.pages} págs. · {formatProgress(book.progress)}
        </p>
        {book.price != null ? (
          <p className="mt-1 text-[11px] text-[var(--text-muted)]/70">
            Valor: <span className="text-[var(--accent)]">{formatMoney(book.price)}</span>
          </p>
        ) : null}
      </div>
    </article>
  );
}
