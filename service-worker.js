const CACHE_NAME = "mi-juego-cache-v1";

const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/canvas.css",
  "/manifest.json",
  "/js/main.js",
  "https://cdn.jsdelivr.net/npm/phaser@3/dist/phaser.js"
];

self.addEventListener("install", (event) => {

  console.log("Service Worker instalado");

  event.waitUntil(

    caches.open(CACHE_NAME).then((cache) => {

      console.log("Guardando archivos en cache");

      return cache.addAll(FILES_TO_CACHE);

    })

  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {

  console.log("Service Worker activado");

  event.waitUntil(

    caches.keys().then((keys) => {

      return Promise.all(

        keys.map((key) => {

          if (key !== CACHE_NAME) {

            return caches.delete(key);

          }

        })

      );

    })

  );

  self.clients.claim();
});

self.addEventListener("fetch", (event) => {

  event.respondWith(

    caches.match(event.request).then((response) => {

      if (response) {

        return response;

      }

      return fetch(event.request)

        .then((networkResponse) => {

          return caches.open(CACHE_NAME).then((cache) => {

            cache.put(event.request, networkResponse.clone());

            return networkResponse;

          });

        })

        .catch(() => {

          console.log("Offline y archivo no encontrado:", event.request.url);

        });

    })

  );

});