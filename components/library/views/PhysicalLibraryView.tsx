"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useFloatingAnchorPosition } from "@/hooks/useFloatingAnchorPosition";
import { useHoverIntent } from "@/hooks/useHoverIntent";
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
  const containerRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    const handleOutsidePointer = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        const pinnedPanel = document.querySelector(".spine-floating-preview.is-pinned");
        if (pinnedPanel?.contains(event.target as Node)) return;
        setSelectedId(null);
        clear();
      }
    };
    // pointerdown captura tanto mouse como touch, a diferencia de mousedown
    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => document.removeEventListener("pointerdown", handleOutsidePointer);
  }, [clear]);

  return (
    <div ref={containerRef} className="physical-library mt-8">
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

      <div className="physical-library-room">
        <div className="physical-library-wall" aria-hidden />

        <div className="physical-library-scroll -mx-5 overflow-x-auto overflow-y-visible px-5 sm:-mx-8 sm:px-8">
          <div className="physical-library-row">
            {books.map((book) => (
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
        </div>

        <div className="physical-shelf" aria-hidden>
          <div className="physical-shelf-lip" />
          <div className="physical-shelf-surface" />
        </div>
      </div>

      <p className="mt-8 text-center text-[11px] tracking-wide text-[var(--text-muted)]/55">
        Desliza el cursor por los lomos · Clic para fijar y editar
      </p>
    </div>
  );
}
