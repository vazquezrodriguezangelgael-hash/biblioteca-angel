/**
 * Construye la URL de portada desde un ISBN (Open Library).
 */
export function coverFromIsbn(isbn: string): string {
  return `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;
}

/**
 * Genera un ID único para libros de colección.
 *
 * Usa crypto.randomUUID() cuando está disponible (todos los navegadores modernos y
 * Node ≥ 16). El fallback combina timestamp base-36 + sufijo aleatorio para cubrir
 * entornos más antiguos. Ambas variantes tienen probabilidad de colisión negligible,
 * lo que resuelve la vulnerabilidad de book-${Date.now()}-${length} donde dos
 * adiciones en el mismo milisegundo o el mismo tamaño de lista producían IDs iguales.
 */
export function generateBookId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof (crypto as Crypto).randomUUID === "function"
  ) {
    return `book-${(crypto as Crypto).randomUUID()}`;
  }
  return `book-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}`;
}

/**
 * Genera un ID único para libros de wishlist.
 * Misma garantía de unicidad que generateBookId().
 */
export function generateWishlistId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof (crypto as Crypto).randomUUID === "function"
  ) {
    return `wishlist-${(crypto as Crypto).randomUUID()}`;
  }
  return `wishlist-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}`;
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
