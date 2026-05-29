"use client";

import { useState } from "react";
import { SettingsProvider, useSettings } from "@/context/SettingsContext";
import { Header } from "../Header";
import { Hero } from "../Hero";
import { LibrarySection } from "../LibrarySection";
import { StatsSection } from "../stats/StatsSection";
import { WishlistSection } from "../wishlist/WishlistSection";
import { SettingsPanel } from "../settings/SettingsPanel";
import { ThemePanel } from "../settings/ThemePanel";
import { BottomNavigation } from "./BottomNavigation";
import { BackgroundLayer } from "../backgrounds/BackgroundLayer";
import type { AppTab } from "./navigation";

function AppShell() {
  const [activeTab, setActiveTab] = useState<AppTab>("library");
  const { settings } = useSettings();

  return (
    <div className="app-atmosphere min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Atmospheric background — renders the blurred image layer for the
          "custom" preset; gradient presets are pure-CSS via .app-atmosphere. */}
      <BackgroundLayer />
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="pb-28 md:pb-0">
        <div className="app-tab-panel" key={activeTab}>
          {activeTab === "library" && (
            <>
              {settings.showWelcome && <Hero />}
              <LibrarySection />
            </>
          )}
          {activeTab === "wishlist" && <WishlistSection />}
          {activeTab === "stats" && <StatsSection />}
          {activeTab === "settings" && <SettingsPanel />}
          {activeTab === "themes" && <ThemePanel />}
        </div>
      </main>
      <footer className="hidden border-t border-[var(--border-subtle)] py-8 text-center md:block">
        <p className="text-xs tracking-[0.15em] text-[var(--text-muted)]/50 uppercase">
          Anaquelar · {new Date().getFullYear()}
        </p>
      </footer>
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export function ReadingApp() {
  return (
    <SettingsProvider>
      <AppShell />
    </SettingsProvider>
  );
}
