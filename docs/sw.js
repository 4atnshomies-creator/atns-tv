// ATN's TV — standalone copy service worker (GitHub-hosted edition).
//
// Caches ONLY this copy's own static assets (page shell, player
// libraries, icons, theme image) so the site loads fully from cache on
// any static host, including under a subpath (GitHub Pages project
// site): every path below is resolved against this worker's scope.
//
// It never caches cross-origin traffic. Home-server API/guide data,
// streams, Plex/Jellyfin/Seerr data and poster images are always live
// from the network and are never stored (Atian's rule: no caching of
// his library or guide data anywhere).
//
// Republishing: bump CACHE (atn-tv-gh-vN) whenever the bundle changes,
// together with HOME_SW_MARKER in index.html if the home site moved.
const CACHE = "atn-tv-gh-v1";
const SCOPE = self.registration.scope;
const A = p => new URL(p, SCOPE).toString();
const SHELL = ["", "index.html", "icon.svg", "icon-192.png",
  "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png",
  "manifest.json", "mpegts.js?v=20261228", "hls.min.js",
  "circuit-bg.png"].map(A);
// Same-origin static file types handled cache-first at runtime, as a
// safety net for any static asset not in the precache list above.
const STATIC_EXT = /\.(?:js|css|png|jpe?g|gif|webp|svg|ico|json|woff2?|ttf|otf)$/i;
const SCOPE_PATH = new URL(SCOPE).pathname;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin ||
      url.pathname.endsWith("/sw.js")) {
    return; // cross-origin (home server, Plex, playlists, posters): network only
  }
  // Page: network first so updates land, cached shell as offline fallback.
  if (e.request.mode === "navigate" || url.pathname === SCOPE_PATH ||
      url.pathname === SCOPE_PATH + "index.html") {
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(A("index.html"), copy));
      return r;
    }).catch(() => caches.match(A("index.html"))));
    return;
  }
  // Static assets: cache-first; on a miss, fetch and store a copy.
  if (STATIC_EXT.test(url.pathname)) {
    e.respondWith(caches.match(e.request).then(hit => {
      if (hit) return hit;
      return fetch(e.request).then(r => {
        if (r.ok) {
          const copy = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return r;
      });
    }));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
