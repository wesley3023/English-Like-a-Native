// 讓這個工具沒有網路也能打開。
// 有網路時一定先拿最新版；拿不到，或等太久，才用上次存在這台裝置的那一份。
const CACHE = "english-like-a-native";
const PAGE = "./";
const EXTRAS = ["manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
const PATIENCE = 2500;

const full = (path) => new URL(path, self.registration.scope).href;

self.addEventListener("install", (event) => {
  const store = async () => {
    const cache = await caches.open(CACHE);
    await cache.add(new Request(full(PAGE), { cache: "reload" }));
    await Promise.allSettled(EXTRAS.map((path) => cache.add(new Request(full(path), { cache: "reload" }))));
    await self.skipWaiting();
  };
  event.waitUntil(store());
});

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

/** 只管這個工具自己的檔案；同一個網址底下的其他網站完全不碰。 */
function keyFor(request) {
  const url = new URL(request.url);
  url.search = "";
  url.hash = "";
  if (url.href === full(PAGE) || url.href === full("index.html")) return full(PAGE);
  return EXTRAS.map(full).find((href) => href === url.href);
}

async function newest(event, key) {
  const cache = await caches.open(CACHE);
  let storing;
  const online = fetch(key, { cache: "no-cache" }).then((response) => {
    if (response.ok && !response.redirected) storing = cache.put(key, response.clone());
    return response;
  });
  event.waitUntil(online.then(() => storing).catch(() => undefined));
  const saved = await cache.match(key);
  if (!saved) return online;
  const late = new Promise((resolve) => setTimeout(() => resolve(saved), PATIENCE));
  return Promise.race([online.then((response) => (response.ok ? response : saved)).catch(() => saved), late]);
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const key = keyFor(event.request);
  if (key) event.respondWith(newest(event, key));
});
