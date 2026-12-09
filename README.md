# Morning Routine

A single-screen web app you can install on your phone. Open it and a welcome screen counts down from 5, then six exercises play in a row as looping video, with a draining timer bar and a counter. After the last one, a finish screen appears. It needs no account and no network after the first load, and it stores nothing.

## Files

| File | What it is |
|---|---|
| `index.html` | The page: the welcome countdown, the video, Back button, counter, timer bar, and finish screen |
| `styles.css` | All styling |
| `app.js` | The routine config (top of file) and all behavior |
| `sw.js` | Service worker: caches everything so it works offline |
| `manifest.webmanifest` | Install settings (name, icon, portrait, full screen) |
| `logo.svg`, `icons/` | The sun logo and app icons (180, 192, 512, 1024 px) |
| `clips/` | The six exercise videos (muted, ping-pong looped, H.264) |

## Change how long each exercise lasts

Open `app.js`. The routine is the first thing in the file:

```js
const ROUTINE = [
  { name: "Lymphatic hops",              src: "clips/01-lymphatic-hops.mp4",    seconds: 30 },
  ...
];
```

Change any `seconds` value and save. Each exercise can have its own length.

The welcome countdown length is `WELCOME_SECONDS` (default 5), just below the routine array.

**After any change, open `sw.js` and bump `VERSION`** (for example `"v1"` to `"v2"`). Otherwise phones keep the cached old copy. An installed copy picks up the update the next time it's opened with signal. It may take two launches before you see the change.

## Replace a clip

1. Export the new clip as H.264 MP4, 720 x 1280, no audio, with faststart:
   `ffmpeg -i in.mp4 -an -c:v libx264 -crf 24 -pix_fmt yuv420p -movflags +faststart out.mp4`
2. Save it over the old file in `clips/` with the same name, or use a new name and update `src` in `app.js`.
3. If you add, remove, or rename a clip, also update the `CLIPS` list in `sw.js`.
4. Bump `VERSION` in `sw.js`.

## Run it locally

Any static file server works, for example from this folder:

```
npx http-server -p 8080
```

Then open http://localhost:8080. To test quickly, set every `seconds` to 3, then set them back.

## Deploy (free)

It's a plain static folder, with no build step and no backend.

**Netlify Drop (simplest):** go to https://app.netlify.com/drop and drag this whole `morning-routine` folder onto the page. You get an `https://<name>.netlify.app` URL.

**GitHub Pages:** push this folder to a repository, then go to Settings > Pages > Deploy from branch > `main` / root. The URL will be `https://<user>.github.io/<repo>/`.

HTTPS is required for the service worker and Wake Lock. Both hosts provide it.

## Install on iPhone

1. Open the URL in **Safari** (it has to be Safari).
2. Tap **Share**, then **Add to Home Screen**.
3. Open it from the home screen. It runs full screen. Open it once with signal so it can cache the clips for offline use.

Keeping the screen awake (Wake Lock) needs iOS 16.4 or later. On older versions the app still works, but the phone may dim.

## Notes

- The clips are cut from someone else's video and still show their captions and diagrams. They're placeholders for personal use. Before sharing the app publicly, replace them with your own footage or get the creator's permission.
- Clip cut points (from the source video): hops 3.3–6.8 s, toe touches 7.0–12.0 s, body waves 12.2–18.0 s, golf swings 18.2–23.2 s, bilateral swings 23.4–27.7 s, ballerina squats 27.9–33.0 s. Each clip loops ping-pong (forward then reverse), so the loop point is seamless.
