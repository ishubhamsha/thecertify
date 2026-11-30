const CACHE = "certify-shell-v1";
const SHELL = ["/", "/coach", "/paths", "/manifest.webmanifest"];
self.addEventListener("install", (event) => event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL))));
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  const isPublicShell = url.origin === self.location.origin &&
    (url.pathname === "/" || url.pathname === "/coach" || url.pathname === "/paths" || url.pathname.startsWith("/assets/") || url.pathname === "/manifest.webmanifest");
  if (!isPublicShell) return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match("/"))));
});
