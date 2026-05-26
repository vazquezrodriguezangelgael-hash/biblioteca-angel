"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useHoverIntent } from "@/hooks/useHoverIntent";
import type { Book } from "@/lib/library";
import { BookSpineItem } from "./BookSpineItem";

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
  const { activeId: hoveredId, bind, clear } = useHoverIntent<string>({
    showDelay: 50,
    hideDelay: 80,
  });

  const handleSelect = useCallback((book: Book) => {
    setSelectedId((prev) => (prev === book.id ? null : book.id));
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setSelectedId(null);
        clear();
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [clear]);

  const previewId = selectedId ?? hoveredId;

  return (
    <div ref={containerRef} className="physical-library mt-8">
      <div className="physical-library-room">
        <div className="physical-library-wall" aria-hidden />

        <div className="physical-library-scroll -mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8">
          <div className="physical-library-row">
            {books.map((book, index) => (
              <BookSpineItem
                key={book.id}
                book={book}
                index={index}
                isSelected={selectedId === book.id}
                showPreview={previewId === book.id}
                hoverHandlers={bind(book.id)}
                onSelect={handleSelect}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>

        <div className="physical-shelf" aria-hidden>
          <div className="physical-shelf-lip" />
          <div className="physical-shelf-surface" />
          <div className="physical-shelf-glow" />
        </div>
      </div>

      <p className="mt-8 text-center text-[11px] tracking-wide text-[var(--text-muted)]/55">
        Desliza el cursor por los lomos para previsualizar · Clic para fijar y editar
      </p>
    </div>
  );
}
