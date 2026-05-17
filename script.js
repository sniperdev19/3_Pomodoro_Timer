/* ─── State ──────────────────────────────────────────────────────────── */
const MODES = { work: "work", short: "short", long: "long" };

let cfg = {
  work: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
  cycles: 4,
  sound: true,
  autoStart: false,
};

let state = {
  mode: MODES.work,
  remaining: cfg.work,
  running: false,
  session: 1, // current work session index (1-based)
  interval: null,
};

/* ─── DOM refs ───────────────────────────────────────────────────────── */
const timerText = document.getElementById("timerText");
const modeLabel = document.getElementById("modeLabel");
const ringFill = document.getElementById("ringFill");
const sessionCount = document.getElementById("sessionCount");
const sessionTotal = document.getElementById("sessionTotal");
const sessionDots = document.getElementById("sessionDots");
const btnStart = document.getElementById("btnStart");
const btnReset = document.getElementById("btnReset");
const btnSkip = document.getElementById("btnSkip");
const tabs = document.querySelectorAll(".tab");

/* ─── Config inputs ──────────────────────────────────────────────────── */
const inWork = document.getElementById("setWork");
const inShort = document.getElementById("setShort");
const inLong = document.getElementById("setLong");
const inCycles = document.getElementById("setCycles");
const inSound = document.getElementById("setSoundOn");
const inAuto = document.getElementById("setAutoStart");

/* ─── Ring geometry ──────────────────────────────────────────────────── */
const CIRCUMFERENCE = 2 * Math.PI * 96; // ≈ 603.2

/* ─── Accent colour per mode ─────────────────────────────────────────── */
const ACCENT = {
  [MODES.work]: "#e74c3c",
  [MODES.short]: "#27ae60",
  [MODES.long]: "#2980b9",
};

const MODE_LABELS = {
  [MODES.work]: "Travail",
  [MODES.short]: "Pause courte",
  [MODES.long]: "Pause longue",
};

/* ─── Helpers ────────────────────────────────────────────────────────── */
function fmt(seconds) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function totalForMode(mode) {
  return mode === MODES.work
    ? cfg.work
    : mode === MODES.short
      ? cfg.short
      : cfg.long;
}

function setAccent(mode) {
  document.documentElement.style.setProperty("--accent", ACCENT[mode]);
}

function renderRing() {
  const total = totalForMode(state.mode);
  const ratio = total > 0 ? state.remaining / total : 0;
  ringFill.style.strokeDasharray = CIRCUMFERENCE;
  ringFill.style.strokeDashoffset = CIRCUMFERENCE * (1 - ratio);
}

function renderDots() {
  sessionDots.innerHTML = "";
  for (let i = 1; i <= cfg.cycles; i++) {
    const d = document.createElement("span");
    d.className = "dot" + (i < state.session ? " done" : "");
    sessionDots.appendChild(d);
  }
  sessionCount.textContent = state.session;
  sessionTotal.textContent = cfg.cycles;
}

function renderTabs() {
  tabs.forEach((t) =>
    t.classList.toggle("active", t.dataset.mode === state.mode),
  );
}

function render() {
  timerText.textContent = fmt(state.remaining);
  modeLabel.textContent = MODE_LABELS[state.mode];
  document.title = `${fmt(state.remaining)} – ${MODE_LABELS[state.mode]}`;
  setAccent(state.mode);
  renderRing();
  renderDots();
  renderTabs();
  btnStart.textContent = state.running ? "⏸ Pause" : "▶ Démarrer";
  btnStart.classList.toggle("running", state.running);
}

/* ─── Sound (Web Audio API beep) ─────────────────────────────────────── */
function playBeep() {
  if (!cfg.sound) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    osc.type = "sine";
    gain.gain.setValueAtTime(0.5, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    osc.start();
    osc.stop(ctx.currentTime + 0.8);
  } catch (_) {
    /* silently skip if not supported */
  }
}

/* ─── Timer logic ────────────────────────────────────────────────────── */
function stopInterval() {
  clearInterval(state.interval);
  state.interval = null;
}

function switchMode(mode) {
  stopInterval();
  state.mode = mode;
  state.remaining = totalForMode(mode);
  state.running = false;
  render();
}

/** Called when the current period ends naturally */
function onPeriodEnd() {
  stopInterval();
  state.running = false;
  playBeep();

  if (state.mode === MODES.work) {
    // Finished a work session → decide break type
    if (state.session >= cfg.cycles) {
      state.session = 1;
      switchMode(MODES.long);
    } else {
      state.session += 1;
      switchMode(MODES.short);
    }
  } else {
    // Finished a break → back to work
    switchMode(MODES.work);
  }

  render();
  if (cfg.autoStart) startTimer();
}

function startTimer() {
  if (state.running) return;
  state.running = true;
  render();
  state.interval = setInterval(() => {
    state.remaining -= 1;
    render();
    if (state.remaining <= 0) onPeriodEnd();
  }, 1000);
}

function pauseTimer() {
  stopInterval();
  state.running = false;
  render();
}

function resetTimer() {
  stopInterval();
  state.running = false;
  state.remaining = totalForMode(state.mode);
  render();
}

function skipTimer() {
  stopInterval();
  state.running = false;
  onPeriodEnd();
}

/* ─── Event listeners ────────────────────────────────────────────────── */
btnStart.addEventListener("click", () =>
  state.running ? pauseTimer() : startTimer(),
);
btnReset.addEventListener("click", resetTimer);
btnSkip.addEventListener("click", skipTimer);

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    if (state.mode === tab.dataset.mode) return;
    switchMode(tab.dataset.mode);
  });
});

document.getElementById("btnApply").addEventListener("click", () => {
  cfg.work = Math.max(1, +inWork.value || 25) * 60;
  cfg.short = Math.max(1, +inShort.value || 5) * 60;
  cfg.long = Math.max(1, +inLong.value || 15) * 60;
  cfg.cycles = Math.max(1, +inCycles.value || 4);
  cfg.sound = inSound.checked;
  cfg.autoStart = inAuto.checked;

  // Reset to new values
  state.session = 1;
  stopInterval();
  state.running = false;
  state.mode = MODES.work;
  state.remaining = cfg.work;
  render();

  // Close the details panel
  document.querySelector(".settings").removeAttribute("open");
});

/* ─── Keyboard shortcuts ─────────────────────────────────────────────── */
document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT") return;
  if (e.code === "Space") {
    e.preventDefault();
    state.running ? pauseTimer() : startTimer();
  }
  if (e.code === "KeyR") resetTimer();
  if (e.code === "KeyS") skipTimer();
});

/* ─── Init ───────────────────────────────────────────────────────────── */
render();
