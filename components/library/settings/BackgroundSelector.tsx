"use client";

import { memo, useState, useEffect } from "react";
import { BACKGROUNDS } from "@/lib/settings";
import type { AppBackgroundId, BackgroundBlurLevel, BackgroundMeta } from "@/lib/settings";
import { useSettings } from "@/context/SettingsContext";

/* ——— Individual preset card ——— */

type CardProps = {
  bg: BackgroundMeta;
  isActive: boolean;
  onClick: () => void;
};

function BackgroundCardComponent({ bg, isActive, onClick }: CardProps) {
  const isNone = bg.id === "none";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`group relative flex flex-col gap-2 rounded-xl border p-2.5 text-left transition-[border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50 ${
        isActive
          ? "border-[var(--accent)]/50 shadow-[0_0_0_1px_var(--accent-subtle),0_2px_12px_rgba(0,0,0,0.3)]"
          : "border-[var(--border-subtle)] hover:border-[var(--accent)]/25"
      }`}
    >
      {/* Swatch */}
      <div
        className={`relative h-14 w-full overflow-hidden rounded-lg ${
          isNone ? "border border-[var(--border-subtle)]" : ""
        }`}
        style={isNone ? undefined : { background: bg.preview }}
        aria-hidden="true"
      >
        {isNone && (
          /* "No atmosphere" swatch: shows the current theme colour */
          <div className="absolute inset-0 bg-[var(--bg-elevated)]" />
        )}

        {/* Active checkmark */}
        {isActive && (
          <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)] shadow">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 12 12"
              fill="none"
              className="h-2.5 w-2.5"
              aria-hidden
            >
              <path
                d="M2 6l3 3 5-5"
                stroke="var(--bg-primary)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        )}
      </div>

      {/* Label */}
      <div>
        <p
          className={`text-[11px] font-semibold leading-tight ${
            isActive ? "text-[var(--accent)]" : "text-[var(--text-primary)]"
          }`}
        >
          {bg.name}
        </p>
        <p className="mt-0.5 text-[10px] leading-snug text-[var(--text-muted)]">
          {bg.description}
        </p>
      </div>
    </button>
  );
}

const BackgroundCard = memo(BackgroundCardComponent);

/* ——— Custom URL input ——— */

type CustomInputProps = {
  value: string;
  onChange: (url: string) => void;
};

function CustomUrlInput({ value, onChange }: CustomInputProps) {
  const [draft, setDraft] = useState(value);

  /* Keep local draft in sync when external value changes */
  useEffect(() => {
    setDraft(value);
  }, [value]);

  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed !== value) onChange(trimmed);
  };

  return (
    <input
      type="url"
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          commit();
        }
      }}
      placeholder="https://images.unsplash.com/…"
      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/50 transition-colors duration-150 focus:border-[var(--accent)]/40 focus:outline-none focus:ring-1 focus:ring-[var(--accent)]/30"
    />
  );
}

/* ——— Blur intensity picker (custom image only) ——— */

const BLUR_LEVELS: { id: BackgroundBlurLevel; label: string; hint: string }[] =
  [
    { id: "low",    label: "Bajo",  hint: "Imagen más visible" },
    { id: "medium", label: "Medio", hint: "Equilibrado" },
    { id: "high",   label: "Alto",  hint: "Muy difuminado" },
  ];

function BlurPicker() {
  const { settings, setBackgroundBlur } = useSettings();

  return (
    <div className="mt-4">
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
        Intensidad de blur
      </p>
      <div className="flex gap-2">
        {BLUR_LEVELS.map(({ id, label, hint }) => {
          const isActive = settings.backgroundBlur === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setBackgroundBlur(id)}
              aria-pressed={isActive}
              title={hint}
              className={`flex-1 rounded-lg border py-2 text-center text-xs font-medium transition-[border-color,background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50 ${
                isActive
                  ? "border-[var(--accent)]/50 bg-[var(--accent-subtle)] text-[var(--accent)]"
                  : "border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent)]/25 hover:text-[var(--text-primary)]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ——— Main selector ——— */

const PRESET_IDS: AppBackgroundId[] = [
  "none",
  "warm-library",
  "dark-wood",
  "vintage-paper",
  "minimal-night",
  "soft-rain",
  "cream-tones",
];

export function BackgroundSelector() {
  const { settings, setBackground } = useSettings();

  const presets = BACKGROUNDS.filter((b) => PRESET_IDS.includes(b.id));
  const customMeta = BACKGROUNDS.find((b) => b.id === "custom")!;

  return (
    <div>
      {/* Preset grid */}
      <div className="grid grid-cols-4 gap-2">
        {presets.map((bg) => (
          <BackgroundCard
            key={bg.id}
            bg={bg}
            isActive={settings.background === bg.id}
            onClick={() => setBackground(bg.id)}
          />
        ))}
      </div>

      {/* Custom option */}
      <div className="mt-2">
        <BackgroundCard
          bg={customMeta}
          isActive={settings.background === "custom"}
          onClick={() => setBackground("custom", settings.customBackgroundUrl)}
        />
      </div>

      {/* Controls that appear only when "custom" is active */}
      {settings.background === "custom" && (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30 mt-4 p-4 flex flex-col gap-0">
          {/* URL input */}
          <div>
            <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              URL de la imagen
            </p>
            <CustomUrlInput
              value={settings.customBackgroundUrl}
              onChange={(url) => setBackground("custom", url)}
            />
            <p className="mt-2 text-[10px] leading-relaxed text-[var(--text-muted)]/70">
              Imágenes de alta resolución con tonos oscuros funcionan mejor. La
              imagen se oscurece y difumina automáticamente.
            </p>
          </div>

          {/* Blur intensity */}
          <BlurPicker />
        </div>
      )}
    </div>
  );
}
