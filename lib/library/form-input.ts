/**
 * Convierte cualquier valor a string seguro para <input value={…} /> controlados.
 * Nunca devuelve undefined.
 */
export function toControlledInputValue(
  value: unknown,
  fallback = "",
): string {
  if (value == null) return fallback;

  if (typeof value === "string") {
    const trimmed = value;
    if (trimmed === "undefined" || trimmed === "NaN") return fallback;
    return trimmed;
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return fallback;
}
