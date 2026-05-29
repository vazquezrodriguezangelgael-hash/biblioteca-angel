export type {
  AppSettings,
  AppThemeId,
  AnimationLevel,
  AppBackgroundId,
  BackgroundBlurLevel,
  BackgroundMeta,
  ThemeMeta,
} from "./types";
export {
  DEFAULT_SETTINGS,
  DEFAULT_COLLECTION_NAME,
  DEFAULT_WELCOME_TITLE,
  DEFAULT_WELCOME_DESCRIPTION,
  THEMES,
  ANIMATION_LEVELS,
  BACKGROUNDS,
  normalizeSettings,
} from "./data";
export { loadSettings, saveSettings } from "./persistence";
