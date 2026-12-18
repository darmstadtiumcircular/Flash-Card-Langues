/* Mode hors ligne : l'application est gardée en mémoire sur le téléphone.
   Changez le numéro de version ci-dessous à chaque mise à jour importante. */
const VERSION = "flashcards-v2";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];
const FONTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k === "flashcards-v1").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Réponse immédiate depuis la mémoire, puis mise à jour en arrière-plan. */
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !(u.origin === location.origin || FONTS.includes(u.hostname))) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r }).catch(() => hit);
    return hit || net;
  }));
});
