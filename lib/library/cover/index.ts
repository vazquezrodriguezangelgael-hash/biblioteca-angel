export { COVER_ACCEPT, COVER_MAX_BYTES, COVER_MAX_MB } from "./constants";
export { fileToCoverSrc, readFileAsDataUrl } from "./file-utils";
export {
  getCoverRenderKind,
  isOptimizableCover,
  shouldUnoptimizeCover,
} from "./resolver";
export {
  getCoverStorage,
  localCoverStorage,
  setCoverStorage,
  type CoverStorageAdapter,
} from "./storage";
export type { CoverInputMode, CoverRef, CoverUploadResult } from "./types";
export {
  coverValidationMessage,
  inferCoverInputMode,
  isDataUrlCover,
  isLocalCover,
  isValidCoverValue,
  isValidHttpCoverUrl,
  urlDraftFromCover,
  validateCoverFile,
} from "./validation";
