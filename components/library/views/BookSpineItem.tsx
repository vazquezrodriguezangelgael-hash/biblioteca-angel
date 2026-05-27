"use client";

import { memo, useMemo } from "react";
import type { Book } from "@/lib/library";
import { formatProgress, spineStyleForBook } from "@/lib/library";

type BookSpineItemProps = {
  book: Book;
  isActive: boolean;
  isSelected: boolean;
  registerAnchor: (id: string, el: HTMLButtonElement | null) => void;
  hoverHandlers: {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onFocus: () => void;
    onBlur: () => void;
  };
  onSelect: (book: Book) => void;
};

function BookSpineItemComponent({
  book,
  isActive,
  isSelected,
  registerAnchor,
  hoverHandlers,
  onSelect,
}: BookSpineItemProps) {
  const spine = useMemo(() => spineStyleForBook(book), [book.id, book.pages]);

  return (
    <article
      className={`book-spine-item ${isActive ? "is-active" : ""} ${isSelected ? "is-selected" : ""}`}
      style={{ width: spine.widthPx }}
    >
      <button
        type="button"
        ref={(el) => registerAnchor(book.id, el)}
        className="book-spine-trigger"
        onClick={() => onSelect(book)}
        aria-pressed={isSelected}
        aria-label={`${book.title}, ${book.author}. ${formatProgress(book.progress)} leído`}
        {...hoverHandlers}
      >
        <div
          className="book-spine-body"
          style={{
            width: spine.widthPx,
            height: spine.heightPx,
            background: spine.background,
            boxShadow: spine.shadow,
          }}
        >
          <div
            className="book-spine-edge-light pointer-events-none"
            style={{ background: spine.edgeHighlight }}
            aria-hidden
          />

          <div className="book-spine-headband book-spine-headband--top" aria-hidden />
          <div className="book-spine-headband book-spine-headband--bottom" aria-hidden />

          <div className="book-spine-text pointer-events-none">
            <span
              className="book-spine-title"
              style={{ color: spine.accent }}
              title={book.title}
            >
              {book.title}
            </span>
            <span
              className="book-spine-author"
              style={{ color: spine.authorColor }}
              title={book.author}
            >
              {book.author}
            </span>
          </div>

          <span className="book-spine-pages pointer-events-none">{book.pages}</span>
        </div>
      </button>

      <div className="book-spine-foot-shadow pointer-events-none" aria-hidden />
    </article>
  );
}

export const BookSpineItem = memo(BookSpineItemComponent);
