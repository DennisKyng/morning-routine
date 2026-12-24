// Saves the app and its clips on the device so it works offline.
//
// Editing SCHEDULE in app.js is picked up without touching this file, because
// app.js is imported here and browsers check imported files for changes.
// Bump VERSION after changing anything else, including replacing a clip with a
// new file of the same name.
const VERSION = "v1";

importScripts("app.js"); // for SCHEDULE

const PREFIX = "morning-moves-";
const CACHE = PREFIX + VERSION;

const SHELL = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "logo.svg",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png"
];
const CLIPS = [...new Set(Object.values(SCHEDULE).flat().map((exercise) => exercise.src))];

// "reload" skips the browser's HTTP cache, which may hold an older copy.
const fresh = (url) => new Request(url, { cache: "reload" });

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(fresh));
    // A clip that has not been added yet (404) must not block the install. A
    // dropped connection does fail it, and the browser retries next launch.
    await Promise.all(CLIPS.map(async (src) => {
      const response = await fetch(fresh(src));
      if (response.ok) await cache.put(src, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    // Other sites on the same github.io address share this storage, so only
    // remove this app's own old caches.
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith(PREFIX) && name !== CACHE)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    let cached = await cache.match(request, { ignoreSearch: true });
    if (!cached) {
      // Not saved yet, or cleared by the device: get the whole file and keep it.
      const response = await fetch(fresh(request.url));
      if (response.status !== 200) return response;
      await cache.put(request.url, response.clone());
      cached = response;
    }
    // Safari requests video in byte ranges and rejects a plain 200 reply.
    const range = request.headers.get("range");
    return range ? partial(cached, range) : cached;
  })());
});

async function partial(response, range) {
  const blob = await response.blob();
  const size = blob.size;
  const [, first, last] = /bytes=(\d*)-(\d*)/.exec(range) || [null, "", ""];
  let start = first ? Number(first) : 0;
  let end = last ? Math.min(Number(last), size - 1) : size - 1;
  if (!first && last) { // "bytes=-500" means the last 500 bytes
    start = Math.max(0, size - Number(last));
    end = size - 1;
  }
  if (start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": response.headers.get("Content-Type") || "video/mp4",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes"
    }
  });
}
