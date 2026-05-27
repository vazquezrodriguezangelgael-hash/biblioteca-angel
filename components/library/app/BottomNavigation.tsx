"use client";

import { APP_NAV_ITEMS, type AppTab } from "./navigation";

type BottomNavigationProps = {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
};

export function BottomNavigation({
  activeTab,
  onTabChange,
}: BottomNavigationProps) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border-subtle)] px-3 pb-[calc(env(safe-area-inset-bottom)+0.65rem)] pt-2 shadow-[0_-12px_40px_rgba(0,0,0,0.42)] md:hidden"
      aria-label="Navegación principal móvil"
    >
      {/*
        El blur y el fondo se aplican en un hijo con pointer-events:none para evitar el bug
        de iOS Safari donde backdrop-filter en fixed/sticky intercepta todos los toques.
      */}
      <div
        className="pointer-events-none absolute inset-0 bg-[var(--bg-primary)]/88 backdrop-blur-xl"
        aria-hidden
      />
      <div className="relative z-[1] mx-auto grid max-w-md grid-cols-5 gap-1 rounded-[1.25rem] border border-white/[0.04] bg-white/[0.025] p-1">
        {APP_NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[10px] transition-[background-color,color,transform] duration-200 ${
                isActive
                  ? "bg-[var(--accent)]/13 text-[var(--accent)]"
                  : "text-[var(--text-muted)] active:scale-[0.98]"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <span className="flex h-5 items-center">{item.icon}</span>
              <span className="max-w-full truncate">{item.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
