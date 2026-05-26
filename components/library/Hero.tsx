export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-12 pb-4 sm:px-8 sm:pt-16 sm:pb-8">
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 px-6 py-10 sm:px-10 sm:py-14">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--accent)]/[0.04] blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[var(--accent)]/[0.03] blur-3xl"
          aria-hidden
        />

        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[var(--accent)]">
          Bienvenida
        </p>
        <h1 className="mt-4 max-w-xl font-serif text-3xl font-light leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-[2.75rem]">
          Tu espacio de lectura,{" "}
          <span className="italic text-[var(--accent)]">elegante y sereno</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Ideas, historias y mundos reunidos en un solo lugar. Una biblioteca
          digital pensada para disfrutarse con calma.
        </p>
      </div>
    </section>
  );
}
