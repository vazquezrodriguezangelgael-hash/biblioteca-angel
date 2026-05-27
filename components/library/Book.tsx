"use client";

import { useState } from "react";
import type { Book as BookType } from "@/lib/library";
import { formatMoney, formatProgress, getPagesReadCount } from "@/lib/library";
import { BookActions } from "./BookActions";
import { BookProgress } from "./BookProgress";
import { CoverImage } from "./cover/CoverImage";

type BookProps = {
  book: BookType;
  index: number;
  onEdit: (book: BookType) => void;
  onDelete: (book: BookType) => void;
};

const COVER_WIDTH =
  "w-[7.5rem] sm:w-[8.5rem] md:w-[9.25rem]" as const;

export function Book({ book, index, onEdit, onDelete }: BookProps) {
  const [imageError, setImageError] = useState(false);
  const readCount = getPagesReadCount(book.pages, book.progress);

  return (
    <article
      className="book-item group relative flex shrink-0 flex-col"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="book-spine absolute -left-[3px] top-1 bottom-3 w-[3px] rounded-l-sm bg-black/40" />

      <div
        className={`book-cover-wrapper relative aspect-[2/3] ${COVER_WIDTH} overflow-hidden rounded-sm border border-white/[0.06] bg-[var(--bg-elevated)] shadow-[var(--shadow-book)] transition-all duration-500 ease-out group-hover:-translate-y-3 group-hover:rotate-[-1.5deg] group-hover:shadow-[var(--shadow-book-hover)]`}
      >
        {!imageError ? (
          <CoverImage
            src={book.cover}
            alt={`Portada de ${book.title}`}
            sizes="(max-width: 640px) 120px, (max-width: 1024px) 136px, 148px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            onError={() => setImageError(true)}
            priority={index < 3}
          />
        ) : (
          <FallbackCover
            title={book.title}
            author={book.author}
            publisher={book.publisher}
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-white/5 opacity-70 transition-opacity duration-500 group-hover:opacity-50" />

        <BookActions
          onEdit={() => onEdit(book)}
          onDelete={() => onDelete(book)}
        />

        <div className="absolute right-2 top-2 z-[1]">
          <BookProgress progress={book.progress} variant="badge" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-[1] px-2 pb-2">
          <BookProgress progress={book.progress} className="h-0.5" />
        </div>
      </div>

      <div
        className={`mt-3 ${COVER_WIDTH} opacity-100 transition-all duration-500 md:mt-4 md:opacity-0 md:group-hover:opacity-100`}
      >
        <h3 className="font-serif text-sm leading-snug text-[var(--text-primary)] line-clamp-2">
          {book.title}
        </h3>
        <p className="mt-1 text-[11px] text-[var(--text-muted)] line-clamp-1">
          {book.author}
        </p>
        <p className="mt-1 text-[10px] text-[var(--text-muted)]/80 line-clamp-1">
          {book.publisher}
        </p>
        <p className="mt-1.5 text-[10px] tracking-wide text-[var(--accent)]/80">
          {readCount} / {book.pages} págs. · {formatProgress(book.progress)}
        </p>
        {book.price != null ? (
          <p className="mt-1 text-[10px] text-[var(--text-muted)]/70">
            {formatMoney(book.price)}
          </p>
        ) : null}
      </div>
    </article>
  );
}

function FallbackCover({
  title,
  author,
  publisher,
}: {
  title: string;
  author: string;
  publisher: string;
}) {
  return (
    <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#1a1816] to-[#0f0e0d] p-3">
      <p className="font-serif text-xs leading-tight text-[var(--accent)]/90">
        {title}
      </p>
      <div>
        <p className="text-[9px] text-[var(--text-muted)]">{author}</p>
        <p className="mt-0.5 text-[8px] text-[var(--text-muted)]/70">
          {publisher}
        </p>
      </div>
    </div>
  );
}
