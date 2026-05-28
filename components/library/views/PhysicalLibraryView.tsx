"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useFloatingAnchorPosition } from "@/hooks/useFloatingAnchorPosition";
import { useHoverIntent } from "@/hooks/useHoverIntent";
import { useShelfRows } from "@/hooks/useShelfRows";
import type { Book } from "@/lib/library";
import { BookSpineItem } from "./BookSpineItem";
import { SpineFloatingPreview } from "./SpineFloatingPreview";

type PhysicalLibraryViewProps = {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
};

export function PhysicalLibraryView({
  books,
  onEdit,
  onDelete,
}: PhysicalLibraryViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const anchorsRef = useRef<Map<string, HTMLButtonElement>>(new Map());

  const { activeId: hoveredId, bind, clear } = useHoverIntent<string>({
    showDelay: 0,
    hideDelay: 32,
  });

  const previewId = selectedId ?? hoveredId;
  const previewBook = useMemo(
    () => (previewId ? books.find((b) => b.id === previewId) : null),
    [books, previewId],
  );

  const anchorEl = previewId ? anchorsRef.current.get(previewId) ?? null : null;
  const position = useFloatingAnchorPosition(anchorEl, Boolean(previewBook));

  const registerAnchor = useCallback((id: string, el: HTMLButtonElement | null) => {
    if (el) anchorsRef.current.set(id, el);
    else anchorsRef.current.delete(id);
  }, []);

  const handleSelect = useCallback((book: Book) => {
    setSelectedId((prev) => (prev === book.id ? null : book.id));
  }, []);

  /* Distributes books across shelf rows based on the container's measured width */
  const { rows, containerRef } = useShelfRows(books);

  useEffect(() => {
    const handleOutsidePointer = (event: PointerEvent) => {
      if (!outerRef.current?.contains(event.target as Node)) {
        const pinnedPanel = document.querySelector(".spine-floating-preview.is-pinned");
        if (pinnedPanel?.contains(event.target as Node)) return;
        setSelectedId(null);
        clear();
      }
    };
    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => document.removeEventListener("pointerdown", handleOutsidePointer);
  }, [clear]);

  return (
    <div ref={outerRef} className="physical-library mt-8">
      {previewBook && position && (
        <SpineFloatingPreview
          book={previewBook}
          position={position}
          visible
          pinned={selectedId === previewBook.id}
          onEdit={() => onEdit(previewBook)}
          onDelete={() => onDelete(previewBook)}
        />
      )}

      <div ref={containerRef} className="physical-library-room">
        <div className="physical-library-wall" aria-hidden />

        {rows.map((rowBooks, rowIndex) => (
          <div
            key={rowIndex}
            className="physical-shelf-section"
          >
            <div
              className={`physical-library-row${
                rowIndex === 0 ? " physical-library-row--first" : ""
              }`}
            >
              {rowBooks.map((book) => (
                <BookSpineItem
                  key={book.id}
                  book={book}
                  isActive={previewId === book.id}
                  isSelected={selectedId === book.id}
                  registerAnchor={registerAnchor}
                  hoverHandlers={bind(book.id)}
                  onSelect={handleSelect}
                />
              ))}
            </div>

            <div className="physical-shelf" aria-hidden>
              <div className="physical-shelf-lip" />
              <div className="physical-shelf-surface" />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-[11px] tracking-wide text-[var(--text-muted)]/55">
        Desliza el cursor por los lomos · Clic para fijar y editar
      </p>
    </div>
  );
}
