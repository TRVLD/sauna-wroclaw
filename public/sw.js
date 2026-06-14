// Service worker dla działania offline (statyczny eksport Next.js).
// Strategia:
//  - nawigacje (HTML): network-first z fallbackiem do cache, a na końcu do "/".
//  - pozostałe zasoby same-origin (JS/CSS/obrazy/fonty): stale-while-revalidate.
const WERSJA = "sauny-wroclaw-v1"
const CACHE_APP_SHELL = `${WERSJA}-shell`
const CACHE_RUNTIME = `${WERSJA}-runtime`

// Minimalny zestaw plików niezbędnych do uruchomienia aplikacji offline.
const APP_SHELL = [
  "/",
  "/manifest.webmanifest",
  "/icon.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/apple-icon.png",
]

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_APP_SHELL)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((klucze) =>
        Promise.all(
          klucze
            .filter((klucz) => !klucz.startsWith(WERSJA))
            .map((klucz) => caches.delete(klucz)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener("fetch", (event) => {
  const { request } = event

  // Obsługujemy tylko żądania GET tego samego pochodzenia.
  if (request.method !== "GET") return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // Nawigacje (otwieranie stron) — network-first.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((odpowiedz) => {
          const kopia = odpowiedz.clone()
          caches.open(CACHE_RUNTIME).then((cache) => cache.put(request, kopia))
          return odpowiedz
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_RUNTIME)
          const trafienie = await cache.match(request)
          return trafienie || (await caches.match("/"))
        }),
    )
    return
  }

  // Pozostałe zasoby — stale-while-revalidate.
  event.respondWith(
    caches.match(request).then((trafienie) => {
      const zSieci = fetch(request)
        .then((odpowiedz) => {
          if (odpowiedz && odpowiedz.status === 200) {
            const kopia = odpowiedz.clone()
            caches.open(CACHE_RUNTIME).then((cache) => cache.put(request, kopia))
          }
          return odpowiedz
        })
        .catch(() => trafienie)
      return trafienie || zSieci
    }),
  )
})
