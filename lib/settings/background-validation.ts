import type { CoverValidationResult } from "@/lib/library/cover/types";

export const BACKGROUND_ACCEPT =
  "image/jpeg,image/png,image/webp,image/gif";

export const BACKGROUND_MAX_BYTES = 1 * 1024 * 1024;

export const BACKGROUND_MAX_MB = BACKGROUND_MAX_BYTES / (1024 * 1024);

const ACCEPTED_TYPES = BACKGROUND_ACCEPT.split(",");

export function validateBackgroundFile(file: File): CoverValidationResult {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    return {
      ok: false,
      message: "Formato no válido. Usa JPG, PNG, WebP o GIF.",
    };
  }

  if (file.size > BACKGROUND_MAX_BYTES) {
    return {
      ok: false,
      message: `La imagen supera el límite de ${BACKGROUND_MAX_MB} MB.`,
    };
  }

  return { ok: true };
}
