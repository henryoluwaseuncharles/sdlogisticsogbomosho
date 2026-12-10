const CACHE_NAME = "sd-logistics-v4";
const APP_SHELL = ["/manifest.webmanifest", "/web-icon.png", "/favicon.png", "/apple-touch-icon.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(APP_SHELL.map((url) => cache.add(url))).then(() => undefined)
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    void self.skipWaiting();
  }
});

const putInCache = (request, response) => {
  if (!response || response.status !== 200 || response.type !== "basic") {
    return response;
  }
  const responseClone = response.clone();
  void caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
  return response;
};

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) {
    return;
  }

  // Navigation: always try the network so the newest app shell is used.
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(async () => {
        const cachedIndex = await caches.match("/index.html");
        if (cachedIndex) return cachedIndex;
        const cachedRoot = await caches.match("/");
        return cachedRoot || Response.error();
      })
    );
    return;
  }

  // Scripts and styles use network-first so deployed updates reach installed apps quickly.
  const isCode = event.request.destination === "script" || event.request.destination === "style";
  if (isCode) {
    event.respondWith(
      fetch(event.request)
        .then((response) => putInCache(event.request, response))
        .catch(() => caches.match(event.request).then((cached) => cached || Response.error()))
    );
    return;
  }

  const cacheableDestinations = ["image", "font"];
  const shouldCacheResponse =
    cacheableDestinations.includes(event.request.destination) ||
    requestUrl.pathname.endsWith(".webmanifest") ||
    requestUrl.pathname.endsWith(".ico") ||
    requestUrl.pathname.endsWith(".svg") ||
    requestUrl.pathname.endsWith(".png");

  if (!shouldCacheResponse) {
    event.respondWith(fetch(event.request));
    return;
  }

  // Images, fonts, and icons: serve fast, then refresh the cache in the background.
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((response) => putInCache(event.request, response))
        .catch(() => cached || Response.error());
      return cached || network;
    })
  );
});
