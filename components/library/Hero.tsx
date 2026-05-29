"use client";

import { useSettings } from "@/context/SettingsContext";

export function Hero() {
  const { settings } = useSettings();
  const { welcomeTitle, welcomeDescription } = settings;

  return (
    <section className="mx-auto max-w-6xl px-5 pt-6 pb-1 sm:px-8 sm:pt-8 sm:pb-2">
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 px-5 py-5 sm:px-8 sm:py-6">
        {/* Ambient glow — subtle, won't distract */}
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--accent)]/[0.04] blur-3xl"
          aria-hidden
        />

        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[var(--accent)]">
          Bienvenida
        </p>
        <h1 className="mt-2 max-w-xl font-serif text-xl font-light leading-snug tracking-tight text-[var(--text-primary)] sm:text-2xl">
          {welcomeTitle}
        </h1>
        <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
          {welcomeDescription}
        </p>
      </div>
    </section>
  );
}
