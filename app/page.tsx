import { Header } from "@/components/library/Header";
import { Hero } from "@/components/library/Hero";
import { LibrarySection } from "@/components/library/LibrarySection";
import { LibraryShell } from "@/components/library/LibraryShell";

export default function Home() {
  return (
    <LibraryShell>
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Header />
      <main>
        <Hero />
        <LibrarySection />
      </main>
      <footer className="border-t border-[var(--border-subtle)] py-8 text-center">
        <p className="text-xs tracking-[0.15em] text-[var(--text-muted)]/50 uppercase">
          Biblioteca Angel · {new Date().getFullYear()}
        </p>
      </footer>
    </div>
    </LibraryShell>
  );
}
