"use client";

import { useState } from "react";
import { Header } from "../Header";
import { Hero } from "../Hero";
import { LibrarySection } from "../LibrarySection";
import { StatsSection } from "../stats/StatsSection";
import { WishlistSection } from "../wishlist/WishlistSection";
import { BottomNavigation } from "./BottomNavigation";
import { PlaceholderPanel } from "./PlaceholderPanel";
import type { AppTab } from "./navigation";

export function ReadingApp() {
  const [activeTab, setActiveTab] = useState<AppTab>("library");

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="pb-28 md:pb-0">
        <div className="app-tab-panel" key={activeTab}>
          {activeTab === "library" && (
            <>
              <Hero />
              <LibrarySection />
            </>
          )}
          {activeTab === "wishlist" && <WishlistSection />}
          {activeTab === "stats" && <StatsSection />}
          {activeTab === "settings" && <PlaceholderPanel type="settings" />}
          {activeTab === "themes" && <PlaceholderPanel type="themes" />}
        </div>
      </main>
      <footer className="hidden border-t border-[var(--border-subtle)] py-8 text-center md:block">
        <p className="text-xs tracking-[0.15em] text-[var(--text-muted)]/50 uppercase">
          Biblioteca Angel · {new Date().getFullYear()}
        </p>
      </footer>
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
