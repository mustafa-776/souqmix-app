/* ==========================================================================
   Souq Mix App — Offline Service Worker (v1)
   Cache-first with background refresh for local app shell assets.
   Skips /api/* requests and /downloads/*.apk binary downloads.
   ========================================================================== */

const CACHE_NAME = "souqmix-app-v8";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./admin.html",
  "./manifest.webmanifest",
  "./assets/css/app.css",
  "./assets/css/admin.css",
  "./assets/js/app.js",
  "./assets/js/cloud-sync.js",
  "./data/firebase-config.js",
  "./data/catalog.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/img/hero-tech.jpg",
  "./assets/img/hero-care.jpg",
  "./assets/img/item-instax.jpg",
  "./assets/img/item-qv.jpg",
  "./assets/img/item-band.jpg",
  "./assets/img/item-extension.png",
  "./assets/img/item-handgrip.png",
  "./assets/img/item-thermal.png",
  "./assets/img/item-socks.png",
  "./assets/img/item-airfryer.png",
  "./assets/img/item-coffeemaker.png",
  "./assets/img/item-powerbank.png",
  "./assets/img/item-inflator.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (
    url.pathname.includes("/api/") ||
    url.pathname.includes("/downloads/") ||
    url.pathname.endsWith(".apk") ||
    url.pathname.endsWith(".aab") ||
    url.pathname.endsWith(".zip") ||
    url.pathname.endsWith(".xml") ||
    url.pathname.endsWith(".txt")
  ) {
    return;
  }

  if (url.origin !== self.location.origin) {
    return;
  }

  const isCodeOrDoc =
    req.mode === "navigate" ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".css") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".webmanifest");

  if (isCodeOrDoc) {
    event.respondWith(
      fetch(req, { cache: "no-cache" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
