"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type UseHoverIntentOptions = {
  showDelay?: number;
  hideDelay?: number;
};

/**
 * Hover con pequeño retardo para transiciones fluidas entre elementos vecinos.
 */
export function useHoverIntent<T extends string | null = string>(
  options: UseHoverIntentOptions = {},
) {
  const { showDelay = 60, hideDelay = 100 } = options;
  const [activeId, setActiveId] = useState<T | null>(null);
  const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (showTimer.current) clearTimeout(showTimer.current);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    showTimer.current = null;
    hideTimer.current = null;
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const enter = useCallback(
    (id: T) => {
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
        hideTimer.current = null;
      }
      if (activeId === id) return;

      if (showTimer.current) clearTimeout(showTimer.current);
      showTimer.current = setTimeout(() => {
        setActiveId(id);
        showTimer.current = null;
      }, showDelay);
    },
    [activeId, showDelay],
  );

  const leave = useCallback(
    (id: T) => {
      if (showTimer.current) {
        clearTimeout(showTimer.current);
        showTimer.current = null;
      }

      hideTimer.current = setTimeout(() => {
        setActiveId((current) => (current === id ? null : current));
        hideTimer.current = null;
      }, hideDelay);
    },
    [hideDelay],
  );

  const clear = useCallback(() => {
    clearTimers();
    setActiveId(null);
  }, [clearTimers]);

  const bind = useCallback(
    (id: T) => ({
      onMouseEnter: () => enter(id),
      onMouseLeave: () => leave(id),
      onFocus: () => enter(id),
      onBlur: () => leave(id),
    }),
    [enter, leave],
  );

  return { activeId, bind, clear };
}
