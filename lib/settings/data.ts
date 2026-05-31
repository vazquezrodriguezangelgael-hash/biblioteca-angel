import type {
  AnimationLevel,
  AppBackgroundId,
  AppSettings,
  AppThemeId,
  BackgroundBlurLevel,
  BackgroundMeta,
  ThemeMeta,
  CustomBackgroundSource,
} from "./types";

export const DEFAULT_WELCOME_TITLE =
  "Tu espacio personal de lecturas";
export const DEFAULT_WELCOME_DESCRIPTION =
  "Historias, ideas y recuerdos reunidos en un solo lugar.";
export const DEFAULT_COLLECTION_NAME = "Mi Biblioteca";

export const DEFAULT_SETTINGS: AppSettings = {
  theme: "dark-elegant",
  animation: "full",
  background: "none",
  customBackgroundUrl: "",
  customBackgroundSource: "url",
  backgroundBlur: "medium",
  showWelcome: true,
  welcomeTitle: DEFAULT_WELCOME_TITLE,
  welcomeDescription: DEFAULT_WELCOME_DESCRIPTION,
  collectionName: DEFAULT_COLLECTION_NAME,
};

export const THEMES: ThemeMeta[] = [
  {
    id: "dark-elegant",
    name: "Oscuro elegante",
    description: "Sofisticado y atemporal",
    preview: {
      bg: "#0a0908",
      elevated: "#1a1612",
      text: "#f5f0e8",
      muted: "#8a8478",
      accent: "#c9a962",
    },
  },
  {
    id: "warm-library",
    name: "Biblioteca cálida",
    description: "Ámbar y madera oscura",
    preview: {
      bg: "#0f0905",
      elevated: "#1e1409",
      text: "#f0e4cc",
      muted: "#9e886c",
      accent: "#d4883a",
    },
  },
  {
    id: "cream-paper",
    name: "Papel crema",
    description: "Sepia y tinta editorial",
    preview: {
      bg: "#f5f0e2",
      elevated: "#ece4cc",
      text: "#2c2018",
      muted: "#7e6e54",
      accent: "#8a6030",
    },
  },
  {
    id: "minimal-light",
    name: "Minimalista claro",
    description: "Limpio y aireado",
    preview: {
      bg: "#f8f7f5",
      elevated: "#eeecea",
      text: "#1c1a18",
      muted: "#6c6a66",
      accent: "#3c3830",
    },
  },
];

export const BACKGROUNDS: BackgroundMeta[] = [
  {
    id: "none",
    name: "Sin atmósfera",
    description: "Fondo limpio del tema activo",
    preview: "transparent",
  },
  {
    id: "warm-library",
    name: "Biblioteca cálida",
    description: "Ámbar y madera antigua",
    preview:
      "radial-gradient(ellipse at 40% 40%, #8b4513 0%, #3a1505 60%, #1a0a02 100%)",
  },
  {
    id: "dark-wood",
    name: "Madera oscura",
    description: "Caoba y cuero envejecido",
    preview:
      "radial-gradient(ellipse at 65% 55%, #4a2008 0%, #220e03 60%, #0e0502 100%)",
  },
  {
    id: "vintage-paper",
    name: "Papel vintage",
    description: "Sepia y tinta de época",
    preview:
      "radial-gradient(ellipse at 50% 35%, #6b5020 0%, #3d2b10 55%, #1a1205 100%)",
  },
  {
    id: "minimal-night",
    name: "Noche minimalista",
    description: "Azul profundo y quietud",
    preview:
      "radial-gradient(ellipse at 50% 20%, #0a1f4a 0%, #050f24 60%, #020810 100%)",
  },
  {
    id: "soft-rain",
    name: "Lluvia suave",
    description: "Grises fríos y calma",
    preview:
      "radial-gradient(ellipse at 30% 65%, #1a2d3f 0%, #0d1a28 60%, #060d14 100%)",
  },
  {
    id: "cream-tones",
    name: "Tonos crema",
    description: "Marfil cálido y acogedor",
    preview:
      "radial-gradient(ellipse at 55% 70%, #4a3520 0%, #2b1f0f 55%, #120e06 100%)",
  },
  {
    id: "custom",
    name: "Imagen propia",
    description: "URL o imagen de tu dispositivo",
    preview:
      "linear-gradient(135deg, #1a1a2e 0%, #16213e 33%, #0f3460 66%, #533483 100%)",
  },
];

export const ANIMATION_LEVELS: {
  id: AnimationLevel;
  label: string;
  description: string;
}[] = [
  { id: "full", label: "Completas", description: "Todas las transiciones activas" },
  { id: "reduced", label: "Suaves", description: "Versión más breve y discreta" },
  { id: "none", label: "Ninguna", description: "Sin movimiento, máxima quietud" },
];

/** Validate and sanitize an unknown value as AppSettings */
export function normalizeSettings(value: unknown): AppSettings {
  const themeIds: AppThemeId[] = [
    "dark-elegant",
    "warm-library",
    "cream-paper",
    "minimal-light",
  ];
  const animationLevels: AnimationLevel[] = ["full", "reduced", "none"];
  const backgroundIds: AppBackgroundId[] = [
    "none",
    "warm-library",
    "dark-wood",
    "vintage-paper",
    "minimal-night",
    "soft-rain",
    "cream-tones",
    "custom",
  ];
  const blurLevels: BackgroundBlurLevel[] = ["low", "medium", "high"];
  const backgroundSources: CustomBackgroundSource[] = ["url", "local"];

  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return { ...DEFAULT_SETTINGS };
  }

  const v = value as Record<string, unknown>;

  return {
    theme: themeIds.includes(v.theme as AppThemeId)
      ? (v.theme as AppThemeId)
      : DEFAULT_SETTINGS.theme,
    animation: animationLevels.includes(v.animation as AnimationLevel)
      ? (v.animation as AnimationLevel)
      : DEFAULT_SETTINGS.animation,
    background: backgroundIds.includes(v.background as AppBackgroundId)
      ? (v.background as AppBackgroundId)
      : DEFAULT_SETTINGS.background,
    customBackgroundUrl:
      typeof v.customBackgroundUrl === "string"
        ? v.customBackgroundUrl
        : DEFAULT_SETTINGS.customBackgroundUrl,
    customBackgroundSource: backgroundSources.includes(
      v.customBackgroundSource as CustomBackgroundSource,
    )
      ? (v.customBackgroundSource as CustomBackgroundSource)
      : DEFAULT_SETTINGS.customBackgroundSource,
    backgroundBlur: blurLevels.includes(v.backgroundBlur as BackgroundBlurLevel)
      ? (v.backgroundBlur as BackgroundBlurLevel)
      : DEFAULT_SETTINGS.backgroundBlur,
    showWelcome:
      typeof v.showWelcome === "boolean"
        ? v.showWelcome
        : DEFAULT_SETTINGS.showWelcome,
    welcomeTitle:
      typeof v.welcomeTitle === "string" && v.welcomeTitle.trim() !== ""
        ? v.welcomeTitle
        : DEFAULT_SETTINGS.welcomeTitle,
    welcomeDescription:
      typeof v.welcomeDescription === "string"
        ? v.welcomeDescription
        : DEFAULT_SETTINGS.welcomeDescription,
    collectionName:
      typeof v.collectionName === "string" && v.collectionName.trim() !== ""
        ? v.collectionName
        : DEFAULT_SETTINGS.collectionName,
  };
}
