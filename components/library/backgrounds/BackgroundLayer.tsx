"use client";

import { memo } from "react";
import { useSettings, hasActiveCustomBackground } from "@/context/SettingsContext";

/**
 * Renders the blurred fixed image layer for the "custom" background preset.
 *
 * Only mounted when the user has selected background === "custom" and
 * supplied a URL.  For the CSS-gradient presets this component is a no-op —
 * those atmospheres are applied entirely via the `.app-atmosphere` CSS class
 * using `:root[data-bg="..."]` selectors in globals.css, which requires zero
 * extra DOM elements.
 *
 * Stacking context:
 *   .app-atmosphere  →  position:relative; z-index:1   (set by CSS when data-bg="custom")
 *     .bg-custom-layer  →  position:fixed; z-index:-1  (within the stacking context above)
 *       .__image     →  blurred background image
 *       .__overlay   →  dark translucent veil for readability
 */
function BackgroundLayerComponent() {
  const { settings } = useSettings();

  if (settings.background !== "custom" || !hasActiveCustomBackground(settings)) {
    return null;
  }

  return (
    <div className="bg-custom-layer" aria-hidden="true">
      <div className="bg-custom-layer__image" />
      <div className="bg-custom-layer__overlay" />
    </div>
  );
}

export const BackgroundLayer = memo(BackgroundLayerComponent);
