import { toControlledInputValue } from "../form-input";
import { COVER_ACCEPT, COVER_MAX_BYTES } from "./constants";
import type { CoverValidationResult } from "./types";

const ACCEPTED_TYPES = COVER_ACCEPT.split(",");

function safeCoverSrc(src: string | null | undefined): string {
  return src ?? "";
}

export function isDataUrlCover(src: string | null | undefined): boolean {
  return safeCoverSrc(src).trim().startsWith("data:image/");
}

export function isBlobUrlCover(src: string | null | undefined): boolean {
  return safeCoverSrc(src).trim().startsWith("blob:");
}

export function isLocalCover(src: string | null | undefined): boolean {
  return isDataUrlCover(src) || isBlobUrlCover(src);
}

export function isValidHttpCoverUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isValidCoverValue(cover: string | null | undefined): boolean {
  const trimmed = safeCoverSrc(cover).trim();
  if (!trimmed) return false;
  if (isDataUrlCover(trimmed)) return true;
  if (isBlobUrlCover(trimmed)) return true;
  return isValidHttpCoverUrl(trimmed);
}

export function inferCoverInputMode(
  cover: string | null | undefined,
): "upload" | "url" {
  const safe = safeCoverSrc(cover).trim();
  if (!safe) return "url";
  return isLocalCover(safe) ? "upload" : "url";
}

export function urlDraftFromCover(cover: string | null | undefined): string {
  const safe = safeCoverSrc(cover).trim();
  if (!safe || isLocalCover(safe)) return "";
  return toControlledInputValue(safe);
}

export function validateCoverFile(file: File): CoverValidationResult {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    return {
      ok: false,
      message: "Formato no válido. Usa JPG, PNG, WebP o GIF.",
    };
  }

  if (file.size > COVER_MAX_BYTES) {
    return {
      ok: false,
      message: `La imagen supera ${COVER_MAX_BYTES / (1024 * 1024)} MB.`,
    };
  }

  return { ok: true };
}

export function coverValidationMessage(
  cover: string | null | undefined,
): string | null {
  if (!safeCoverSrc(cover).trim()) {
    return "Añade una portada subiendo una imagen o pegando una URL";
  }
  if (!isValidCoverValue(cover)) {
    return "Introduce una URL válida (http/https) o sube una imagen";
  }
  return null;
}
