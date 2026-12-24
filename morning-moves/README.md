# Morning Moves

A simple daily mobility routine. Tap a day and that morning's exercises play one after another as repeating loops, each with its own timer. No login, no tracking, nothing stored about you.

It is plain HTML, CSS and JavaScript with no build step. It is separate from the Morning Routine app in the parent folder.

## Add your clips

1. Put your `.mp4` or `.gif` files in `clips/`.
2. Point `src` at them in `app.js`.

Until a clip exists, its exercise shows a black screen while the timer runs. Use only footage you made or have permission to use.

Clips fill the whole screen and are cropped to fit, so portrait works best. To prepare a video (720 x 1280, no audio):

```bash
ffmpeg -i in.mov -an -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280" -c:v libx264 -crf 24 -pix_fmt yuv420p -movflags +faststart clips/mon-a.mp4
```

Export GIFs set to loop forever. MP4 is much smaller and smoother.

## Edit the schedule

`SCHEDULE`, at the top of `app.js`, is the only place content lives:

```js
const SCHEDULE = {
  mon: [
    { name: "Exercise A", src: "clips/mon-a.mp4", seconds: 30 },
    { name: "Exercise B", src: "clips/mon-b.mp4", seconds: 30 }
  ],
  tue: [],   // a rest day
  ...
};
```

- `name` is for your reference. It is never shown.
- `seconds` is how long that exercise lasts.
- Add or remove lines freely, and keep all seven day keys.
- The same clip can be used on several days.

## Get changes onto your phone

Schedule edits are picked up automatically. After any other change, including replacing a clip with a new file of the same name, bump `VERSION` at the top of `sw.js` (`"v1"` to `"v2"`). If a phone ever keeps an old copy, bump it too.

Open the app once with a connection to download the update. It appears the next time you launch the app.

## Run it locally

From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. For a quick test, set `seconds` to 3, then restore it.

## Deploy

Any static HTTPS host works. With GitHub Pages serving this repository from `main`, the address is `https://denniskyng.github.io/morning-routine/morning-moves/`.

## Install on iPhone

1. Open the address in Safari.
2. Tap Share, then Add to Home Screen.
3. Open it once from the home screen while online, so the clips are saved for offline use.

Keeping the screen awake needs iOS 16.4 or later. iPhones may ignore the app's portrait setting, so turn on the phone's rotation lock if the screen turns.
