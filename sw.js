// Offline support: app files are cached on install; photos and fonts are cached the first time they load.
const VERSION = "v3";
const APP = `cc-app-${VERSION}`;
const RUNTIME = `cc-runtime-${VERSION}`;
const FILES = [
  "./", "index.html", "manifest.webmanifest", "css/app.css", "data/uscis-2025-questions.json", "data/officials.json",
  "js/app.js", "js/lessons.js", "js/photos.js", "js/match.js", "js/speech.js", "js/officials.js",
  "js/lessons/branches.js", "js/lessons/ideas.js", "js/lessons/govt2.js", "js/lessons/rights.js",
  "js/lessons/founding.js", "js/lessons/civilwar.js", "js/lessons/modern.js", "js/lessons/symbols.js", "js/lessons/officials.js",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(APP).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== APP && k !== RUNTIME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    // App files: network first (so updates arrive), cache when offline.
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(APP).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((r) => r || caches.match("index.html")))
    );
    return;
  }

  // Photos (Wikimedia) and fonts (Google): cache first.
  if (/wikimedia\.org$|fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone(); caches.open(RUNTIME).then((c) => c.put(req, copy)); return res;
      }))
    );
  }
});
