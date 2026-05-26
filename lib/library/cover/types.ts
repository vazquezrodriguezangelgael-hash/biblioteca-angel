/** Origen de la portada en el formulario */
export type CoverInputMode = "upload" | "url";

/**
 * Referencia persistible de portada (preparado para BD / object storage).
 * Hoy `src` almacena URL remota o data URL; mañana puede ser un ID de blob.
 */
export type CoverRef = {
  src: string;
  source: "remote" | "local" | "upload";
  /** Nombre original del archivo, útil para almacenamiento futuro */
  fileName?: string;
  /** MIME type para pipelines de render 3D */
  mimeType?: string;
};

export type CoverUploadResult = {
  ref: CoverRef;
};

export type CoverValidationResult =
  | { ok: true }
  | { ok: false; message: string };
