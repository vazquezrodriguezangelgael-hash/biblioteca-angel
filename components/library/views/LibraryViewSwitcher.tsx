"use client";

import { LIBRARY_VIEWS, type LibraryViewMode } from "@/lib/library";

type LibraryViewSwitcherProps = {
  activeView: LibraryViewMode;
  onViewChange: (view: LibraryViewMode) => void;
};

export function LibraryViewSwitcher({
  activeView,
  onViewChange,
}: LibraryViewSwitcherProps) {
  const enabledViews = LIBRARY_VIEWS.filter((view) => view.enabled);

  return (
    <div
      className="mt-8 flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/25 p-3 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:p-4"
      role="tablist"
      aria-label="Modo de visualización"
    >
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
          Modo de biblioteca
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]/70">
          Elige cómo quieres recorrer tu colección
        </p>
      </div>
      <div className="flex flex-wrap gap-2 rounded-full border border-[var(--border-subtle)] bg-black/10 p-1">
        {enabledViews.map((view) => {
          const isActive = activeView === view.id;
          return (
            <button
              key={view.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              title={view.description}
              onClick={() => onViewChange(view.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-[background-color,color,box-shadow] duration-200 sm:px-5 sm:text-sm ${
                isActive
                  ? "bg-[var(--accent)]/15 text-[var(--accent)] shadow-[0_0_20px_rgba(201,169,98,0.08)]"
                  : "text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-primary)]"
              }`}
            >
              {view.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
