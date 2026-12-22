// Beta only: keeps the live app's offline cache away from these files. Everything here always comes from the network.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method === "GET" && u.origin === location.origin) e.respondWith(fetch(e.request.url, { cache: "no-cache" }));
});
