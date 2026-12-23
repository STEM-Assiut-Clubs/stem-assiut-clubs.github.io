const CACHE = "stem-assiut-clubs-v108";
const SHELL = ["./", "index.html", "style.css", "app.js", "config.js", "backend.js", "supabase.js", "manifest.webmanifest",
  "icons/chemistry_logo.png", "icons/physics_logo.png", "icons/math_logo.png", "icons/mechanics_logo.png", "icons/deutsch_logo.png", "icons/capstone_logo.png", "icons/english_logo.png", "icons/biology_logo.png", "icons/geology_logo.png", "icons/arabic_logo.png", "icons/app_logo.png", "icons/favicon-64.png", "icons/app-icon-192.png", "icons/club_logo.svg"];

self.addEventListener("install", (e) => {
  // a unique address for each file, so an old copy kept by GitHub or the browser is never stored
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map(async (u) => { const r = await fetch(u + "?u=" + Date.now(), { cache: "no-store" }); if (!r.ok) throw new Error(u); await c.put(u, r); }))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Instant start, and no extra downloads: the app's own files come straight from this cache.
// They used to be downloaded again in the background on every open (about 1.3 MB with the logos),
// which slowed the phone and the data it was waiting for. Each release has its own cache name, and the app's
// self-update (version.json) fetches the new files, so nothing goes stale. version.json and sw.js always go to the network.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (/\/(version\.json|sw\.js)$/.test(url.pathname)) {
    e.respondWith(fetch(req, { cache: "no-store" }).catch(() => caches.match(req)));
    return;
  }
  if (url.search) return; // ?u=... fetches from the self-update go straight to the network
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(req).catch(() => null); // not cached yet (e.g. a new picture): fetch once and keep it
    if (res && res.ok) c.put(req, res.clone());
    return res || Response.error();
  }));
});

// tapping a notification (e.g. a new member) opens the app
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => (list[0] ? list[0].focus() : self.clients.openWindow("./"))));
});
