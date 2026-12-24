// ---------------------------------------------------------------------------
// SCHEDULE. This is the only place content lives. Edit it to change a day.
//
//   name     for your reference only, never shown on screen
//   src      a file in clips/: .mp4 or .gif
//   seconds  how long the exercise lasts
//
// A day can have any number of exercises. An empty array, [], is a rest day.
// The service worker reads this list too, so clips named here work offline.
// ---------------------------------------------------------------------------
const SCHEDULE = {
  // Day 1: Shoulders, spine, hamstrings, hips, wrists
  mon: [
    { name: "Passive Hang", src: "clips/mon-01-passive-hang.mp4", seconds: 60 }, // 1x60 sec, no bar: Squat Overhead Reachouts
    { name: "Shoulder Dislocates", src: "clips/mon-02-shoulder-dislocates.mp4", seconds: 60 }, // 1x10-12
    { name: "Jefferson Curl", src: "clips/mon-03-jefferson-curl.mp4", seconds: 60 }, // 1x5, 5 sec lowering
    { name: "Thoracic Rotations", src: "clips/mon-04-thoracic-rotations.mp4", seconds: 60 }, // 1x10, 5 per side
    { name: "Single Leg Goodmorning", src: "clips/mon-05-single-leg-goodmorning.mp4", seconds: 100 }, // 1x10 per leg, 10 sec pause on last rep
    { name: "Hamstring Walkouts", src: "clips/mon-06-hamstring-walkouts.mp4", seconds: 80 }, // 1x10, slow
    { name: "Active Pigeon", src: "clips/mon-07-active-pigeon.mp4", seconds: 100 }, // 1x10 per leg, 10 sec pause on last rep
    { name: "Horse Stance Squats", src: "clips/mon-08-horse-stance-squats.mp4", seconds: 60 }, // 1x10
    { name: "Wrist Rocks", src: "clips/mon-09-wrist-rocks.mp4", seconds: 90 }, // 2x10 each direction
    { name: "Palm Peel Aways", src: "clips/mon-10-palm-peel-aways.mp4", seconds: 60 } // 2x10
  ],
  // Day 2: Shoulders, ankles, knees
  tue: [
    { name: "Shoulder Protocol", src: "clips/tue-01-shoulder-protocol.mp4", seconds: 180 }, // 2x20 per move, light or no weight, no pauses
    { name: "Shoulder Extensions", src: "clips/tue-02-shoulder-extensions.mp4", seconds: 80 }, // 1x8-10, super slow
    { name: "Toe Squats", src: "clips/tue-03-toe-squats.mp4", seconds: 60 }, // 1x20
    { name: "Ankle Rolls in Squat", src: "clips/tue-04-ankle-rolls-in-squat.mp4", seconds: 60 }, // 1x10
    { name: "Single Leg Balance", src: "clips/tue-05-single-leg-balance.mp4", seconds: 120 }, // 1x60 sec per leg, switch at halfway
    { name: "Single Leg Squat to Box", src: "clips/tue-06-single-leg-squat-to-box.mp4", seconds: 80 }, // 1x10
    { name: "Knee Drives", src: "clips/tue-07-knee-drives.mp4", seconds: 60 }, // 1x10 per side
    { name: "Side Step Ups", src: "clips/tue-08-side-step-ups.mp4", seconds: 80 } // 1x10 per leg
  ],
  // Day 3: Flow 1 (placeholders)
  wed: [
    { name: "Exercise A", src: "clips/wed-a.mp4", seconds: 30 },
    { name: "Exercise B", src: "clips/wed-b.mp4", seconds: 30 }
  ],
  // Day 4: Shoulders, spine, hamstrings, hips, wrists
  thu: [
    { name: "Shoulder Protocol", src: "clips/thu-01-shoulder-protocol.mp4", seconds: 90 }, // 1x20 per move, light or no weight, no pauses
    { name: "Shoulder Extensions", src: "clips/thu-02-shoulder-extensions.mp4", seconds: 80 }, // 1x8-10, super slow
    { name: "Thoracic Extensions", src: "clips/thu-03-thoracic-extensions.mp4", seconds: 80 }, // 1x10, 5 per side, 2 sec pause top and bottom
    { name: "Box Stretch", src: "clips/thu-04-box-stretch.mp4", seconds: 60 }, // 1x10
    { name: "Single Leg RDL", src: "clips/thu-05-single-leg-rdl.mp4", seconds: 80 }, // 1x10 per leg
    { name: "Hamstring Curls", src: "clips/thu-06-hamstring-curls.mp4", seconds: 60 }, // 1x10, slow
    { name: "Cossack Squat", src: "clips/thu-07-cossack-squat.mp4", seconds: 80 }, // 1x10 per leg
    { name: "Back Hip Pulse", src: "clips/thu-08-back-hip-pulse.mp4", seconds: 80 }, // 1x10 per leg, 10 sec pause on last rep
    { name: "Forearm Extensions", src: "clips/thu-09-forearm-extensions.mp4", seconds: 60 }, // 2x10
    { name: "Wrist Active Stretch", src: "clips/thu-10-wrist-active-stretch.mp4", seconds: 90 } // 2x10 per side
  ],
  // Day 5: Shoulders, ankles, knees
  fri: [
    { name: "Shoulder Protocol", src: "clips/fri-01-shoulder-protocol.mp4", seconds: 180 }, // 2x20 per move, light or no weight, no pauses
    { name: "Shoulder Extensions", src: "clips/fri-02-shoulder-extensions.mp4", seconds: 80 }, // 1x8-10, super slow
    { name: "Knee to Wall Raises", src: "clips/fri-03-knee-to-wall-raises.mp4", seconds: 60 }, // 1x10 per leg
    { name: "Ankle Rolls in Lunge", src: "clips/fri-04-ankle-rolls-in-lunge.mp4", seconds: 80 }, // 1x10 per leg
    { name: "Single Leg Balance", src: "clips/fri-05-single-leg-balance.mp4", seconds: 120 }, // 1x60 sec per leg, switch at halfway
    { name: "Poliquin Step Up", src: "clips/fri-06-poliquin-step-up.mp4", seconds: 90 }, // 1x15 per leg
    { name: "Dragon Squat", src: "clips/fri-07-dragon-squat.mp4", seconds: 80 }, // 1x10 per leg
    { name: "Knee Drives", src: "clips/fri-08-knee-drives.mp4", seconds: 60 } // 1x10 per side
  ],
  // Day 6: Shoulders, spine, hamstrings, hips, wrists
  sat: [
    { name: "Passive Hang", src: "clips/sat-01-passive-hang.mp4", seconds: 90 }, // 1x90 sec, no bar: Squat Overhead Reachouts
    { name: "Standing Pullover", src: "clips/sat-02-standing-pullover.mp4", seconds: 60 }, // 1x8-10, 2 sec pause at the bottom
    { name: "Jefferson Curl", src: "clips/sat-03-jefferson-curl.mp4", seconds: 60 }, // 1x5, 5 sec lowering
    { name: "Tabletop Crossovers", src: "clips/sat-04-tabletop-crossovers.mp4", seconds: 60 }, // 1x5 per side
    { name: "Single Leg Goodmorning", src: "clips/sat-05-single-leg-goodmorning.mp4", seconds: 80 }, // 1x10 per leg
    { name: "Seated Good Morning", src: "clips/sat-06-seated-good-morning.mp4", seconds: 60 }, // 1x10
    { name: "90/90 Transitions", src: "clips/sat-07-90-90-transitions.mp4", seconds: 80 }, // 1x10 per side
    { name: "Horse Stance Squats", src: "clips/sat-08-horse-stance-squats.mp4", seconds: 60 }, // 1x10
    { name: "Palm Peel Aways", src: "clips/sat-09-palm-peel-aways.mp4", seconds: 60 }, // 2x10
    { name: "Forearm Extensions", src: "clips/sat-10-forearm-extensions.mp4", seconds: 60 } // 2x10
  ],
  // Rest day
  sun: []
};

// Everything below is behavior. sw.js also loads this file, to read SCHEDULE,
// and there is no document there, so the app itself only starts in a page.
if (typeof document !== "undefined") startApp();

function startApp() {
  const DAYS = [
    ["mon", "Monday"], ["tue", "Tuesday"], ["wed", "Wednesday"], ["thu", "Thursday"],
    ["fri", "Friday"], ["sat", "Saturday"], ["sun", "Sunday"]
  ];
  const FADE_MS = 300; // matches the .layer transition in styles.css

  const $ = (id) => document.getElementById(id);
  const screens = { picker: $("picker"), routine: $("routine"), finish: $("finish") };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let exercises = [];
  let index = 0;
  let totalMs = 0;
  let endAt = 0;         // performance.now() time when the current exercise ends
  let remainingMs = 0;   // saved while the page is hidden
  let inRoutine = false;
  let rafId = 0;
  let wakeLock = null;

  function show(name) {
    for (const key in screens) screens[key].hidden = key !== name;
  }

  // ---- Day picker ----------------------------------------------------------

  function renderPicker() {
    const today = DAYS[(new Date().getDay() + 6) % 7][0]; // getDay(): 0 is Sunday
    $("days").replaceChildren(...DAYS.map(([key, label]) => {
      const count = SCHEDULE[key].length;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "day";
      button.dataset.day = key;
      button.disabled = count === 0;
      button.textContent =
        `${label} · ${count === 0 ? "Rest day" : count === 1 ? "1 exercise" : `${count} exercises`}`;
      if (key === today) button.setAttribute("aria-current", "date");
      button.addEventListener("click", () => openDay(key));
      return button;
    }));
  }

  function goToPicker() {
    stopRoutine();
    renderPicker();
    show("picker");
  }

  // ---- Media ---------------------------------------------------------------
  // Two stacked layers take turns: one plays while the other loads the next
  // clip, so each change is immediate. The same two <video> elements are reused
  // because iOS only trusts elements that were first played during a tap.

  const layers = [...document.querySelectorAll(".layer")].map((el) => ({
    el, video: el.querySelector("video"), img: el.querySelector("img"),
    src: null, gif: null, url: null
  }));
  let front = layers[0];
  let back = layers[1];
  let fadeTimer = 0;

  const isGif = (src) => /\.gif(?:[?#]|$)/i.test(src);

  function unload(layer) {
    layer.src = layer.gif = null;
    layer.video.pause();
    if (layer.video.hasAttribute("src")) {
      layer.video.removeAttribute("src");
      layer.video.load();
    }
    layer.img.removeAttribute("src");
    if (layer.url) URL.revokeObjectURL(layer.url);
    layer.url = null;
  }

  function load(layer, src) {
    unload(layer);
    layer.src = src;
    const gif = isGif(src);
    layer.img.hidden = !gif;
    layer.video.hidden = gif;
    if (gif) {
      layer.gif = fetch(src).then((r) => (r.ok ? r.blob() : null)).catch(() => null);
    } else {
      layer.video.src = src;
      layer.video.load();
    }
  }

  function play(layer) {
    if (layer.gif) {
      // A GIF only restarts reliably from frame 1 when it gets a new URL.
      const gif = layer.gif;
      gif.then((blob) => {
        if (!blob || layer.gif !== gif || layer.url) return;
        layer.url = URL.createObjectURL(blob);
        layer.img.src = layer.url;
      });
    } else {
      // A missing or blocked clip leaves a black screen; the timer carries on.
      layer.video.play().catch(() => {});
    }
  }

  function showMedia(i) {
    clearTimeout(fadeTimer);
    [front, back] = [back, front];
    if (front.src !== exercises[i].src) load(front, exercises[i].src);
    if (front.video.currentTime > 0) front.video.currentTime = 0;
    front.el.classList.add("on");
    back.el.classList.remove("on");
    play(front);

    const next = exercises[i + 1];
    const loadNext = () => (next ? load(back, next.src) : unload(back));
    if (i === 0 || reduceMotion.matches) loadNext();
    else fadeTimer = setTimeout(loadNext, FADE_MS);
  }

  // ---- Routine and timer ---------------------------------------------------

  function openDay(key) {
    exercises = SCHEDULE[key];
    if (!exercises.length) return;
    inRoutine = true;
    show("routine");
    showExercise(0, performance.now());
    // Still inside the tap: play and pause the waiting video once, so iOS lets
    // it start by itself later.
    if (back.src && !back.gif) {
      back.video.play().catch(() => {});
      back.video.pause();
    }
    rafId = requestAnimationFrame(tick);
    requestWakeLock();
  }

  function showExercise(i, now) {
    index = i;
    totalMs = exercises[i].seconds * 1000;
    endAt = now + totalMs;
    $("counter").textContent = `${i + 1} / ${exercises.length}`;
    drawBar(totalMs);
    showMedia(i);
  }

  function drawBar(remaining) {
    const fraction = Math.min(1, Math.max(0, remaining / totalMs));
    $("fill").style.transform = `scaleX(${fraction})`;
  }

  function tick() {
    const now = performance.now();
    if (now >= endAt) {
      if (index === exercises.length - 1) return finish();
      showExercise(index + 1, now);
    } else {
      drawBar(endAt - now);
    }
    rafId = requestAnimationFrame(tick);
  }

  function stopRoutine() {
    inRoutine = false;
    cancelAnimationFrame(rafId);
    clearTimeout(fadeTimer);
    for (const layer of layers) {
      unload(layer);
      layer.el.classList.remove("on");
    }
    releaseWakeLock();
  }

  function finish() {
    stopRoutine();
    show("finish");
  }

  $("back").addEventListener("click", goToPicker);
  screens.finish.addEventListener("click", goToPicker);

  // ---- Pause while hidden --------------------------------------------------

  document.addEventListener("visibilitychange", () => {
    const hidden = document.visibilityState === "hidden";
    if (!inRoutine) {
      // The app can stay open for days, so "today" may have changed.
      if (!hidden) renderPicker();
    } else if (hidden) {
      cancelAnimationFrame(rafId);
      remainingMs = Math.max(0, endAt - performance.now());
      front.video.pause();
    } else {
      cancelAnimationFrame(rafId);
      endAt = performance.now() + remainingMs;
      play(front);
      rafId = requestAnimationFrame(tick);
      requestWakeLock(); // the system drops the lock whenever the page is hidden
    }
  });

  // ---- Screen Wake Lock ----------------------------------------------------

  async function requestWakeLock() {
    try {
      const lock = await navigator.wakeLock.request("screen");
      if (!inRoutine || (wakeLock && !wakeLock.released)) lock.release();
      else wakeLock = lock;
    } catch {
      // Unavailable or refused: carry on without it.
    }
  }

  function releaseWakeLock() {
    if (wakeLock) wakeLock.release().catch(() => {});
    wakeLock = null;
  }

  // ---- Launch --------------------------------------------------------------

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => {});
  }
  renderPicker();
}
