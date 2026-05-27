"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type UseHoverIntentOptions = {
  /** Retardo solo al entrar desde “ningún” elemento */
  showDelay?: number;
  hideDelay?: number;
};

/**
 * Hover optimizado: cambio instantáneo entre vecinos, retardo mínimo al salir.
 */
export function useHoverIntent<T extends string | null = string>(
  options: UseHoverIntentOptions = {},
) {
  const { showDelay = 0, hideDelay = 40 } = options;
  const [activeId, setActiveId] = useState<T | null>(null);
  const activeIdRef = useRef<T | null>(null);
  const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  activeIdRef.current = activeId;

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

      if (activeIdRef.current !== null && activeIdRef.current !== id) {
        if (showTimer.current) clearTimeout(showTimer.current);
        setActiveId(id);
        return;
      }

      if (activeIdRef.current === id) return;

      if (showTimer.current) clearTimeout(showTimer.current);
      if (showDelay <= 0) {
        setActiveId(id);
        return;
      }

      showTimer.current = setTimeout(() => {
        setActiveId(id);
        showTimer.current = null;
      }, showDelay);
    },
    [showDelay],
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
