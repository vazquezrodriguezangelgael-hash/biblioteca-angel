"use client";

import { useEffect } from "react";

/**
 * Registers /sw.js with the browser's Service Worker API.
 * Rendered once in the root layout; renders nothing visible.
 */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((registration) => {
        // Check for updates whenever the user navigates back to the page
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener("statechange", () => {
              if (
                newWorker.state === "installed" &&
                navigator.serviceWorker.controller
              ) {
                // A new version is available; the update will apply on next load
                console.info("[Anaquelar] Nueva versión disponible. Recarga para actualizar.");
              }
            });
          }
        });
      })
      .catch((err) => {
        console.warn("[Anaquelar] Service Worker no pudo registrarse:", err);
      });
  }, []);

  return null;
}
