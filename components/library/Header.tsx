"use client";

import { useSettings } from "@/context/SettingsContext";
import { APP_NAV_ITEMS, type AppTab } from "./app/navigation";

/* ——— Initials generator ——— */

/**
 * Derives 1-2 uppercase initials from a collection name.
 *
 * Rules:
 *  – Stop-words (de, del, la, las, el, los, y, a, en, con, por) are ignored.
 *  – Single meaningful word  → first letter.
 *  – Two or more meaningful words → first letter of the first two.
 *
 * Examples:
 *   "Mi Biblioteca"      → MB
 *   "Biblioteca de Luis" → BL
 *   "Colección Filosófica" → CF
 *   "Archivo de Lecturas" → AL
 *   "Biblioteca"         → B
 */
const STOP_WORDS = new Set([
  "de", "del", "la", "las", "el", "los", "y", "a", "en", "con", "por",
]);

export function getCollectionInitials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);

  const meaningful = words.filter((w) => !STOP_WORDS.has(w.toLowerCase()));

  const source = meaningful.length > 0 ? meaningful : words;

  if (source.length === 0) return "B";
  if (source.length === 1) return source[0][0].toUpperCase();
  return (source[0][0] + source[1][0]).toUpperCase();
}

/* ——— Header ——— */

type HeaderProps = {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
};

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const { settings } = useSettings();
  const name = settings.collectionName;
  const initials = getCollectionInitials(name);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)]">
      {/*
        El blur se aplica en un hijo con pointer-events:none para evitar el bug de iOS Safari
        donde backdrop-filter en sticky/fixed crea una capa GPU invisible que intercepta toques.
      */}
      <div
        className="pointer-events-none absolute inset-0 bg-[var(--bg-primary)]/82 backdrop-blur-xl"
        aria-hidden
      />
      <div className="relative z-[1] mx-auto flex h-16 max-w-6xl items-center justify-between gap-5 px-5 sm:h-[4.5rem] sm:px-8">
        <button
          type="button"
          onClick={() => onTabChange("library")}
          className="group flex shrink-0 items-center gap-3 text-left"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--accent)]/30 bg-[var(--accent)]/5 font-serif text-sm font-semibold tracking-widest text-[var(--accent)] transition-colors duration-300 group-hover:border-[var(--accent)]/60 group-hover:bg-[var(--accent)]/10"
            aria-hidden
          >
            {initials}
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-lg leading-none tracking-wide text-[var(--text-primary)] sm:text-xl">
              {name}
            </span>
            <span className="mt-0.5 hidden text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] sm:block">
              Colección personal
            </span>
          </div>
        </button>

        <nav
          className="hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/35 p-1 md:flex"
          aria-label="Navegación principal"
        >
          {APP_NAV_ITEMS.map((item) => (
            <NavButton
              key={item.id}
              item={item}
              active={activeTab === item.id}
              onClick={() => onTabChange(item.id)}
            />
          ))}
        </nav>
      </div>
    </header>
  );
}

function NavButton({
  item,
  active,
  onClick,
}: {
  item: (typeof APP_NAV_ITEMS)[number];
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={item.description}
      aria-current={active ? "page" : undefined}
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium tracking-wide transition-[background-color,color,box-shadow] duration-200 ${
        active
          ? "bg-[var(--accent)]/12 text-[var(--accent)] shadow-[0_0_18px_rgba(201,169,98,0.06)]"
          : "text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-primary)]"
      }`}
    >
      <span className="opacity-90">{item.icon}</span>
      <span>{item.label}</span>
    </button>
  );
}
