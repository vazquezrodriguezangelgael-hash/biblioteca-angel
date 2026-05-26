/**
 * Construye la URL de portada desde un ISBN (Open Library).
 */
export function coverFromIsbn(isbn: string): string {
  return `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;
}

export function clampProgress(value: number): number {
  return Math.min(100, Math.max(0, value));
}

export function formatProgress(progress: number): string {
  return `${Math.round(clampProgress(progress))}%`;
}

/** Calcula el porcentaje a partir de páginas leídas y el total */
export function progressFromPagesRead(
  readPages: number,
  totalPages: number,
): number {
  if (totalPages < 1) return 0;
  return clampProgress((readPages / totalPages) * 100);
}

/** Obtiene páginas leídas a partir del porcentaje almacenado */
export function getPagesReadCount(totalPages: number, progress: number): number {
  return Math.round((totalPages * clampProgress(progress)) / 100);
}

export { isOptimizableCover, shouldUnoptimizeCover } from "./cover/resolver";
