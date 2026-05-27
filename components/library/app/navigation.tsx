export type AppTab = "library" | "wishlist" | "stats" | "settings" | "themes";

export type AppNavItem = {
  id: AppTab;
  label: string;
  shortLabel: string;
  description: string;
  icon: React.ReactNode;
};

export const APP_NAV_ITEMS: AppNavItem[] = [
  {
    id: "library",
    label: "Biblioteca",
    shortLabel: "Biblioteca",
    description: "Tu colección personal",
    icon: <BookIcon />,
  },
  {
    id: "wishlist",
    label: "Wishlist",
    shortLabel: "Wishlist",
    description: "Libros por comprar",
    icon: <HeartIcon />,
  },
  {
    id: "stats",
    label: "Estadísticas",
    shortLabel: "Stats",
    description: "Valor y lectura",
    icon: <ChartIcon />,
  },
  {
    id: "settings",
    label: "Configuración",
    shortLabel: "Config",
    description: "Preferencias futuras",
    icon: <SettingsIcon />,
  },
  {
    id: "themes",
    label: "Temas",
    shortLabel: "Temas",
    description: "Ambientes visuales",
    icon: <ThemeIcon />,
  },
];

function BookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M4 3.5h7.5A2.5 2.5 0 0114 6v8.5H5.5A2.5 2.5 0 013 12V4.5A1 1 0 014 3.5z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M5.5 6.5h6M5.5 9h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M9 14.5s-5.5-3.2-5.5-7.2A2.9 2.9 0 019 5.4a2.9 2.9 0 015.5 1.9c0 4-5.5 7.2-5.5 7.2z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path d="M4 14V9M9 14V4M14 14V7" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M9 11.5A2.5 2.5 0 109 6.5a2.5 2.5 0 000 5z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M14.2 10.2l.7.6-1 1.8-.9-.3a5.5 5.5 0 01-1.2.7l-.2 1H6.4l-.2-1a5.5 5.5 0 01-1.2-.7l-.9.3-1-1.8.7-.6a5.4 5.4 0 010-1.4l-.7-.6 1-1.8.9.3c.4-.3.8-.5 1.2-.7l.2-1h5.2l.2 1c.4.2.8.4 1.2.7l.9-.3 1 1.8-.7.6c.1.5.1.9 0 1.4z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ThemeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M14.5 9.5A5.5 5.5 0 018.5 3a6 6 0 106 6.5z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}
