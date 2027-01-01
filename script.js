(() => {
  "use strict";

  // =========================================================================
  // 1. Verified Repository Catalog (Static-first; optionally synced w/ GitHub)
  // =========================================================================
  const PROJECTS = [
    {
      name: "C-for-Halocode",
      category: "firmware",
      lang: "C",
      langKey: "c",
      year: "2026",
      stars: 0,
      url: "https://github.com/Thedappolice/C-for-Halocode",
      desc:
        "High-performance modular low-level library for HaloCode ESP32 hardware — exposing calibrated MPU6887 IMU rates (with DLPF control) and LEDC PWM / ESC motor drivers for drones and real-time robotics.",
      tags: ["ESP32", "MPU6887 IMU", "LEDC PWM / ESC", "Register-Level"],
    },
    {
      name: "Drone",
      category: "firmware",
      lang: "C++",
      langKey: "cpp",
      year: "2026",
      stars: 0,
      url: "https://github.com/Thedappolice/Drone",
      desc:
        "Modular quadcopter flight controller firmware separated into pre-flight calibration (ESC, gyro, joysticks, motors), sensor acquisition, PID stabilization, and motor mixing layers.",
      tags: ["Flight Control", "PID Loop", "ESC Calibration", "MPU"],
    },
    {
      name: "gravity-time",
      category: "firmware",
      lang: "C++",
      langKey: "cpp",
      year: "2026",
      stars: 0,
      url: "https://github.com/Thedappolice/gravity-time",
      desc:
        "PlatformIO firmware for ATmega328P (Arduino Nano) reading live 3-axis accelerometer and gyroscope telemetry from an MPU6050 through a sliding multi-sample averaging buffer.",
      tags: ["PlatformIO", "ATmega328P", "MPU6050", "Signal Filtering"],
    },
    {
      name: "LEDMatrix",
      category: "drivers",
      lang: "C++",
      langKey: "cpp",
      year: "2026",
      stars: 1,
      url: "https://github.com/Thedappolice/LEDMatrix",
      desc:
        "First from-scratch Arduino library for driving an 8x8 LED dot matrix purely by pinout arrays — built directly off the 1588BS datasheet with examples and embedded game hooks.",
      tags: ["Arduino Library", "8x8 Matrix", "Raw Pinout", "Hardware"],
    },
    {
      name: "Games",
      category: "apps",
      lang: "C++",
      langKey: "cpp",
      year: "2025",
      stars: 0,
      url: "https://github.com/Thedappolice/Games",
      desc:
        "Embedded arcade games written in C++ for microcontroller LED matrices, featuring a reusable GameManager alongside Joystick Snake and RIPTetris.",
      tags: ["GameManager", "Joystick Snake", "RIPTetris", "Arduino"],
    },
    {
      name: "MAX72XX",
      category: "drivers",
      lang: "C++",
      langKey: "cpp",
      year: "2025",
      stars: 0,
      url: "https://github.com/Thedappolice/MAX72XX",
      desc:
        "Lightweight AVR library simplifying MAX72xx LED driver chips via pinout array configuration and a clean LEDMatrixChip class interface.",
      tags: ["AVR", "MAX72xx", "Display Driver", "Library"],
    },
    {
      name: "Dis7Seg",
      category: "drivers",
      lang: "C++",
      langKey: "cpp",
      year: "2024",
      stars: 1,
      url: "https://github.com/Thedappolice/Dis7Seg",
      desc:
        "Pinout-array C++ driver library for controlling 7-segment displays on AVR boards with minimal wiring boilerplate.",
      tags: ["AVR", "7-Segment", "Pin Array", "Library"],
    },
    {
      name: "Calculator",
      category: "apps",
      lang: "Kotlin",
      langKey: "kotlin",
      year: "2024",
      stars: 0,
      url: "https://github.com/Thedappolice/Calculator",
      desc: "Strongly typed Kotlin calculator implementation exploring JVM / Kotlin fundamentals.",
      tags: ["Kotlin", "CLI / Logic"],
    },
  ];

  const gridEl = document.getElementById("projects-grid");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  let activeFilter = "all";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderProjects(filter) {
    if (!gridEl) return;
    const list =
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter);

    gridEl.innerHTML = list
      .map((p) => {
        const starHtml =
          p.stars > 0
            ? `<span class="star-badge" aria-label="${p.stars} stars">&#9733; ${p.stars}</span>`
            : "";
        const chipsHtml = p.tags
          .map((t) => `<span class="chip">${escapeHtml(t)}</span>`)
          .join("");

        return `
          <a class="project-card" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">
            <div class="project-card-top">
              <span class="lang-pill">
                <span class="lang-dot lang-dot--${escapeHtml(p.langKey)}" aria-hidden="true"></span>
                ${escapeHtml(p.lang)}
              </span>
              <span class="project-meta-right">
                ${starHtml}
                <span>${escapeHtml(p.year)}</span>
              </span>
            </div>
            <h3>
              <span>${escapeHtml(p.name)}</span>
              <span class="ext-arrow" aria-hidden="true">&#8599;</span>
            </h3>
            <p class="project-desc">${escapeHtml(p.desc)}</p>
            <div class="tag-row">${chipsHtml}</div>
          </a>
        `;
      })
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => {
        const selected = b === btn;
        b.classList.toggle("is-active", selected);
        b.setAttribute("aria-selected", selected ? "true" : "false");
      });
      renderProjects(activeFilter);
    });
  });

  renderProjects(activeFilter);

  // Best-effort live star sync (never breaks if GitHub API is rate-limited)
  fetch("https://api.github.com/users/Thedappolice/repos?per_page=30")
    .then((res) => (res.ok ? res.json() : null))
    .then((repos) => {
      if (!Array.isArray(repos)) return;
      let updated = false;
      const byName = new Map(repos.map((r) => [r.name, r]));
      PROJECTS.forEach((p) => {
        const live = byName.get(p.name);
        if (live && typeof live.stargazers_count === "number") {
          if (live.stargazers_count !== p.stars) {
            p.stars = live.stargazers_count;
            updated = true;
          }
        }
      });
      if (updated) renderProjects(activeFilter);
    })
    .catch(() => {
      // Silently keep baked-in metadata
    });

  // =========================================================================
  // 2. Interactive ESP32-S3 Music Keychain Simulator
  // =========================================================================
  const bezelEl = document.getElementById("keychain-bezel");
  const screenEl = document.getElementById("amoled-screen");
  const hudTrackEl = document.getElementById("hud-track-name");
  const hudSubEl = document.getElementById("hud-sub-text");
  const qrHintEl = document.getElementById("qr-hint-mini");
  const captionEl = document.getElementById("keychain-caption");
  const tapBtn = document.getElementById("btn-tap-screen");
  const shakeBtn = document.getElementById("btn-shake-sim");
  const nextBtn = document.getElementById("btn-next-track");
  const qrMatrixEl = document.getElementById("qr-sim-matrix");

  // Crisp 11x11 stylized finder-pattern QR matrix for the mini simulator
  if (qrMatrixEl) {
    const pattern = [
      "11101010111",
      "10100100101",
      "11101110111",
      "00001010000",
      "10110101101",
      "01101011010",
      "10101101011",
      "00001010001",
      "11101101101",
      "10100100110",
      "11101011011",
    ];
    qrMatrixEl.innerHTML = pattern
      .join("")
      .split("")
      .map((bit) => `<i class="${bit === "1" ? "on" : ""}"></i>`)
      .join("");
  }

  const DEMO_TRACKS = [
    "Midnight Telemetry — Keychain Demo",
    "Solder Smoke Symphony — 40MHz QSPI",
    "Zero-G Pendulum — QMI8658 Mix",
    "Deep Sleep Lullaby — AXP2101",
  ];
  let trackIdx = 0;
  let simState = "spinning"; // spinning | hud | paused | qr
  let prevStateBeforeQr = "spinning";
  let qrCountdownTimer = null;
  let qrSecondsLeft = 15;

  function clearQrTimer() {
    if (qrCountdownTimer) {
      clearInterval(qrCountdownTimer);
      qrCountdownTimer = null;
    }
  }

  function setSimState(next) {
    simState = next;
    if (screenEl) screenEl.dataset.state = next;
    if (hudSubEl) {
      hudSubEl.textContent =
        next === "paused" ? "PAUSED · 2x TAP RESUME" : "PLAYING · 94%";
    }
    if (captionEl) {
      if (next === "qr") {
        captionEl.textContent =
          "QMI8658 shake detected! Showing portfolio QR card (auto-closes in 15s).";
      } else if (next === "hud") {
        captionEl.textContent =
          "State 2 Expanded HUD — tap again to pause, or press Next to skip.";
      } else if (next === "paused") {
        captionEl.textContent =
          "State 3 Paused — IMU settles album art upright to gravity.";
      } else {
        captionEl.textContent =
          "State 1 Spinning Cover — tap to expand HUD or click Shake for QR.";
      }
    }
  }

  function handleTap() {
    if (simState === "qr") {
      clearQrTimer();
      setSimState(prevStateBeforeQr);
      return;
    }
    if (simState === "spinning") {
      setSimState("hud");
    } else if (simState === "hud") {
      setSimState("paused");
    } else {
      setSimState("spinning");
    }
  }

  function triggerShake() {
    if (bezelEl) {
      bezelEl.classList.remove("is-shaking");
      void bezelEl.offsetWidth;
      bezelEl.classList.add("is-shaking");
    }
    if (simState !== "qr") {
      prevStateBeforeQr = simState;
    }
    clearQrTimer();
    qrSecondsLeft = 15;
    if (qrHintEl) qrHintEl.textContent = `Tap to close · ${qrSecondsLeft}s`;
    setSimState("qr");

    qrCountdownTimer = setInterval(() => {
      qrSecondsLeft -= 1;
      if (qrSecondsLeft <= 0) {
        clearQrTimer();
        setSimState(prevStateBeforeQr);
      } else if (qrHintEl) {
        qrHintEl.textContent = `Tap to close · ${qrSecondsLeft}s`;
      }
    }, 1000);
  }

  function nextTrack() {
    trackIdx = (trackIdx + 1) % DEMO_TRACKS.length;
    if (hudTrackEl) hudTrackEl.textContent = DEMO_TRACKS[trackIdx];
    if (simState === "qr") {
      clearQrTimer();
    }
    setSimState("hud");
  }

  if (bezelEl) {
    bezelEl.addEventListener("click", handleTap);
    bezelEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleTap();
      }
    });
  }
  if (tapBtn) tapBtn.addEventListener("click", handleTap);
  if (shakeBtn) shakeBtn.addEventListener("click", triggerShake);
  if (nextBtn) nextBtn.addEventListener("click", nextTrack);
})();
