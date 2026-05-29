"use client";

import { useEffect, useState } from "react";
import {
  ANIMATION_LEVELS,
  DEFAULT_COLLECTION_NAME,
  DEFAULT_WELCOME_DESCRIPTION,
  DEFAULT_WELCOME_TITLE,
  THEMES,
} from "@/lib/settings";
import type { AnimationLevel } from "@/lib/settings";
import { useSettings } from "@/context/SettingsContext";
import { getCollectionInitials } from "@/components/library/Header";
import { ThemeCard } from "./ThemeCard";
import { BackgroundSelector } from "./BackgroundSelector";

/* ——— Section wrapper ——— */
function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30 p-6">
      <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
        {label}
      </p>
      {children}
    </div>
  );
}

/* ——— Animation radio button ——— */
function AnimationOption({
  id,
  label,
  description,
  isActive,
  onClick,
}: {
  id: AnimationLevel;
  label: string;
  description: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-start gap-3.5 rounded-lg border px-4 py-3.5 text-left transition-[border-color,background-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50 ${
        isActive
          ? "border-[var(--accent)]/40 bg-[var(--accent-subtle)] shadow-[0_0_0_1px_var(--accent-subtle)]"
          : "border-[var(--border-subtle)] hover:border-[var(--accent)]/25 hover:bg-[var(--bg-elevated)]/50"
      }`}
      aria-pressed={isActive}
    >
      {/* Radio indicator */}
      <span
        className={`mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
          isActive
            ? "border-[var(--accent)] bg-[var(--accent)]"
            : "border-[var(--text-muted)]/40"
        }`}
        aria-hidden
      >
        {isActive && (
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--bg-primary)]" />
        )}
      </span>

      <div>
        <p className="text-sm font-medium text-[var(--text-primary)]">{label}</p>
        <p className="mt-0.5 text-xs leading-snug text-[var(--text-muted)]">
          {description}
        </p>
      </div>
    </button>
  );
}

/* ——— Future placeholder item ——— */
function FutureItem({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] px-4 py-3">
      <p className="text-sm text-[var(--text-primary)]">{label}</p>
      <span className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 text-[10px] uppercase tracking-wide text-[var(--text-muted)]/70">
        Próximamente
      </span>
    </div>
  );
}

/* ——— Welcome toggle row ——— */

function ToggleRow({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-[var(--border-subtle)] px-4 py-3.5">
      <div>
        <p className="text-sm font-medium text-[var(--text-primary)]">{label}</p>
        <p className="mt-0.5 text-xs text-[var(--text-muted)]">{hint}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full border transition-[background-color,border-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50 ${
          checked
            ? "border-[var(--accent)]/50 bg-[var(--accent)]/20"
            : "border-[var(--border-subtle)] bg-[var(--bg-primary)]"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full border transition-[left,border-color,background-color] duration-200 ${
            checked
              ? "left-[calc(100%-1.375rem)] border-[var(--accent)]/60 bg-[var(--accent)]"
              : "left-0.5 border-[var(--border-subtle)] bg-[var(--text-muted)]/40"
          }`}
        />
      </button>
    </div>
  );
}

/* ——— Collection name field ——— */

function CollectionNameInput() {
  const { settings, setCollectionName } = useSettings();
  const [draft, setDraft] = useState(settings.collectionName);

  useEffect(() => { setDraft(settings.collectionName); }, [settings.collectionName]);

  const commit = () => {
    const trimmed = draft.trim() || DEFAULT_COLLECTION_NAME;
    setDraft(trimmed);
    setCollectionName(trimmed);
  };

  const initials = getCollectionInitials(draft || DEFAULT_COLLECTION_NAME);

  return (
    <div className="flex flex-col gap-3">
      <div>
        <label
          htmlFor="collection-name"
          className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]"
        >
          Nombre de la colección
        </label>

        {/* Preview + input row */}
        <div className="flex items-center gap-3">
          {/* Live initials preview */}
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[var(--accent)]/30 bg-[var(--accent)]/5 font-serif text-sm font-semibold tracking-widest text-[var(--accent)]"
            aria-hidden
          >
            {initials}
          </span>

          <input
            id="collection-name"
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                commit();
                (e.target as HTMLInputElement).blur();
              }
            }}
            placeholder={DEFAULT_COLLECTION_NAME}
            className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/40 transition-colors duration-150 focus:border-[var(--accent)]/40 focus:outline-none focus:ring-1 focus:ring-[var(--accent)]/30"
          />
        </div>

        <p className="mt-1.5 text-[10px] leading-relaxed text-[var(--text-muted)]/60">
          Las iniciales del logo se generan automáticamente (palabras como
          &quot;de&quot;, &quot;la&quot;, &quot;el&quot; son ignoradas).
        </p>
      </div>
    </div>
  );
}

/* ——— Editable welcome text fields ——— */

function WelcomeEditor() {
  const { settings, toggleWelcome, setWelcomeTitle, setWelcomeDescription } =
    useSettings();

  const [title, setTitle] = useState(settings.welcomeTitle);
  const [desc, setDesc] = useState(settings.welcomeDescription);

  // Keep local drafts in sync if settings change externally
  useEffect(() => { setTitle(settings.welcomeTitle); }, [settings.welcomeTitle]);
  useEffect(() => { setDesc(settings.welcomeDescription); }, [settings.welcomeDescription]);

  return (
    <div className="flex flex-col gap-3">
      <ToggleRow
        label="Mostrar bienvenida"
        hint="Muestra un bloque de introducción sobre la biblioteca"
        checked={settings.showWelcome}
        onChange={toggleWelcome}
      />

      {settings.showWelcome && (
        <div className="flex flex-col gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/20 px-4 py-4">
          {/* Title */}
          <div>
            <label
              htmlFor="welcome-title"
              className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]"
            >
              Título
            </label>
            <input
              id="welcome-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => {
                const t = title.trim() || DEFAULT_WELCOME_TITLE;
                setTitle(t);
                setWelcomeTitle(t);
              }}
              placeholder={DEFAULT_WELCOME_TITLE}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/40 transition-colors duration-150 focus:border-[var(--accent)]/40 focus:outline-none focus:ring-1 focus:ring-[var(--accent)]/30"
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="welcome-desc"
              className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]"
            >
              Descripción
            </label>
            <input
              id="welcome-desc"
              type="text"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              onBlur={() => {
                setWelcomeDescription(desc.trim());
              }}
              placeholder={DEFAULT_WELCOME_DESCRIPTION}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/40 transition-colors duration-150 focus:border-[var(--accent)]/40 focus:outline-none focus:ring-1 focus:ring-[var(--accent)]/30"
            />
          </div>
        </div>
      )}
    </div>
  );
}

/* ——— Main component ——— */
export function SettingsPanel() {
  const { settings, setTheme, setAnimation } = useSettings();

  return (
    <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Header */}
      <div className="mb-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
          Espacio personal
        </p>
        <h2 className="mt-3 font-serif text-4xl font-light tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Configuración
        </h2>
      </div>

      <div className="flex flex-col gap-5">
        {/* ——— Bienvenida ——— */}
        <Section label="Bienvenida">
          <div className="flex flex-col gap-4">
            <CollectionNameInput />
            <div className="border-t border-[var(--border-subtle)]" />
            <WelcomeEditor />
          </div>
        </Section>

        {/* ——— Apariencia ——— */}
        <Section label="Apariencia · Tema">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {THEMES.map((theme) => (
              <ThemeCard
                key={theme.id}
                theme={theme}
                isActive={settings.theme === theme.id}
                onClick={() => setTheme(theme.id)}
              />
            ))}
          </div>
        </Section>

        {/* ——— Atmósfera ——— */}
        <Section label="Atmósfera · Fondo">
          <BackgroundSelector />
        </Section>

        {/* ——— Animaciones ——— */}
        <Section label="Animaciones">
          <div className="flex flex-col gap-2.5">
            {ANIMATION_LEVELS.map(({ id, label, description }) => (
              <AnimationOption
                key={id}
                id={id}
                label={label}
                description={description}
                isActive={settings.animation === id}
                onClick={() => setAnimation(id)}
              />
            ))}
          </div>
        </Section>

        {/* ——— Datos (placeholder) ——— */}
        <Section label="Colección y datos">
          <div className="flex flex-col gap-2">
            <FutureItem label="Exportar biblioteca" />
            <FutureItem label="Importar desde CSV o JSON" />
            <FutureItem label="Respaldar en la nube" />
          </div>
        </Section>
      </div>

      {/* ——— Acerca de ——— */}
      <div className="mt-10 border-t border-[var(--border-subtle)] pt-10">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]/50">
          Acerca de
        </p>
        <p className="max-w-prose text-sm leading-relaxed text-[var(--text-muted)]/70">
          Anaquelar es una aplicación que nació del deseo de una persona y que,
          poco a poco, se convertirá en la de muchas otras. Es un espacio más
          que personal para quienes disfrutan de la lectura y desean llevar su
          colección a todas partes. Aquí viven recuerdos, caminos, lecciones y
          vida.
        </p>
        <div className="mt-6 flex flex-col gap-0.5">
          <p className="text-xs text-[var(--text-muted)]/50">Versión 1.0</p>
          <p className="text-xs text-[var(--text-muted)]/50">
            Creado por Ing. Langostin
          </p>
        </div>
      </div>
    </section>
  );
}
