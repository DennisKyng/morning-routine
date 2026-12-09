// ---------------------------------------------------------------------------
// ROUTINE CONFIG. Edit this array to change the routine.
// `seconds` is how long each exercise lasts. `name` is for reference only and
// is never shown on screen. If you add or remove clips, also update the
// CLIPS list in sw.js so they work offline.
// ---------------------------------------------------------------------------
const ROUTINE = [
  { name: "Lymphatic hops",              src: "clips/01-lymphatic-hops.mp4",    seconds: 30 },
  { name: "Alternate toe touches",       src: "clips/02-toe-touches.mp4",       seconds: 30 },
  { name: "Body waves with small squat", src: "clips/03-body-waves.mp4",        seconds: 30 },
  { name: "Golf swings",                 src: "clips/04-golf-swings.mp4",       seconds: 30 },
  { name: "Bilateral swings",            src: "clips/05-bilateral-swings.mp4",  seconds: 30 },
  { name: "Ballerina squats",            src: "clips/06-ballerina-squats.mp4",  seconds: 30 }
];

const WELCOME_SECONDS = 5; // countdown on the welcome screen before exercise 1

const FADE_MS = 150; // half of a 300 ms fade: out, swap clip, back in

const video = document.getElementById("video");
const backBtn = document.getElementById("back");
const counter = document.getElementById("counter");
const fill = document.getElementById("fill");
const routineScreen = document.getElementById("routine");
const finishScreen = document.getElementById("finish");
const welcomeScreen = document.getElementById("welcome");
const countdown = document.getElementById("countdown");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let index = 0;
let totalMs = 0;
let endAt = 0;          // performance.now() timestamp when the current exercise ends
let remainingMs = 0;    // saved while paused
let running = false;
let finished = false;
let inWelcome = true;
let waitingForTap = false;
let rafId = 0;
let swapTimer = 0;
let wakeLock = null;

// ---- Timer -----------------------------------------------------------------

function tick(now) {
  if (!running) return;
  const remaining = endAt - now;
  if (remaining <= 0) {
    if (inWelcome) startRoutine(now);
    else advance(now);
    return;
  }
  if (inWelcome) {
    setCountdown(Math.ceil(remaining / 1000));
    rafId = requestAnimationFrame(tick);
    return;
  }
  fill.style.transform = `scaleX(${remaining / totalMs})`;
  rafId = requestAnimationFrame(tick);
}

function startTimer() {
  running = true;
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(tick);
}

function stopTimer() {
  running = false;
  cancelAnimationFrame(rafId);
}

// ---- Welcome countdown --------------------------------------------------------

function setCountdown(n) {
  if (countdown.textContent === String(n)) return;
  countdown.textContent = n;
  countdown.classList.remove("pop");
  void countdown.offsetWidth; // restart the animation
  countdown.classList.add("pop");
}

function showWelcome() {
  inWelcome = true;
  totalMs = WELCOME_SECONDS * 1000;
  endAt = performance.now() + totalMs;
  remainingMs = totalMs;
  setCountdown(WELCOME_SECONDS);
  video.src = ROUTINE[0].src; // preload the first clip during the countdown
}

function startRoutine(now) {
  inWelcome = false;
  welcomeScreen.hidden = true;
  routineScreen.hidden = false;
  showExercise(0, now);
  startTimer();
}

// ---- Exercises ---------------------------------------------------------------

function showExercise(i, now = performance.now()) {
  index = i;
  totalMs = ROUTINE[i].seconds * 1000;
  endAt = now + totalMs;
  remainingMs = totalMs;
  counter.textContent = `${i + 1} / ${ROUTINE.length}`;
  backBtn.classList.toggle("is-hidden", i === 0);
  backBtn.disabled = i === 0;
  fill.style.transform = "scaleX(1)";
  loadClip(ROUTINE[i].src);
}

function loadClip(src) {
  clearTimeout(swapTimer);
  const swap = () => {
    if (video.getAttribute("src") === src) video.currentTime = 0; // preloaded clip
    else video.src = src;   // a new src always starts from the first frame
    video.classList.remove("fading");
    playVideo();
  };
  if (reduceMotion.matches || !video.getAttribute("src") || video.paused) {
    swap();
  } else {
    video.classList.add("fading");
    swapTimer = setTimeout(swap, FADE_MS);
  }
}

function playVideo() {
  const p = video.play();
  if (p && p.catch) {
    p.catch(() => {
      // Autoplay was blocked: hold on the first frame and wait for a tap.
      if (!running || waitingForTap) return;
      remainingMs = Math.max(0, endAt - performance.now());
      stopTimer();
      waitingForTap = true;
    });
  }
}

function advance(now) {
  if (index < ROUTINE.length - 1) {
    showExercise(index + 1, now);
    startTimer();
  } else {
    finish();
  }
}

function goBack() {
  if (index === 0 || finished || inWelcome) return;
  showExercise(index - 1);
  if (!waitingForTap && document.visibilityState === "visible") startTimer();
}

function finish() {
  finished = true;
  stopTimer();
  clearTimeout(swapTimer);
  video.pause();
  video.removeAttribute("src");
  video.load();
  routineScreen.hidden = true;
  finishScreen.hidden = false;
  releaseWakeLock();
}

// ---- Pause when hidden ---------------------------------------------------------

function pause() {
  if (!running) return;
  remainingMs = Math.max(0, endAt - performance.now());
  stopTimer();
  video.pause();
}

function resume() {
  if (finished || running || waitingForTap) return;
  endAt = performance.now() + remainingMs;
  if (!inWelcome) playVideo();
  startTimer();
  requestWakeLock();
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") pause();
  else resume();
});

// First tap starts playback if autoplay was blocked.
document.addEventListener("pointerdown", () => {
  if (!waitingForTap || finished) return;
  waitingForTap = false;
  resume();
});

backBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  goBack();
});

// ---- Screen Wake Lock ------------------------------------------------------------

async function requestWakeLock() {
  if (finished || !("wakeLock" in navigator)) return;
  try {
    wakeLock = await navigator.wakeLock.request("screen");
  } catch (_) {
    // Not available or not allowed: fail silently.
  }
}

function releaseWakeLock() {
  if (wakeLock) {
    wakeLock.release().catch(() => {});
    wakeLock = null;
  }
}

// ---- Offline ---------------------------------------------------------------------

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// ---- Launch ----------------------------------------------------------------------

showWelcome();
startTimer();
requestWakeLock();
