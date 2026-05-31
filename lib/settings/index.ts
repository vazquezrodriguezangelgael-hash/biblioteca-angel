export type {
  AppSettings,
  AppThemeId,
  AnimationLevel,
  AppBackgroundId,
  BackgroundBlurLevel,
  BackgroundMeta,
  ThemeMeta,
  CustomBackgroundSource,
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
export {
  loadCustomBackground,
  saveCustomBackground,
  clearCustomBackground,
  hasCustomBackgroundStored,
  CUSTOM_BACKGROUND_STORAGE_KEY,
} from "./background-storage";
export {
  validateBackgroundFile,
  BACKGROUND_ACCEPT,
  BACKGROUND_MAX_BYTES,
  BACKGROUND_MAX_MB,
} from "./background-validation";
