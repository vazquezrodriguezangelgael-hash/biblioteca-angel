"use client";

import { ANIMATION_LEVELS, THEMES } from "@/lib/settings";
import type { AnimationLevel } from "@/lib/settings";
import { useSettings } from "@/context/SettingsContext";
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
    </section>
  );
}
