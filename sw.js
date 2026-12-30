// Funziona anche senza rete: prima la rete (per avere gli aggiornamenti), poi la copia salvata.
const CACHE = "c317-v6";
const FILE = ["./", "index.html", "style.css", "app.js", "norme.js", "dettaglio.js", "schede.js", "q-diritto.js", "q-amm-imm.js", "q-logica-sit.js", "q-imm2.js", "q-amm2.js", "q-altri2.js", "q-norme1.js", "q-norme2.js", "q-norme3.js", "q-norme4.js", "q-norme5.js", "norme-quiz.js", "manifest.webmanifest", "icona.svg", "norme-concorso-317.pdf"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("c317-") && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
