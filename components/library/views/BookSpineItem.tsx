"use client";

import type { Book } from "@/lib/library";
import { formatProgress, spineStyleForBook } from "@/lib/library";
import { SpineCoverReveal } from "./SpineCoverReveal";

type BookSpineItemProps = {
  book: Book;
  index: number;
  isSelected: boolean;
  showPreview: boolean;
  hoverHandlers: {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onFocus: () => void;
    onBlur: () => void;
  };
  onSelect: (book: Book) => void;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
};

export function BookSpineItem({
  book,
  index,
  isSelected,
  showPreview,
  hoverHandlers,
  onSelect,
  onEdit,
  onDelete,
}: BookSpineItemProps) {
  const spine = spineStyleForBook(book);
  const isHighlighted = showPreview || isSelected;

  return (
    <article
      className={`book-spine-item ${isHighlighted ? "is-revealed" : ""} ${isSelected ? "is-selected" : ""}`}
      style={{
        width: spine.widthPx,
        animationDelay: `${index * 45}ms`,
      }}
    >
      <SpineCoverReveal
        book={book}
        accent={spine.accent}
        visible={isHighlighted}
        pinned={isSelected}
        onEdit={() => onEdit(book)}
        onDelete={() => onDelete(book)}
      />

      <button
        type="button"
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
