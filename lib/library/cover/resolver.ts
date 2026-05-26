import { isDataUrlCover, isLocalCover, isValidHttpCoverUrl } from "./validation";

/** Next/Image: solo optimizar dominios remotos conocidos */
export function isOptimizableCover(src: string | null | undefined): boolean {
  const safe = src ?? "";
  if (isLocalCover(safe)) return false;
  try {
    return new URL(safe).hostname === "covers.openlibrary.org";
  } catch {
    return false;
  }
}

export function shouldUnoptimizeCover(src: string | null | undefined): boolean {
  return !isOptimizableCover(src ?? "");
}

/** Metadatos para renderizado 3D futuro */
export function getCoverRenderKind(
  src: string,
): "remote" | "local-data" | "local-blob" | "unknown" {
  if (isDataUrlCover(src)) return "local-data";
  if (src.startsWith("blob:")) return "local-blob";
  if (isValidHttpCoverUrl(src)) return "remote";
  return "unknown";
}
