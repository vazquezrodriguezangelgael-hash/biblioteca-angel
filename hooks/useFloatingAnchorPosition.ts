"use client";

import { useCallback, useLayoutEffect, useState } from "react";

export type FloatingPosition = {
  left: number;
  top: number;
};

const PREVIEW_WIDTH = 168;
const VIEWPORT_PAD = 10;
const GAP_ABOVE_SPINE = 10;

function clampPosition(
  anchor: HTMLElement,
): FloatingPosition {
  const rect = anchor.getBoundingClientRect();
  let left = rect.left + rect.width / 2;
  const top = rect.top - GAP_ABOVE_SPINE;

  const half = PREVIEW_WIDTH / 2;
  left = Math.max(
    VIEWPORT_PAD + half,
    Math.min(left, window.innerWidth - VIEWPORT_PAD - half),
  );

  return { left, top };
}

/**
 * Sigue un elemento ancla y recalcula posición fija (viewport) en scroll/resize.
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

    const scrollParent = anchor.closest(".physical-library-scroll");
    window.addEventListener("resize", update, { passive: true });
    window.addEventListener("scroll", update, { passive: true, capture: true });
    scrollParent?.addEventListener("scroll", update, { passive: true });

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, { capture: true });
      scrollParent?.removeEventListener("scroll", update);
    };
  }, [anchor, enabled, update]);

  return position;
}
