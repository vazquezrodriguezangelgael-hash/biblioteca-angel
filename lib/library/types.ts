/** Campos por los que se podrá ordenar la biblioteca */
export type BookSortField =
  | "title"
  | "author"
  | "progress"
  | "pages"
  | "publisher";

export type SortDirection = "asc" | "desc";

export type BookSort = {
  field: BookSortField;
  direction: SortDirection;
};

/** Filtros preparados para la UI futura */
export type BookFilters = {
  search?: string;
  publisher?: string;
  minProgress?: number;
  maxProgress?: number;
};

/**
 * Modos de visualización de la biblioteca.
 * `grid3d` reservado para la vista tridimensional futura.
 */
export type LibraryViewMode = "covers" | "spine" | "shelf" | "grid3d";

export type LibraryQuery = {
  sort?: BookSort;
  filters?: BookFilters;
  view?: LibraryViewMode;
};

export type Book = {
  id: string;
  title: string;
  author: string;
  cover: string;
  pages: number;
  /** Porcentaje de lectura (0–100), calculado desde páginas leídas */
  progress: number;
  publisher: string;
  /** Precio manual opcional para estadísticas de valor */
  price?: number;
  year?: number;
};

export type BookMutationResult =
  | { ok: true }
  | { ok: false; errors: Record<string, string> };

export type WishlistPriority = "low" | "medium" | "high";

export type WishlistBook = {
  id: string;
  title: string;
  author: string;
  cover: string;
  publisher: string;
  /** Páginas estimadas del libro deseado */
  pages: number;
  price?: number;
  priority?: WishlistPriority;
  notes?: string;
};
