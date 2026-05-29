/**
 * Anaquelar — Service Worker
 *
 * Strategy:
 *  - Static assets (/_next/static/**): cache-first.
 *    Next.js includes a content hash in every filename, so a cached file
 *    is always valid until a new deployment produces a new hash.
 *  - Navigation requests (HTML): network-first with cache fallback.
 *    This ensures the user always gets the latest shell when online, while
 *    still loading the app when offline.
 *  - Everything else (images, API, fonts): network-first with cache fallback.
 */

const CACHE_STATIC = "anaquelar-static-v1";
const CACHE_PAGES  = "anaquelar-pages-v1";

/* ─── Install: pre-cache the app shell ─────────────────────────── */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_PAGES)
      .then((cache) => cache.addAll(["/"])) // minimal shell pre-cache
      .then(() => self.skipWaiting()),       // activate immediately
  );
});

/* ─── Activate: purge outdated caches ──────────────────────────── */
self.addEventListener("activate", (event) => {
  const KNOWN = [CACHE_STATIC, CACHE_PAGES];
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => !KNOWN.includes(k))
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()), // take control of existing tabs
  );
});

/* ─── Fetch ─────────────────────────────────────────────────────── */
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Only intercept same-origin requests
  if (url.origin !== self.location.origin) return;

  // _next/static — these files have immutable content hashes → cache-first
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request, CACHE_STATIC));
    return;
  }

  // HTML navigation and everything else → network-first
  event.respondWith(networkFirst(request, CACHE_PAGES));
});

/* ─── Helpers ───────────────────────────────────────────────────── */

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;
    // Offline fallback: serve the cached root shell for navigation requests
    if (request.mode === "navigate") {
      const fallback = await cache.match("/");
      if (fallback) return fallback;
    }
    return new Response("Sin conexión", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}
