export type {
  Book,
  BookFilters,
  BookMutationResult,
  BookSort,
  BookSortField,
  LibraryQuery,
  LibraryViewMode,
  SortDirection,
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
export { toControlledInputValue } from "./form-input";
export {
  bookToFormState,
  normalizeBook,
  normalizeBookFormState,
  normalizeFormErrors,
  safeString,
} from "./normalize";
export {
  clampProgress,
  coverFromIsbn,
  formatProgress,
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
