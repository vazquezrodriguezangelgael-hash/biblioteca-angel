"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { Book } from "@/lib/library";
import { spineWidthFromPages } from "@/lib/library";

/** 1.5rem × 2 sides × 16px/rem — matches .physical-library-row padding */
const ROW_SIDE_PADDING_PX = 48;
const SPINE_GAP_PX = 6;

function buildRows(books: Book[], availableWidth: number): Book[][] {
  if (books.length === 0) return [[]];
  if (availableWidth <= 0) return [books];

  const rows: Book[][] = [];
  let currentRow: Book[] = [];
  let currentWidth = 0;

  for (const book of books) {
    const spineW = spineWidthFromPages(book.pages);
    const needed = currentRow.length === 0 ? spineW : spineW + SPINE_GAP_PX;

    if (currentRow.length > 0 && currentWidth + needed > availableWidth) {
      rows.push(currentRow);
      currentRow = [book];
      currentWidth = spineW;
    } else {
      currentRow.push(book);
      currentWidth += needed;
    }
  }

  if (currentRow.length > 0) rows.push(currentRow);
  return rows;
}

/**
 * Distribuye los libros en filas de estante adaptadas al ancho del contenedor.
 * Recalcula automáticamente con ResizeObserver para ser responsive.
 *
 * @returns rows  — array de arrays de Book, uno por estante
 * @returns containerRef — ref a adjuntar al elemento cuyo ancho se mide
 */
export function useShelfRows(books: Book[]) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState<Book[][]>(() => [books]);

  const recalculate = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const available = el.clientWidth - ROW_SIDE_PADDING_PX;
    setRows(buildRows(books, available));
  }, [books]);

  useLayoutEffect(() => {
    recalculate();
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(recalculate);
    observer.observe(el);
    return () => observer.disconnect();
  }, [recalculate]);

  return { rows, containerRef };
}
