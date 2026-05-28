export type {
  Book,
  BookFilters,
  BookMutationResult,
  BookSort,
  BookSortField,
  LibraryQuery,
  LibraryViewMode,
  SortDirection,
  WishlistBook,
  WishlistPriority,
} from "./types";

export { BOOKS } from "./books-data";
export {
  bookFromForm,
  EMPTY_BOOK_FORM,
  updateBookFromForm,
  validateBookForm,
  type BookFormErrors,
  type BookFormState,
} from "./book-form";
export {
  EMPTY_WISHLIST_BOOK_FORM,
  normalizeWishlistBookFormState,
  updateWishlistBookFromForm,
  validateWishlistBookForm,
  wishlistBookFromForm,
  wishlistBookToFormState,
  type WishlistBookFormErrors,
  type WishlistBookFormState,
} from "./wishlist-form";
export { toControlledInputValue } from "./form-input";
export {
  bookToFormState,
  normalizeBook,
  normalizeBookFormState,
  normalizeFormErrors,
  normalizeWishlistBook,
  safeString,
} from "./normalize";
export {
  formatMoney,
  getLibraryValueStats,
  type LibraryValueStats,
} from "./stats";
export {
  clampProgress,
  coverFromIsbn,
  formatProgress,
  generateBookId,
  generateWishlistId,
  getPagesReadCount,
  progressFromPagesRead,
} from "./book-utils";
export {
  COVER_ACCEPT,
  COVER_MAX_MB,
  coverValidationMessage,
  getCoverRenderKind,
  getCoverStorage,
  inferCoverInputMode,
  isLocalCover,
  isOptimizableCover,
  isValidCoverValue,
  setCoverStorage,
  shouldUnoptimizeCover,
  urlDraftFromCover,
  type CoverInputMode,
  type CoverRef,
  type CoverStorageAdapter,
} from "./cover";
export {
  applyLibraryQuery,
  DEFAULT_LIBRARY_QUERY,
  filterBooks,
  sortBooks,
} from "./query";
export {
  clearLibraryState,
  createDefaultLibraryState,
  LIBRARY_STORAGE_KEY,
  LIBRARY_STORAGE_VERSION,
  loadLibraryState,
  normalizeLibraryQuery,
  normalizeLibraryState,
  saveLibraryState,
  type LibraryPersistedState,
} from "./persistence";
export {
  DEFAULT_VIEW_MODE,
  isLibraryViewMode,
  LIBRARY_VIEWS,
  spineStyleForBook,
  spineWidthFromPages,
  type LibraryViewDefinition,
  type SpineStyle,
} from "./views";
export {
  getAllPublishers,
  getLibraryBookById,
  getLibraryBooks,
  resolveLibraryBooks,
} from "./repository";
