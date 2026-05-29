export type AppThemeId =
  | "dark-elegant"
  | "warm-library"
  | "cream-paper"
  | "minimal-light";

export type AnimationLevel = "full" | "reduced" | "none";

export type AppBackgroundId =
  | "none"
  | "warm-library"
  | "dark-wood"
  | "vintage-paper"
  | "minimal-night"
  | "soft-rain"
  | "cream-tones"
  | "custom";

/** Blur intensity applied to a custom-URL background image. */
export type BackgroundBlurLevel = "low" | "medium" | "high";

export type AppSettings = {
  theme: AppThemeId;
  animation: AnimationLevel;
  /** Atmospheric background preset or "custom" (URL-based). */
  background: AppBackgroundId;
  /** URL for the custom background image. Empty string = not set. */
  customBackgroundUrl: string;
  /** Blur intensity — only applied when background === "custom". */
  backgroundBlur: BackgroundBlurLevel;
};

export type BackgroundMeta = {
  id: AppBackgroundId;
  name: string;
  description: string;
  /** CSS gradient string rendered as the mini swatch in the selector. */
  preview: string;
};

export type ThemeMeta = {
  id: AppThemeId;
  name: string;
  description: string;
  /** Colors used to render the mini visual preview card */
  preview: {
    bg: string;
    elevated: string;
    text: string;
    muted: string;
    accent: string;
  };
};
