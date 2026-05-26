import { fileToCoverSrc } from "./file-utils";
import type { CoverRef, CoverUploadResult } from "./types";

/**
 * Adaptador de almacenamiento de portadas.
 * Sustituir `localCoverStorage` por implementación cloud/BD sin cambiar la UI.
 */
export interface CoverStorageAdapter {
  saveFromFile(file: File, meta?: { bookId?: string }): Promise<CoverUploadResult>;
}

/** Implementación actual: data URL en memoria (listo para swap por S3, IndexedDB, etc.) */
export const localCoverStorage: CoverStorageAdapter = {
  async saveFromFile(file, meta) {
    const src = await fileToCoverSrc(file);
    return {
      ref: {
        src,
        source: "upload",
        fileName: file.name,
        mimeType: file.type,
      },
    };
  },
};

// --- Extensión futura ---
//
// export const persistentCoverStorage: CoverStorageAdapter = {
//   async saveFromFile(file, meta) {
//     const blob = await uploadToBucket(file, meta?.bookId);
//     return { ref: { src: blob.url, source: "upload", ... } };
//   },
// };

/** Punto único de configuración para inyectar almacenamiento en tests o producción */
let activeStorage: CoverStorageAdapter = localCoverStorage;

export function getCoverStorage(): CoverStorageAdapter {
  return activeStorage;
}

export function setCoverStorage(adapter: CoverStorageAdapter): void {
  activeStorage = adapter;
}
