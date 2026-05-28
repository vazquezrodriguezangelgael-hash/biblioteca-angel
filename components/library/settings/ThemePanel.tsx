"use client";

import { THEMES } from "@/lib/settings";
import { useSettings } from "@/context/SettingsContext";
import { ThemeCard } from "./ThemeCard";

export function ThemePanel() {
  const { settings, setTheme } = useSettings();

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Decorative glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[var(--accent)]/[0.03] blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[var(--accent)]/[0.025] blur-3xl" />
      </div>

      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
          Ambiente de lectura
        </p>
        <h2 className="mt-3 font-serif text-4xl font-light tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Temas
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
          Elige la paleta que mejor acompañe tu momento de lectura. El tema se
          aplica al instante y se recuerda entre sesiones.
        </p>
      </div>

      {/* Theme grid */}
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {THEMES.map((theme) => (
          <ThemeCard
            key={theme.id}
            theme={theme}
            isActive={settings.theme === theme.id}
            onClick={() => setTheme(theme.id)}
          />
        ))}
      </div>

      {/* Upcoming note */}
      <div className="mt-12 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30 px-6 py-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
          Próximamente
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
          Temas de temporada, modo de lectura nocturna adaptativo, y paletas personalizadas por el usuario.
        </p>
      </div>
    </section>
  );
}
