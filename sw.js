// Bump VERSION whenever any file changes, so phones pick up the new copy.
const VERSION = "v1";
const CACHE = `morning-routine-${VERSION}`;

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

const CLIPS = [
  "clips/01-lymphatic-hops.mp4",
  "clips/02-toe-touches.mp4",
  "clips/03-body-waves.mp4",
  "clips/04-golf-swings.mp4",
  "clips/05-bilateral-swings.mp4",
  "clips/06-ballerina-squats.mp4"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll([...SHELL, ...CLIPS]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  const range = req.headers.get("range");
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (!cached) return fetch(req);
      // Safari asks for video in byte ranges and will not play a plain 200
      // response from the service worker, so answer range requests with 206.
      if (range) return rangeResponse(cached, range);
      return cached;
    })
  );
});

async function rangeResponse(response, rangeHeader) {
  const buf = await response.arrayBuffer();
  const size = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
  let start = m && m[1] ? parseInt(m[1], 10) : 0;
  let end = m && m[2] ? parseInt(m[2], 10) : size - 1;
  if (m && !m[1] && m[2]) { start = Math.max(0, size - parseInt(m[2], 10)); end = size - 1; }
  end = Math.min(end, size - 1);
  if (start > end || start >= size) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": response.headers.get("Content-Type") || "video/mp4",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes"
    }
  });
}
