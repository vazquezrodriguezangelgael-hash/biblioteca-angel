"use client";

import { memo } from "react";
import type { ThemeMeta } from "@/lib/settings";

type ThemeCardProps = {
  theme: ThemeMeta;
  isActive: boolean;
  onClick: () => void;
};

/** Mini-preview that visualises the key colors of a theme */
function MiniPreview({ p }: { p: ThemeMeta["preview"] }) {
  const books = [
    { w: 10, h: 34, accent: true },
    { w: 14, h: 42, accent: false },
    { w: 11, h: 36, accent: false },
    { w: 9,  h: 30, accent: false },
    { w: 13, h: 40, accent: true },
  ];

  return (
    <div
      className="relative h-24 w-full overflow-hidden rounded-t-xl"
      style={{ background: p.bg }}
      aria-hidden
    >
      {/* Ambient glow at top */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-8 opacity-40"
        style={{ background: `radial-gradient(ellipse 80% 100% at 50% 0%, ${p.accent}33 0%, transparent 100%)` }}
      />

      {/* Mini navigation dots */}
      <div className="absolute right-3 top-2.5 flex gap-1">
        {[1, 0.5, 0.3].map((op, i) => (
          <div
            key={i}
            className="h-1 w-1 rounded-full"
            style={{ background: p.accent, opacity: op }}
          />
        ))}
      </div>

      {/* Mini accent line (header underline) */}
      <div
        className="absolute left-3 top-2 h-[3px] w-8 rounded-full"
        style={{ background: p.elevated }}
      />

      {/* Mini bookshelf row */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-[3px] px-4 pb-0">
        {books.map((book, i) => (
          <div
            key={i}
            className="rounded-[1px]"
            style={{
              width: book.w,
              height: book.h,
              background: book.accent
                ? `linear-gradient(180deg, ${p.accent}cc 0%, ${p.elevated} 100%)`
                : p.elevated,
              border: `0.5px solid ${p.accent}28`,
              boxShadow: `0 1px 3px rgba(0,0,0,0.25)`,
            }}
          />
        ))}
      </div>

      {/* Shelf surface */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[3px]"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${p.accent}44 20%, ${p.accent}66 50%, ${p.accent}44 80%, transparent 100%)`,
        }}
      />
    </div>
  );
}

function ThemeCardComponent({ theme, isActive, onClick }: ThemeCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative w-full overflow-hidden rounded-xl border text-left transition-[box-shadow,border-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/60 active:scale-[0.98] ${
        isActive
          ? "border-[var(--accent)]/55 shadow-[0_0_0_2px_var(--accent-subtle),0_4px_20px_rgba(0,0,0,0.25)]"
          : "border-[var(--border-subtle)] shadow-[0_2px_8px_rgba(0,0,0,0.18)] hover:border-[var(--accent)]/30 hover:shadow-[0_4px_16px_rgba(0,0,0,0.22)]"
      }`}
      aria-pressed={isActive}
      aria-label={`Tema ${theme.name}${isActive ? " (activo)" : ""}`}
    >
      <MiniPreview p={theme.preview} />

      <div
        className="px-3.5 py-3"
        style={{
          background: theme.preview.elevated,
          borderTop: `1px solid ${theme.preview.accent}1a`,
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <p
            className="text-[13px] font-medium leading-snug"
            style={{ color: theme.preview.text }}
          >
            {theme.name}
          </p>
          {isActive && (
            <span
              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
              style={{ background: theme.preview.accent }}
              aria-hidden
            >
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <path
                  d="M1.5 4L3 5.5L6.5 2"
                  stroke={theme.preview.bg}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          )}
        </div>
        <p
          className="mt-0.5 text-[11px] leading-snug"
          style={{ color: theme.preview.muted }}
        >
          {theme.description}
        </p>
      </div>
    </button>
  );
}

export const ThemeCard = memo(ThemeCardComponent);
