const CACHE_NAME = "sd-logistics-v3";
const APP_SHELL = ["/manifest.webmanifest", "/web-icon.png"];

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

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) {
    return;
  }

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

  // Cache static assets, but avoid caching HTML responses to reduce stale app shell issues.
  const cacheableDestinations = ["script", "style", "image", "font"];
  const shouldCacheResponse =
    cacheableDestinations.includes(event.request.destination) ||
    event.request.url.endsWith(".webmanifest") ||
    event.request.url.endsWith(".ico") ||
    event.request.url.endsWith(".svg");

  if (!shouldCacheResponse) {
    event.respondWith(fetch(event.request));
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) {
        return cached;
      }
      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response;
          }
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          return response;
        })
        .catch(() => Response.error());
    })
  );
});
