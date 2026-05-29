"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { Book } from "@/lib/library";
import { spineWidthFromPages } from "@/lib/library";

/** 1.5rem × 2 sides × 16 px/rem — matches .physical-library-row left+right padding */
const ROW_SIDE_PADDING_PX = 48;
const SPINE_GAP_PX = 6;

/*
 * How much of the available row width each shelf may fill before wrapping.
 * 0.50 = 50 % → on a 1 200 px desktop the effective shelf cap is ~576 px,
 * so a mixed collection of ~12-14 books wraps to a second shelf.
 * This makes the library feel denser and multi-level with 20-30 books.
 */
const SHELF_FILL_FRACTION = 0.50;

/*
 * Hard upper cap on effective shelf width regardless of container size.
 * Prevents very wide screens from cramming 25+ books onto a single shelf.
 */
const SHELF_MAX_WIDTH_PX = 520;

function buildRows(books: Book[], containerWidth: number): Book[][] {
  if (books.length === 0) return [[]];

  // Effective width per shelf: fraction of row, capped at a maximum
  const rowWidth = containerWidth - ROW_SIDE_PADDING_PX;
  const availableWidth = Math.min(rowWidth * SHELF_FILL_FRACTION, SHELF_MAX_WIDTH_PX);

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
    setRows(buildRows(books, el.clientWidth));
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
