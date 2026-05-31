"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  AnimationLevel,
  AppBackgroundId,
  AppSettings,
  AppThemeId,
  BackgroundBlurLevel,
  CustomBackgroundSource,
} from "@/lib/settings";
import { DEFAULT_SETTINGS } from "@/lib/settings";
import {
  loadCustomBackground,
  saveCustomBackground,
} from "@/lib/settings/background-storage";
import { validateBackgroundFile } from "@/lib/settings/background-validation";
import { loadSettings, saveSettings } from "@/lib/settings/persistence";
import { readFileAsDataUrl } from "@/lib/library/cover/file-utils";

/* ——— Context shape ——— */

export type CustomBackgroundUploadResult =
  | { ok: true }
  | { ok: false; error: string };

type SettingsContextValue = {
  settings: AppSettings;
  setTheme: (theme: AppThemeId) => void;
  setAnimation: (level: AnimationLevel) => void;
  setBackground: (id: AppBackgroundId, customUrl?: string) => void;
  setCustomBackgroundSource: (source: CustomBackgroundSource) => void;
  uploadCustomBackground: (file: File) => Promise<CustomBackgroundUploadResult>;
  setBackgroundBlur: (level: BackgroundBlurLevel) => void;
  toggleWelcome: () => void;
  setWelcomeTitle: (title: string) => void;
  setWelcomeDescription: (description: string) => void;
  setCollectionName: (name: string) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

/* ——— Custom background resolution ——— */

function resolveCustomBackgroundSrc(settings: AppSettings): string | null {
  if (settings.background !== "custom") return null;

  const source = settings.customBackgroundSource ?? "url";

  if (source === "local") {
    return loadCustomBackground();
  }

  const url = settings.customBackgroundUrl.trim();
  return url || null;
}

function cssUrlValue(src: string): string {
  return `url("${src.replace(/"/g, '\\"')}")`;
}

/* ——— DOM application ——— */

function applySettings(settings: AppSettings, animate = false): void {
  const root = document.documentElement;

  if (animate) {
    root.classList.add("theme-transitioning");
    setTimeout(() => root.classList.remove("theme-transitioning"), 380);
  }

  root.setAttribute("data-theme", settings.theme);
  root.setAttribute("data-animation", settings.animation);
  root.setAttribute("data-bg", settings.background);

  const customSrc = resolveCustomBackgroundSrc(settings);
  if (customSrc) {
    root.style.setProperty("--bg-custom-url", cssUrlValue(customSrc));
  } else {
    root.style.removeProperty("--bg-custom-url");
  }

  /* Blur intensity for custom background images */
  const BLUR_PX: Record<BackgroundBlurLevel, string> = {
    low: "2px",
    medium: "5px",
    high: "8px",
  };
  const BLUR_BRIGHTNESS: Record<BackgroundBlurLevel, string> = {
    low: "0.75",
    medium: "0.72",
    high: "0.68",
  };
  root.style.setProperty("--bg-blur-px", BLUR_PX[settings.backgroundBlur]);
  root.style.setProperty(
    "--bg-blur-brightness",
    BLUR_BRIGHTNESS[settings.backgroundBlur],
  );
}

/* ——— Provider ——— */

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() => ({
    ...DEFAULT_SETTINGS,
  }));

  useLayoutEffect(() => {
    const saved = loadSettings();
    setSettings(saved);
    applySettings(saved, false);
  }, []);

  const update = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      saveSettings(next);
      applySettings(next, true);
      return next;
    });
  }, []);

  const setBackground = useCallback(
    (background: AppBackgroundId, customUrl?: string) => {
      if (background === "custom") {
        if (customUrl !== undefined) {
          update({
            background,
            customBackgroundUrl: customUrl,
            customBackgroundSource: "url",
          });
        } else {
          update({ background });
        }
        return;
      }

      update({
        background,
        customBackgroundUrl: "",
      });
    },
    [update],
  );

  const setCustomBackgroundSource = useCallback(
    (customBackgroundSource: CustomBackgroundSource) => {
      update({ background: "custom", customBackgroundSource });
    },
    [update],
  );

  const uploadCustomBackground = useCallback(
    async (file: File): Promise<CustomBackgroundUploadResult> => {
      const validation = validateBackgroundFile(file);
      if (!validation.ok) {
        return { ok: false, error: validation.message };
      }

      try {
        const dataUrl = await readFileAsDataUrl(file);
        const saved = saveCustomBackground(dataUrl);
        if (!saved) {
          return {
            ok: false,
            error:
              "No se pudo guardar la imagen. El almacenamiento del navegador puede estar lleno.",
          };
        }

        setSettings((prev) => {
          const next: AppSettings = {
            ...prev,
            background: "custom",
            customBackgroundSource: "local",
          };
          saveSettings(next);
          applySettings(next, true);
          return next;
        });

        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error:
            err instanceof Error
              ? err.message
              : "No se pudo cargar la imagen.",
        };
      }
    },
    [],
  );

  const value = useMemo(
    () => ({
      settings,
      setTheme: (theme: AppThemeId) => update({ theme }),
      setAnimation: (animation: AnimationLevel) => update({ animation }),
      setBackground,
      setCustomBackgroundSource,
      uploadCustomBackground,
      setBackgroundBlur: (backgroundBlur: BackgroundBlurLevel) =>
        update({ backgroundBlur }),
      toggleWelcome: () =>
        update({ showWelcome: !settings.showWelcome }),
      setWelcomeTitle: (welcomeTitle: string) => update({ welcomeTitle }),
      setWelcomeDescription: (welcomeDescription: string) =>
        update({ welcomeDescription }),
      setCollectionName: (collectionName: string) =>
        update({ collectionName }),
    }),
    [settings, update, setBackground, setCustomBackgroundSource, uploadCustomBackground],
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

/* ——— Consumer hook ——— */

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx)
    throw new Error("useSettings must be used inside <SettingsProvider>");
  return ctx;
}

/** Whether the active custom background has a renderable image source. */
export function hasActiveCustomBackground(settings: AppSettings): boolean {
  return resolveCustomBackgroundSrc(settings) !== null;
}
