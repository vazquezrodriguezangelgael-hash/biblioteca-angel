"use client";

import {
  useCallback,
  useEffect,
  useId,
  useReducer,
  useRef,
  useState,
} from "react";
import {
  COVER_ACCEPT,
  COVER_MAX_MB,
  getCoverStorage,
  inferCoverInputMode,
  toControlledInputValue,
  urlDraftFromCover,
  type CoverInputMode,
} from "@/lib/library";
import { CoverPreview } from "./CoverPreview";

const EMPTY = "";

type CoverInputProps = {
  value: string;
  onChange: (cover: string) => void;
  error?: string;
};

function safeUrlDraft(value: unknown): string {
  return toControlledInputValue(value, EMPTY);
}

type UrlDraftAction =
  | { type: "set"; value: unknown }
  | { type: "syncFromCover"; cover: string }
  | { type: "reset" };

function urlDraftReducer(state: string, action: UrlDraftAction): string {
  switch (action.type) {
    case "set":
      return safeUrlDraft(action.value);
    case "syncFromCover":
      return safeUrlDraft(urlDraftFromCover(action.cover));
    case "reset":
      return EMPTY;
    default:
      return safeUrlDraft(state);
  }
}

export function CoverInput({
  value = EMPTY,
  onChange,
  error,
}: CoverInputProps) {
  const coverValue = safeUrlDraft(value);
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lastSyncedCover = useRef<string | null>(null);
  const isUrlFieldFocused = useRef(false);

  const [mode, setMode] = useState<CoverInputMode>(() =>
    inferCoverInputMode(coverValue),
  );
  const [urlDraft, dispatchUrlDraft] = useReducer(
    urlDraftReducer,
    coverValue,
    (initialCover) =>
      safeUrlDraft(urlDraftFromCover(safeUrlDraft(initialCover))),
  );
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(EMPTY);

  const setUrlDraft = useCallback((next: unknown) => {
    dispatchUrlDraft({ type: "set", value: next });
  }, []);

  const syncUrlDraftFromCover = useCallback((cover: string) => {
    dispatchUrlDraft({ type: "syncFromCover", cover: safeUrlDraft(cover) });
  }, []);

  useEffect(() => {
    if (lastSyncedCover.current === coverValue) return;
    lastSyncedCover.current = coverValue;
    setMode(inferCoverInputMode(coverValue));
    if (!isUrlFieldFocused.current) {
      syncUrlDraftFromCover(coverValue);
    }
  }, [coverValue, syncUrlDraftFromCover]);

  const controlledUrlValue: string = safeUrlDraft(urlDraft);
  const previewSrc = coverValue.trim() ? coverValue : null;
  const displayError =
    safeUrlDraft(error) || safeUrlDraft(uploadError);

  const switchMode = (next: CoverInputMode) => {
    setMode(next);
    setUploadError(EMPTY);
    if (next === "url") {
      syncUrlDraftFromCover(coverValue);
    }
  };

  const handleFileSelect = async (file: File | undefined) => {
    if (!file) return;
    setIsUploading(true);
    setUploadError(EMPTY);

    try {
      const { ref } = await getCoverStorage().saveFromFile(file);
      const src = safeUrlDraft(ref?.src);
      onChange(src);
      lastSyncedCover.current = src;
      setMode("upload");
      dispatchUrlDraft({ type: "reset" });
    } catch (err) {
      setUploadError(
        safeUrlDraft(
          err instanceof Error ? err.message : "No se pudo cargar la imagen",
        ),
      );
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = EMPTY;
      }
    }
  };

  const applyUrl = () => {
    const next = controlledUrlValue.trim();
    onChange(next);
    lastSyncedCover.current = next;
    setUploadError(EMPTY);
  };

  const isUploadMode = mode === "upload";
  const isUrlMode = mode === "url";

  return (
    <div>
      <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
        Portada
      </span>

      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4">
        <div className="flex gap-4">
          <CoverPreview src={previewSrc} size="md" />

          <div className="min-w-0 flex-1">
            <div
              className="mb-4 flex rounded-full border border-[var(--border-subtle)] p-0.5"
              role="tablist"
              aria-label="Método de portada"
            >
              <ModeTab
                active={isUploadMode}
                onClick={() => switchMode("upload")}
              >
                Subir imagen
              </ModeTab>
              <ModeTab active={isUrlMode} onClick={() => switchMode("url")}>
                URL manual
              </ModeTab>
            </div>

            <div className={isUploadMode ? "space-y-3" : "hidden"} aria-hidden={!isUploadMode}>
              <input
                ref={fileInputRef}
                id={inputId}
                type="file"
                accept={COVER_ACCEPT}
                className="sr-only"
                tabIndex={isUploadMode ? 0 : -1}
                onChange={(e) => handleFileSelect(e.target.files?.[0])}
              />
              <button
                type="button"
                disabled={isUploading}
                tabIndex={isUploadMode ? 0 : -1}
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-[var(--accent)]/35 bg-[var(--accent)]/5 px-4 py-3 text-sm text-[var(--accent)] transition-all hover:border-[var(--accent)]/55 hover:bg-[var(--accent)]/10 disabled:opacity-50"
              >
                <UploadIcon />
                {isUploading ? "Cargando…" : "Seleccionar archivo"}
              </button>
              <p className="text-[11px] leading-relaxed text-[var(--text-muted)]/70">
                JPG, PNG, WebP o GIF · máx. {COVER_MAX_MB} MB. Ideal para
                ediciones raras o libros personalizados.
              </p>
            </div>

            <div className={isUrlMode ? "space-y-2" : "hidden"} aria-hidden={!isUrlMode}>
              <input
                type="url"
                value={controlledUrlValue}
                placeholder="https://ejemplo.com/portada.jpg"
                tabIndex={isUrlMode ? 0 : -1}
                onFocus={() => {
                  isUrlFieldFocused.current = true;
                }}
                onBlur={() => {
                  isUrlFieldFocused.current = false;
                }}
                onChange={(e) => {
                  setUrlDraft(e.currentTarget.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    applyUrl();
                  }
                }}
                className={`w-full rounded-md border bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/40 outline-none transition-colors focus:border-[var(--accent)]/50 focus:ring-1 focus:ring-[var(--accent)]/20 ${
                  displayError
                    ? "border-red-500/50"
                    : "border-[var(--border-subtle)] hover:border-white/10"
                }`}
              />
              <button
                type="button"
                tabIndex={isUrlMode ? 0 : -1}
                onClick={applyUrl}
                className="text-xs font-medium tracking-wide text-[var(--accent)] transition-colors hover:text-[var(--accent)]/80"
              >
                Aplicar URL
              </button>
              <p className="text-[11px] leading-relaxed text-[var(--text-muted)]/70">
                Usa Open Library u otra fuente para libros conocidos.
              </p>
            </div>
          </div>
        </div>
      </div>

      {displayError ? (
        <p className="mt-1.5 text-xs text-red-400/90" role="alert">
          {displayError}
        </p>
      ) : null}
    </div>
  );
}

function ModeTab({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`flex-1 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-wide transition-all ${
        active
          ? "bg-[var(--accent)]/15 text-[var(--accent)]"
          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
      }`}
    >
      {children}
    </button>
  );
}

function UploadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 10V2M8 2L5 5M8 2l3 3M2 11v2a1 1 0 001 1h10a1 1 0 001-1v-2"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
