// Service worker: guarda los archivos de la app para que abra rápido y funcione sin internet.
// Si cambias algún archivo, sube el número de versión para que el móvil descargue lo nuevo.
const VERSION = "nevera-v1";
const ARCHIVOS = ["./", "./index.html", "./manifest.json", "./zxing.min.js",
                  "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(nombres =>
    Promise.all(nombres.filter(n => n !== VERSION).map(n => caches.delete(n)))));
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  // Solo nuestros archivos; las búsquedas en Open Food Facts van siempre a internet
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
