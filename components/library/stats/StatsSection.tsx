import { ValueStats } from "./ValueStats";

export function StatsSection() {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
          Panorama íntimo
        </p>
        <h2 className="mt-3 font-serif text-4xl font-light tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Estadísticas
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          Una mirada tranquila al valor de tu colección y a los libros que
          quieres sumar más adelante.
        </p>
      </div>
      <ValueStats />
    </section>
  );
}
