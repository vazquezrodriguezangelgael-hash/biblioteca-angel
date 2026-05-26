export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-8">
        <a href="/" className="group flex items-center gap-3">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--accent)]/30 bg-[var(--accent)]/5 font-serif text-sm font-semibold tracking-widest text-[var(--accent)] transition-colors duration-300 group-hover:border-[var(--accent)]/60 group-hover:bg-[var(--accent)]/10"
            aria-hidden
          >
            BA
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-lg leading-none tracking-wide text-[var(--text-primary)] sm:text-xl">
              Biblioteca Angel
            </span>
            <span className="mt-0.5 hidden text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] sm:block">
              Colección personal
            </span>
          </div>
        </a>

        <nav
          className="flex items-center gap-1 sm:gap-2"
          aria-label="Navegación principal"
        >
          <NavLink href="#mi-biblioteca" active>
            Biblioteca
          </NavLink>
          <NavLink href="#mi-biblioteca">Colección</NavLink>
        </nav>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
  active = false,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <a
      href={href}
      className={`rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-all duration-300 sm:px-4 sm:py-2 sm:text-sm ${
        active
          ? "bg-[var(--accent)]/10 text-[var(--accent)]"
          : "text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-primary)]"
      }`}
    >
      {children}
    </a>
  );
}
