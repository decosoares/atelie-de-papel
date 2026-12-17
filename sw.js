"use strict";

const CACHE_PREFIX = "atelie-de-papel-";
const CACHE_NAME = CACHE_PREFIX + "7";
const landing = new URL("./", self.location);
const index = new URL("./index.html?v=7", self.location);
const appFiles = new Set([
  index.href,
  "./styles.css?v=7",
  "./js/catalogo.js?v=5",
  "./js/fantasias.js?v=4",
  "./js/roupas-e-acessorios.js?v=1",
  "./js/bebe.js?v=1",
  "./js/provador.js?v=6",
  "./js/instalacao.js?v=3",
  "./manifest.webmanifest",
  "./icons/app-192.png",
  "./icons/app-512.png",
  "./icons/app-maskable-512.png",
  "./icons/apple-touch-icon.png",
].map(file => new URL(file, self.location).href));

self.addEventListener("install", event => {
  const requests = [...appFiles].map(url => new Request(url, { cache: "reload" }));
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(requests)));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const outdated = keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME);
    await Promise.all(outdated.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function loadApp(request) {
  try {
    const response = await fetch(request);
    if (response.ok) return response;
  } catch {
    // Use os arquivos da versão instalada quando o servidor estiver inacessível.
  }
  const cache = await caches.open(CACHE_NAME);
  return (await cache.match(index.href)) ?? Response.error();
}

async function loadAsset(request) {
  const cache = await caches.open(CACHE_NAME);
  return (await cache.match(request)) ?? fetch(request);
}

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== landing.origin) return;
  if (request.mode === "navigate" && [landing.pathname, index.pathname].includes(url.pathname)) {
    event.respondWith(loadApp(request));
  } else if (appFiles.has(url.href)) {
    event.respondWith(loadAsset(request));
  }
});
