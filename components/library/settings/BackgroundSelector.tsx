"use client";

import { memo, useRef, useState, useEffect } from "react";
import {
  BACKGROUND_ACCEPT,
  BACKGROUND_MAX_MB,
  BACKGROUNDS,
  loadCustomBackground,
} from "@/lib/settings";
import type {
  AppBackgroundId,
  BackgroundBlurLevel,
  BackgroundMeta,
  CustomBackgroundSource,
} from "@/lib/settings";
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

/* ——— Source tabs (URL / upload) ——— */

const SOURCE_TABS: { id: CustomBackgroundSource; label: string }[] = [
  { id: "url", label: "URL" },
  { id: "local", label: "Subir imagen" },
];

function SourceTabs({
  active,
  onChange,
}: {
  active: CustomBackgroundSource;
  onChange: (source: CustomBackgroundSource) => void;
}) {
  return (
    <div
      className="mb-4 flex gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1"
      role="tablist"
      aria-label="Origen de la imagen de fondo"
    >
      {SOURCE_TABS.map(({ id, label }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(id)}
            className={`flex-1 rounded-md py-2 text-xs font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50 ${
              isActive
                ? "bg-[var(--accent-subtle)] text-[var(--accent)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

/* ——— Local file upload ——— */

function CustomUploadInput() {
  const { settings, uploadCustomBackground } = useSettings();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [localPreview, setLocalPreview] = useState<string | null>(() =>
    settings.customBackgroundSource === "local" ? loadCustomBackground() : null,
  );

  useEffect(() => {
    if (settings.customBackgroundSource === "local") {
      setLocalPreview(loadCustomBackground());
    }
  }, [settings.customBackgroundSource, settings.background]);

  const handleFileSelect = async (file: File | undefined) => {
    if (!file) return;
    setIsUploading(true);
    setUploadError("");

    const result = await uploadCustomBackground(file);
    setIsUploading(false);

    if (!result.ok) {
      setUploadError(result.error);
      return;
    }

    setLocalPreview(loadCustomBackground());
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept={BACKGROUND_ACCEPT}
        className="sr-only"
        aria-label="Seleccionar imagen de fondo"
        onChange={(e) => void handleFileSelect(e.target.files?.[0])}
      />

      {localPreview && (
        <div
          className="mb-3 h-24 w-full overflow-hidden rounded-lg border border-[var(--border-subtle)]"
          style={{
            backgroundImage: `url("${localPreview}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden
        />
      )}

      <button
        type="button"
        disabled={isUploading}
        onClick={() => fileInputRef.current?.click()}
        className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)]/30 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50"
      >
        {isUploading
          ? "Guardando imagen…"
          : localPreview
            ? "Cambiar imagen"
            : "Elegir imagen del dispositivo"}
      </button>

      <p className="mt-2 text-[10px] leading-relaxed text-[var(--text-muted)]/70">
        JPG, PNG, WebP o GIF · máximo {BACKGROUND_MAX_MB} MB. La imagen se guarda
        en este dispositivo y funciona sin conexión.
      </p>

      {uploadError && (
        <p className="mt-2 text-xs text-red-400/90" role="alert">
          {uploadError}
        </p>
      )}
    </div>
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
  const { settings, setBackground, setCustomBackgroundSource } = useSettings();

  const presets = BACKGROUNDS.filter((b) => PRESET_IDS.includes(b.id));
  const customMeta = BACKGROUNDS.find((b) => b.id === "custom")!;
  const source = settings.customBackgroundSource ?? "url";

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
          onClick={() => setBackground("custom")}
        />
      </div>

      {/* Controls that appear only when "custom" is active */}
      {settings.background === "custom" && (
        <div className="mt-4 flex flex-col gap-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30 p-4">
          <SourceTabs active={source} onChange={setCustomBackgroundSource} />

          {source === "url" ? (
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
          ) : (
            <div>
              <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Imagen del dispositivo
              </p>
              <CustomUploadInput />
            </div>
          )}

          <BlurPicker />
        </div>
      )}
    </div>
  );
}
