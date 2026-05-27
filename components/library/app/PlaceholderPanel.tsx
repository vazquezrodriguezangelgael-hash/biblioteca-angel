import type { AppTab } from "./navigation";

type PlaceholderPanelProps = {
  type: Extract<AppTab, "settings" | "themes">;
};

const CONTENT = {
  settings: {
    eyebrow: "Espacio personal",
    title: "Configuración",
    copy: "Aquí vivirán tus preferencias de lectura, respaldos, importaciones y ajustes de colección.",
    items: ["Respaldo de datos", "Preferencias de moneda", "Importar y exportar biblioteca"],
  },
  themes: {
    eyebrow: "Ambiente de lectura",
    title: "Temas",
    copy: "Un lugar preparado para futuros ambientes visuales: noche cálida, sepia, alto contraste y modos de lectura.",
    items: ["Noche cálida", "Sepia editorial", "Contraste suave"],
  },
} as const;

export function PlaceholderPanel({ type }: PlaceholderPanelProps) {
  const content = CONTENT[type];

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/35 px-6 py-10 sm:px-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--accent)]/[0.035] blur-3xl" />
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
          {content.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-4xl font-light tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {content.title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)]">
          {content.copy}
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {content.items.map((item) => (
            <div
              key={item}
              className="rounded-lg border border-[var(--border-subtle)] bg-black/10 p-4"
            >
              <p className="text-sm text-[var(--text-primary)]">{item}</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]/70">
                Próximamente
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
