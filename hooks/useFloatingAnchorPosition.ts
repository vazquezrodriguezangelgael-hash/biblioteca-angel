"use client";

import { useCallback, useLayoutEffect, useState } from "react";

export type FloatingPlacement = "above" | "below";

export type FloatingPosition = {
  left: number;
  top: number;
  /** Whether the preview renders above or below the anchor element */
  placement: FloatingPlacement;
};

const PREVIEW_WIDTH = 168;
const VIEWPORT_PAD = 10;
const GAP = 10;
/**
 * Viewport space (px) above the anchor needed to prefer the "above" placement.
 * Ensures the ~380px card has breathing room even on the first shelf row.
 */
const MIN_SPACE_ABOVE = 280;

function clampPosition(anchor: HTMLElement): FloatingPosition {
  const rect = anchor.getBoundingClientRect();

  const placement: FloatingPlacement = rect.top >= MIN_SPACE_ABOVE ? "above" : "below";
  const top = placement === "above" ? rect.top - GAP : rect.bottom + GAP;

  let left = rect.left + rect.width / 2;
  const half = PREVIEW_WIDTH / 2;
  left = Math.max(
    VIEWPORT_PAD + half,
    Math.min(left, window.innerWidth - VIEWPORT_PAD - half),
  );

  return { left, top, placement };
}

/**
 * Sigue un elemento ancla y recalcula posición fija (viewport) en scroll/resize.
 * Decide automáticamente si la preview debe aparecer arriba o abajo del ancla.
 */
export function useFloatingAnchorPosition(
  anchor: HTMLElement | null,
  enabled: boolean,
) {
  const [position, setPosition] = useState<FloatingPosition | null>(null);

  const update = useCallback(() => {
    if (!anchor || !enabled) {
      setPosition(null);
      return;
    }
    setPosition(clampPosition(anchor));
  }, [anchor, enabled]);

  useLayoutEffect(() => {
    update();
    if (!anchor || !enabled) return;

    window.addEventListener("resize", update, { passive: true });
    window.addEventListener("scroll", update, { passive: true, capture: true });

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, { capture: true });
    };
  }, [anchor, enabled, update]);

  return position;
}
