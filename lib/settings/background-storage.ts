export const CUSTOM_BACKGROUND_STORAGE_KEY =
  "biblioteca-angel:custom-background:v1";

function isDataUrl(value: string): boolean {
  return value.startsWith("data:image/");
}

/**
 * Reads the locally stored custom background (data URL).
 * Returns null if missing or invalid.
 */
export function loadCustomBackground(): string | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(CUSTOM_BACKGROUND_STORAGE_KEY);
    if (!raw || !isDataUrl(raw)) return null;
    return raw;
  } catch {
    return null;
  }
}

/**
 * Persists a data URL for the custom background in its own localStorage key.
 */
export function saveCustomBackground(dataUrl: string): boolean {
  if (typeof window === "undefined") return false;
  if (!isDataUrl(dataUrl)) return false;

  try {
    window.localStorage.setItem(CUSTOM_BACKGROUND_STORAGE_KEY, dataUrl);
    return true;
  } catch (err) {
    console.warn(
      "[Anaquelar] No se pudo guardar el fondo personalizado:",
      err,
    );
    return false;
  }
}

export function clearCustomBackground(): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(CUSTOM_BACKGROUND_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export function hasCustomBackgroundStored(): boolean {
  return loadCustomBackground() !== null;
}
