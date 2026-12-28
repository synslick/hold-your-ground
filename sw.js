// Keeps a copy of the site so it opens without a connection.
// The page always comes from the network when it can, so an update shows up on the next visit.
const PAGES = "hyg-pages-1", FONTS = "hyg-fonts-1";
const HOME = new URL("./", self.registration.scope).href;
const FILES = ["manifest.webmanifest", "icon-192.png", "icon-512.png"].map((f) => new URL(f, HOME).href);

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(PAGES);
    await c.add(new Request(HOME, { cache: "reload" }));
    await Promise.allSettled(FILES.map((f) => c.add(f)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("hyg-") && k !== PAGES && k !== FONTS) await caches.delete(k);
    await self.clients.claim();
  })());
});

const openCache = (name) => caches.open(name).catch(() => null);
// saving a copy happens on the side: if it fails, say because storage is full, the visitor still gets what the network sent
const keep = (e, c, key, r) => { if (c) e.waitUntil(c.put(key, r.clone()).catch(() => {})); };

async function page(e) {
  const url = new URL(e.request.url), home = url.origin + url.pathname === HOME || url.pathname === new URL("index.html", HOME).pathname;
  if (!home) return fetch(e.request);
  let c = null, late = false;
  const cache = openCache(PAGES).then((x) => (c = x));
  const net = fetch(e.request).then(async (r) => {
    await cache;
    if (r.ok && !r.redirected) { if (late && c) await c.put(HOME, r.clone()).catch(() => {}); else keep(e, c, HOME, r); }
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  const copy = () => cache.then((x) => x && x.match(HOME)).catch(() => null);
  const slow = new Promise((r) => setTimeout(r, 4000)).then(() => { late = true; return copy(); }); // on a slow connection, show the copy and update it for next time
  return (await Promise.race([net.catch(() => null), slow])) || (await copy()) || net;
}

// shows the copy straight away and fetches a fresh one for next time
async function quick(e, name) {
  const c = await openCache(name), have = c && (await c.match(e.request).catch(() => null));
  const net = fetch(e.request).then(async (r) => { if (c && (r.ok || r.type === "opaque")) await c.put(e.request, r.clone()).catch(() => {}); return r; });
  if (!have) return net;
  e.waitUntil(net.catch(() => {}));
  return have;
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (e.request.mode === "navigate" && e.request.url.startsWith(HOME)) return e.respondWith(page(e));
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") return e.respondWith(quick(e, FONTS));
  if (FILES.includes(url.href)) e.respondWith(quick(e, PAGES));
  // everything else, including the voice and Claude services, goes straight to the network
});
