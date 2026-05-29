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
} from "@/lib/settings";
import { DEFAULT_SETTINGS } from "@/lib/settings";
import { loadSettings, saveSettings } from "@/lib/settings/persistence";

/* ——— Context shape ——— */

type SettingsContextValue = {
  settings: AppSettings;
  setTheme: (theme: AppThemeId) => void;
  setAnimation: (level: AnimationLevel) => void;
  setBackground: (id: AppBackgroundId, customUrl?: string) => void;
  setBackgroundBlur: (level: BackgroundBlurLevel) => void;
  toggleWelcome: () => void;
  setWelcomeTitle: (title: string) => void;
  setWelcomeDescription: (description: string) => void;
  setCollectionName: (name: string) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

/* ——— DOM application ——— */

/**
 * Applies the settings as data-attributes on <html> so CSS selectors like
 * :root[data-theme="warm-library"] can override custom properties.
 *
 * Also briefly adds `.theme-transitioning` to enable smooth color transitions
 * only during the switch (avoids affecting existing hover/animation transitions).
 */
function applySettings(settings: AppSettings, animate = false): void {
  const root = document.documentElement;

  if (animate) {
    root.classList.add("theme-transitioning");
    setTimeout(() => root.classList.remove("theme-transitioning"), 380);
  }

  root.setAttribute("data-theme", settings.theme);
  root.setAttribute("data-animation", settings.animation);
  root.setAttribute("data-bg", settings.background);

  /*
   * When a custom image is set, expose it as a CSS variable so
   * the `.bg-custom-layer__image` element can reference it via
   * `background-image: var(--bg-custom-url)`.
   */
  if (settings.background === "custom" && settings.customBackgroundUrl) {
    root.style.setProperty(
      "--bg-custom-url",
      `url("${settings.customBackgroundUrl}")`,
    );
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

  /**
   * useLayoutEffect runs synchronously after DOM mutations, before the browser
   * paints — this prevents a visible flash when the saved theme differs from
   * the default dark-elegant theme.
   */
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

  const value = useMemo(
    () => ({
      settings,
      setTheme: (theme: AppThemeId) => update({ theme }),
      setAnimation: (animation: AnimationLevel) => update({ animation }),
      setBackground: (background: AppBackgroundId, customUrl?: string) =>
        update({
          background,
          customBackgroundUrl:
            customUrl !== undefined
              ? customUrl
              : background === "custom"
                ? settings.customBackgroundUrl
                : "",
        }),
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
    [settings, update],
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
