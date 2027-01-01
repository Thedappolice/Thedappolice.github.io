(() => {
  "use strict";

  // Enable progressive scroll-reveal animations only when JS runs
  document.documentElement.classList.add("js-motion");

  // =========================================================================
  // 1. Engineering Case Studies (100% Verified From Actual Source Code & Specs)
  // =========================================================================
  const CASE_STUDIES = {
    "music-keychain": {
      kicker: "CASE STUDY // ESP32-S3R8 WEARABLE FIRMWARE",
      title: "ESP32-S3 AMOLED Music Keychain",
      repoUrl: "https://github.com/Thedappolice",
      repoLabel: "View GitHub Profile",
      objective:
        "Build a pocketable, battery-powered BLE music controller around the Waveshare ESP32-S3-Touch-AMOLED-1.75 that displays live album art from a phone while sleeping aggressively when idle and revealing a scannable portfolio QR card on a wrist shake.",
      metrics: [
        { k: "FLASH / RAM FOOTPRINT", v: "877 KB (27%) / 33.8 KB (10%)" },
        { k: "PSRAM GRAPHICS BUDGET", v: "868 KB art + 512 KB RX + 135 KB QR" },
        { k: "QR ENCODING & RADIUS", v: "ISO V3-Q 25% ECC · 183.8 < 233 px" },
        { k: "SHAKE SENSOR CONFIG", v: "QMI8658 ±8g @ 62.5 Hz · 3 peaks" },
      ],
      decisions: [
        "<strong>CO5300 Even-Coordinate Hardware Constraint:</strong> Implemented a custom LVGL <code>rounder_cb</code> aligning partial flush bounds to even <code>x1/y1</code> and odd <code>x2/y2</code> across both LVGL v8 and v9 so QSPI transfers never tear.",
        "<strong>PSRAM Double-Buffering + Self-Contained JPEG Decoder:</strong> Kept internal SRAM free for NimBLE/FreeRTOS by placing dual <code>466×466</code> RGB565 canvases, the 512 KB BLE staging buffer, and the <code>260×260</code> QR image in 8 MB OPI PSRAM.",
        "<strong>Byte-Swap-Invariant QR Renderer:</strong> Packed a 29×29 Version 3-Q matrix into 116 bytes of flash and rendered pure <code>0x0000</code>/<code>0xFFFF</code> pixels at 7 px/module with a 4.0-module quiet zone—identical under both <code>LV_COLOR_16_SWAP = 0</code> and <code>1</code> without modifying <code>lv_conf.h</code>.",
        "<strong>Pocket-Safe Orientation-Independent Shake Filter:</strong> Used an <code>α = 0.80</code> exponential high-pass gravity filter and required 3 peaks above <code>13.5 m/s²</code> spaced ≥80 ms inside 750 ms with directional reversals (<code>dot &lt; 0.25</code>) to reject walking, drops, and steady swings.",
        "<strong>Power-Gated Deep Sleep:</strong> Snapshotted factory AXP2101 LDO rails at cold boot and gated off non-core peripheral rails during ESP32-S3 deep sleep while keeping <code>DCDC1</code> alive for periodic silent BLE checks.",
      ],
      verification: [
        "Compiled clean with zero errors via <code>arduino-cli</code> for <code>ESP32S3</code> (16 MB QIO, OPI PSRAM, 240 MHz).",
        "Unit-tested <code>ShakeDetector</code> in C++17 (<code>-Wall -Wextra -Werror</code>) against tilted rest, 1.8 Hz walking gait, 36 m/s² single bump, unidirectional pull, and alternating wrist shakes + 1.5 s cooldown.",
        "Decoded the raw C++-rendered <code>260×260</code> RGB565 QR buffer across all 4 rotations (0°/90°/180°/270°) using OpenCV <code>QRCodeDetector</code> to confirm exact URL match.",
      ],
      references: [
        "Waveshare ESP32-S3-Touch-AMOLED-1.75 schematic & GPIO map (CO5300, CST9217, AXP2101, TCA9554, QMI8658)",
        "ISO/IEC 18004 QR Code Version 3-Q (25% Reed-Solomon error correction & 4-module quiet zone)",
        "LVGL v8/v9 display driver & partial-flush architecture documentation",
      ],
    },
    "pcbway-matrix": {
      kicker: "CASE STUDY // CUSTOM HARDWARE & GERBER BRING-UP",
      title: "Arduino Nano 8×8 LED Matrix Arcade PCB",
      repoUrl: "https://github.com/Thedappolice/LEDMatrix",
      repoLabel: "View LEDMatrix Repo",
      objective:
        "Move an 8×8 LED matrix game prototype off a fragile jumper-filled breadboard onto a compact, dedicated 2-layer PCB fabricated via PCBWay—pairing an Arduino Nano, a 1588BS dot matrix, and 4 tactile arcade buttons.",
      metrics: [
        { k: "FABRICATION", v: "2-Layer Blue Solder Mask (PCBWay)" },
        { k: "CONTROLLER", v: "Arduino Nano (ATmega328P · 2 KB RAM)" },
        { k: "DISPLAY PART", v: "1588BS 8×8 Common-Row/Col Matrix" },
        { k: "SOFTWARE STACK", v: "LEDMatrix<8,8> + GameManager" },
      ],
      decisions: [
        "<strong>Direct Datasheet Pinout Mapping:</strong> Mapped every positive/negative pin of the 1588BS 8×8 matrix from the component datasheet rather than relying on pre-built breakout modules, adding series current-limiting protection.",
        "<strong>Compile-Time C++ Templates for 2 KB SRAM:</strong> Authored <code>template &lt;size_t ColSize, size_t RowSize&gt; class LEDMatrix</code> so array dimensions resolve at compile time with zero dynamic heap fragmentation on AVR.",
        "<strong>End-to-End Fabrication & Assembly:</strong> Completed schematic-to-layout routing, exported production <code>.gerber</code> files, verified pad/header footprints on delivery, and performed through-hole soldering and bring-up testing.",
        "<strong>Modular Game Architecture:</strong> Layered a reusable <code>GameManager</code> over the hardware driver to host <code>Joystick_snake</code> and <code>RIPTetris</code> on the same board.",
      ],
      verification: [
        "Ordered and assembled the physical blue PCBWay board (Feb 2024) and ran full LED pinout sweep tests (<code>LEDMatrix::Test()</code>) across all 64 diodes.",
        "Verified real-time multiplexed scanning and multi-button input across Snake and Tetris loops without ghosting.",
      ],
      references: [
        "1588BS 8×8 Dot Matrix LED datasheet (zpag.net pinout & forward-current limits)",
        "GreatScott! (@great.scott.lab) PCB layout & trace routing guidelines",
        "PCBWay Gerber export & 2-layer design-rule specifications",
      ],
    },
    "C-for-Halocode": {
      kicker: "CASE STUDY // BARE-METAL ESP32 MODULAR C",
      title: "C-for-Halocode",
      repoUrl: "https://github.com/Thedappolice/C-for-Halocode",
      repoLabel: "Open C-for-Halocode",
      objective:
        "Replace high-overhead block/script abstractions on the Makeblock HaloCode (ESP32) with a clean, modular C/C++ hardware library providing direct register-level IMU access and high-speed PWM/ESC motor control.",
      metrics: [
        { k: "TARGET SOC", v: "HaloCode ESP32" },
        { k: "IMU DRIVER", v: "MPU6887 Register Map (mpu6887_reg.h)" },
        { k: "SUBSYSTEM MODULES", v: "7 (gyro, i2c, led, mic, touch, btn, board)" },
        { k: "MOTOR OUTPUT", v: "ESP32 Hardware LEDC PWM / ESC" },
      ],
      decisions: [
        "<strong>Subsystem Separation:</strong> Split hardware support into isolated C modules under <code>modules/</code> (<code>board</code>, <code>button</code>, <code>gyro</code>, <code>i2c</code>, <code>led_matrix</code>, <code>microphone</code>, <code>touch</code>) so each driver can be compiled and tested independently.",
        "<strong>Register-Level IMU Control:</strong> Defined explicit <code>MPU6887</code> register addresses in <code>modules/gyro/mpu6887_reg.h</code> to configure calibrated angular rates and digital low-pass filter (DLPF) bandwidth directly.",
        "<strong>Schematic-Verified Pin Mapping:</strong> Bundled <code>schematic/halocode_v1.0.pdf</code> directly in the repository to cross-verify I2C lines, touch pins, and LED/audio connections against physical hardware.",
      ],
      verification: [
        "Cross-checked hardware register mappings and pin definitions against both the HaloCode v1.0 schematic PDF and the reference <code>xeecos/halocode-arduino-library</code>.",
        "Packaged cleanly as an installable Arduino library with <code>library.properties</code> and <code>keywords.txt</code>.",
      ],
      references: [
        "Makeblock HaloCode v1.0 hardware schematic (bundled in repo)",
        "xeecos/halocode-arduino-library register & pin mapping reference",
        "TDK InvenSense MPU6887 register map & DLPF configuration specs",
      ],
    },
    Drone: {
      kicker: "CASE STUDY // QUADCOPTER FLIGHT CONTROLLER",
      title: "Modular Drone Flight Controller",
      repoUrl: "https://github.com/Thedappolice/Drone",
      repoLabel: "Open Drone Repo",
      objective:
        "Design a structured, readable flight-controller firmware separating pre-flight calibration, sensor acquisition, 3-axis PID stabilization, joystick filtering, and 4-motor output mixing.",
      metrics: [
        { k: "IMU CONFIGURATION", v: "MPU6050 ±16G · ±500°/s · 21 Hz DLPF" },
        { k: "ROLL / PITCH PID", v: "Kp=1.2 · Ki=0.02 · Kd=0.5" },
        { k: "YAW PID & CLAMPS", v: "Kp=2.0 · MaxOut=80 · MaxInt=50" },
        { k: "CALIBRATION", v: "20-Sample Z Baseline · ±0.8 m/s²" },
      ],
      decisions: [
        "<strong>Hardware Vibration Filtering:</strong> Configured the <code>MPU6050</code> to <code>±16G</code> accelerometer range, <code>±500 deg/s</code> gyro range, and <code>MPU6050_BAND_21_HZ</code> hardware DLPF to attenuate prop vibration before the PID loop.",
        "<strong>Anti-Windup 3-Axis PID:</strong> Built independent <code>PIDController</code> structs for roll, pitch, and yaw with explicit <code>PID_MAX_INTEGRAL (50.0)</code> and <code>PID_MAX_OUTPUT (80.0)</code> clamping plus a <code>1 ms</code> minimum <code>dt</code> guard against derivative spikes.",
        "<strong>Automated Pre-Flight Gravity & BLDC Calibration:</strong> Added a startup stage averaging 20 Z-axis accelerometer samples (50 ms spacing) to establish gravity baseline, then ramping motor PWM in steps of 5 to detect ascend/hover/descend thresholds (<code>±0.8 m/s²</code>).",
        "<strong>Dual-Joystick & IMU Averaging:</strong> Applied 10-sample circular buffers across all 4 joystick axes and IMU channels in <code>DroneControl.cpp</code> to smooth analog stick jitter.",
      ],
      verification: [
        "Structured staged startup guards (<code>preflight_done</code> / <code>calibration_done</code>) in <code>Drone-1.ino</code> so flight control loops cannot arm until ESC, joystick, gyro, and motor checks complete.",
      ],
      references: [
        "InvenSense MPU-6050 Register Map & 21 Hz DLPF phase-delay specs",
        "Discrete-time PID control with integral clamping & derivative dt protection",
      ],
    },
    "gravity-time": {
      kicker: "CASE STUDY // REAL-TIME IMU PHYSICS ON AVR",
      title: "Gravity-Time (8×8 Sand Physics)",
      repoUrl: "https://github.com/Thedappolice/gravity-time",
      repoLabel: "Open gravity-time Repo",
      objective:
        "Drive an interactive 8×8 LED matrix falling-sand particle simulation on an ATmega328P (Arduino Nano) where tilt direction from a live MPU6050 IMU governs real-time gravity acceleration.",
      metrics: [
        { k: "PLATFORM", v: "PlatformIO · ATmega328P (Nano)" },
        { k: "PARTICLE POOL", v: "64 Static Structs (8×8 Grid Cap)" },
        { k: "IMU FILTER", v: "10-Sample 3-Axis Moving Average" },
        { k: "PHYSICS TUNING", v: "GRAVITY_SCALE=0.1 · DAMPING=0.95" },
      ],
      decisions: [
        "<strong>Fixed-Capacity Static Particle Pool:</strong> Pre-allocated <code>Particle particles[64]</code> (<code>x, y, vx, vy, active</code>) matching the exact 8×8 matrix capacity so RAM usage stays deterministic on the 2 KB SRAM ATmega328P.",
        "<strong>10-Sample Sliding IMU Smoothing:</strong> Filtered raw <code>MPU6050</code> X/Y/Z accelerometer readings through circular 10-sample averaging buffers so noisy micro-vibrations don't cause jittery sand grains.",
        "<strong>Damped Velocity Integration:</strong> Scaled accelerometer vectors by <code>GRAVITY_SCALE = 0.1f</code> with <code>DAMPING = 0.95f</code> and stochastic spawning (<code>0.15</code> chance/frame) for natural grain settling.",
      ],
      verification: [
        "Built and managed cleanly with <code>platformio.ini</code> (<code>env:nanoatmega328new</code>) pinning <code>Adafruit MPU6050@^2.2.9</code> for reproducible firmware builds.",
      ],
      references: [
        "PlatformIO Atmel AVR build toolchain & Adafruit MPU6050 driver",
      ],
    },
    LEDMatrix: {
      kicker: "CASE STUDY // AVR C++ TEMPLATE DRIVER",
      title: "LEDMatrix (8×8 Pinout Library)",
      repoUrl: "https://github.com/Thedappolice/LEDMatrix",
      repoLabel: "Open LEDMatrix Repo",
      objective:
        "Write my first reusable Arduino C++ library from scratch to multiplex an 8×8 LED dot matrix directly from user-supplied positive and negative pinout arrays.",
      metrics: [
        { k: "GITHUB STARS", v: "★ 1" },
        { k: "ABSTRACTION", v: "template <ColSize, RowSize>" },
        { k: "OPERATIONS", v: "turnOn · OnRow/Col · Shift · Symbol" },
        { k: "HARDWARE PROOF", v: "Deployed on 2024 PCBWay Board" },
      ],
      decisions: [
        "<strong>Header + Template Implementation (<code>.h</code> / <code>.tpp</code>):</strong> Used C++ class templates so users can instantiate arbitrary matrix sizes while keeping row/column pin arrays statically sized.",
        "<strong>Safety-First Documentation:</strong> Documented datasheet-driven pin ordering and series current-limiting resistors in the README so beginners don't overdrive raw LED diodes.",
      ],
      verification: [
        "Validated on both breadboard setups and the fabricated 2024 PCBWay Arduino Nano arcade PCB running Snake and Tetris.",
      ],
      references: [
        "1588BS 8×8 LED Dot Matrix pinout specification",
      ],
    },
    MAX72XX: {
      kicker: "CASE STUDY // SERIAL SHIFT-REGISTER DISPLAY DRIVER",
      title: "MAX72XX Chip Driver Library",
      repoUrl: "https://github.com/Thedappolice/MAX72XX",
      repoLabel: "Open MAX72XX Repo",
      objective:
        "Offload 16-pin direct LED multiplexing onto 3-wire SPI-controlled MAX72xx driver ICs while supporting daisy-chained multi-matrix displays and rotation.",
      metrics: [
        { k: "INTERFACE", v: "3-Wire (CS, CLK, MOSI)" },
        { k: "DAISY-CHAINING", v: "Configurable Module Count (nth)" },
        { k: "ROTATION", v: "Built-In Orientation Parameter" },
        { k: "TARGET", v: "AVR (v1.5.0)" },
      ],
      decisions: [
        "<strong>3-Pin Control vs. 16-Pin Direct Drive:</strong> Reduced MCU pin overhead from 16 GPIOs down to 3 (<code>CS</code>, <code>CLK</code>, <code>MOSI</code>) via <code>LEDMatrixChip</code>, freeing pins for joysticks and sensors.",
        "<strong>Per-Matrix Byte Primitives:</strong> Exposed <code>customCol(uint8_t, col, nth, shift)</code> and <code>customRow</code> helpers so scrolling text and games can address individual chained matrices cleanly.",
      ],
      verification: [
        "Versioned to <code>v1.5.0</code> with Arduino library metadata (<code>library.properties</code>, <code>keywords.txt</code>) and working game/example sketches.",
      ],
      references: [
        "Maxim Integrated MAX7219 / MAX7221 Serially Interfaced 8-Digit LED Display Driver datasheet",
      ],
    },
    Dis7Seg: {
      kicker: "CASE STUDY // AVR DISPLAY LIBRARY",
      title: "Dis7Seg (7-Segment Library)",
      repoUrl: "https://github.com/Thedappolice/Dis7Seg",
      repoLabel: "Open Dis7Seg Repo",
      objective:
        "Eliminate repetitive <code>digitalWrite</code> boilerplate when wiring 7-segment LED displays on AVR microcontrollers by accepting a compact pinout array.",
      metrics: [
        { k: "GITHUB STARS", v: "★ 1" },
        { k: "ARCHITECTURE", v: "AVR · Arduino Library v1.5.0" },
        { k: "API STYLE", v: "Pinout-Array Constructor" },
        { k: "FOOTPRINT", v: "Zero External Dependencies" },
      ],
      decisions: [
        "<strong>Pin-Array Initialization:</strong> Let developers pass physical pin wiring as an array so the same library adapts cleanly to different breadboard or PCB layouts without editing source code.",
      ],
      verification: [
        "Published as a standalone Arduino library (<code>v1.5.0</code>) with example sketches and keyword highlighting.",
      ],
      references: [
        "Standard common-cathode / common-anode 7-segment LED pinout mapping",
      ],
    },
    Games: {
      kicker: "CASE STUDY // EMBEDDED ARCADE ENGINE",
      title: "Embedded Arcade Games Suite",
      repoUrl: "https://github.com/Thedappolice/Games",
      repoLabel: "Open Games Repo",
      objective:
        "Build playable microcontroller arcade games (Joystick Snake and RIPTetris) managed by a clean C++ state orchestrator running on an 8×8 LED matrix.",
      metrics: [
        { k: "TITLES", v: "Joystick Snake · RIPTetris" },
        { k: "ORCHESTRATOR", v: "Modular GameManager Class" },
        { k: "INPUTS", v: "Analog Joystick / 4-Button PCB" },
        { k: "LANGUAGE", v: "Embedded C++ (Arduino)" },
      ],
      decisions: [
        "<strong>Decoupled Game Loop Architecture:</strong> Separated game selection and lifecycle into <code>GameManager.h/.cpp</code> so individual games (<code>Joystick_snake</code>, <code>RIPTetris</code>) stay cleanly isolated from matrix pin wiring.",
      ],
      verification: [
        "Deployed and tested on physical 8×8 LED matrix hardware.",
      ],
      references: [
        "Custom LEDMatrix C++ library & Arduino AVR timer/input handling",
      ],
    },
  };

  // =========================================================================
  // 2. Repository Cards Data (Static-first; optionally synced with live stars)
  // =========================================================================
  const PROJECTS = [
    {
      name: "C-for-Halocode",
      caseId: "C-for-Halocode",
      category: "firmware",
      lang: "C",
      langKey: "c",
      year: "2026",
      stars: 0,
      url: "https://github.com/Thedappolice/C-for-Halocode",
      desc:
        "Modular bare-metal C/C++ library for HaloCode ESP32 — register-level MPU6887 IMU calibration (DLPF control), schematic-backed modules, and LEDC PWM / ESC motor drivers.",
      tags: ["ESP32", "MPU6887 Regs", "LEDC PWM / ESC", "7 Modules"],
    },
    {
      name: "Drone",
      caseId: "Drone",
      category: "firmware",
      lang: "C++",
      langKey: "cpp",
      year: "2026",
      stars: 0,
      url: "https://github.com/Thedappolice/Drone",
      desc:
        "Quadcopter flight controller with MPU6050 (±16G, 21 Hz DLPF), 3-axis anti-windup PID (Roll/Pitch/Yaw), 10-sample joystick smoothing, and automated BLDC takeoff calibration.",
      tags: ["3-Axis PID", "MPU6050", "BLDC Cal", "Flight Control"],
    },
    {
      name: "gravity-time",
      caseId: "gravity-time",
      category: "firmware",
      lang: "C++",
      langKey: "cpp",
      year: "2026",
      stars: 0,
      url: "https://github.com/Thedappolice/gravity-time",
      desc:
        "PlatformIO ATmega328P firmware driving a real-time 64-particle 8×8 LED matrix sand physics simulation from a 10-sample sliding MPU6050 accelerometer filter.",
      tags: ["PlatformIO", "64-Particle Sim", "MPU6050", "ATmega328P"],
    },
    {
      name: "LEDMatrix",
      caseId: "LEDMatrix",
      category: "drivers",
      lang: "C++",
      langKey: "cpp",
      year: "2026",
      stars: 1,
      url: "https://github.com/Thedappolice/LEDMatrix",
      desc:
        "Compile-time templated C++ driver (LEDMatrix<Col,Row>) for raw-pinout 8×8 LED dot matrices — mapped from the 1588BS datasheet and deployed on my custom PCBWay board.",
      tags: ["C++ Templates", "1588BS Matrix", "Custom PCB", "AVR"],
    },
    {
      name: "Games",
      caseId: "Games",
      category: "apps",
      lang: "C++",
      langKey: "cpp",
      year: "2025",
      stars: 0,
      url: "https://github.com/Thedappolice/Games",
      desc:
        "Microcontroller arcade suite built on a modular GameManager class, implementing Joystick Snake and RIPTetris for 8×8 LED matrix hardware.",
      tags: ["GameManager", "Joystick Snake", "RIPTetris", "Arduino"],
    },
    {
      name: "MAX72XX",
      caseId: "MAX72XX",
      category: "drivers",
      lang: "C++",
      langKey: "cpp",
      year: "2025",
      stars: 0,
      url: "https://github.com/Thedappolice/MAX72XX",
      desc:
        "3-wire SPI AVR library (LEDMatrixChip v1.5.0) for daisy-chained MAX72xx LED matrix drivers with orientation rotation and byte-level shift primitives.",
      tags: ["AVR", "MAX72xx SPI", "Daisy-Chain", "v1.5.0"],
    },
    {
      name: "Dis7Seg",
      caseId: "Dis7Seg",
      category: "drivers",
      lang: "C++",
      langKey: "cpp",
      year: "2024",
      stars: 1,
      url: "https://github.com/Thedappolice/Dis7Seg",
      desc:
        "Pinout-array C++ library (v1.5.0) eliminating boilerplate wiring code when driving 7-segment displays on AVR microcontrollers.",
      tags: ["AVR", "7-Segment", "Pin Array", "v1.5.0"],
    },
    {
      name: "Calculator",
      caseId: null,
      category: "apps",
      lang: "Kotlin",
      langKey: "kotlin",
      year: "2024",
      stars: 0,
      url: "https://github.com/Thedappolice/Calculator",
      desc:
        "Strongly typed Kotlin calculator implementation exploring JVM / Kotlin syntax and structured input handling.",
      tags: ["Kotlin", "JVM / Logic"],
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
        const notesBtnHtml = p.caseId
          ? `<button class="card-notes-btn" type="button" data-case="${escapeHtml(p.caseId)}">Engineering Notes &rarr;</button>`
          : "";

        return `
          <article class="project-card">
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
              <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.name)}</a>
            </h3>
            <p class="project-desc">${escapeHtml(p.desc)}</p>
            <div class="tag-row">${chipsHtml}</div>
            <div class="project-actions">
              ${notesBtnHtml}
              <a class="card-gh-link" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">
                GitHub &#8599;
              </a>
            </div>
          </article>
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

  // Best-effort live star sync (silently falls back if rate-limited)
  fetch("https://api.github.com/users/Thedappolice/repos?per_page=30")
    .then((res) => (res.ok ? res.json() : null))
    .then((repos) => {
      if (!Array.isArray(repos)) return;
      let updated = false;
      const byName = new Map(repos.map((r) => [r.name, r]));
      PROJECTS.forEach((p) => {
        const live = byName.get(p.name);
        if (live && typeof live.stargazers_count === "number" && live.stargazers_count !== p.stars) {
          p.stars = live.stargazers_count;
          updated = true;
        }
      });
      if (updated) renderProjects(activeFilter);
    })
    .catch(() => {});

  // =========================================================================
  // 3. Engineering Case-Study Slide-Over Drawer
  // =========================================================================
  const backdropEl = document.getElementById("case-drawer-backdrop");
  const kickerEl = document.getElementById("drawer-kicker");
  const titleEl = document.getElementById("drawer-title");
  const bodyEl = document.getElementById("drawer-body");
  const footerEl = document.getElementById("drawer-footer");
  const closeBtn = document.getElementById("drawer-close-btn");
  let lastTriggerEl = null;

  function openCaseDrawer(caseId, triggerEl) {
    const cs = CASE_STUDIES[caseId];
    if (!cs || !backdropEl) return;

    lastTriggerEl = triggerEl || document.activeElement;
    if (kickerEl) kickerEl.textContent = cs.kicker;
    if (titleEl) titleEl.textContent = cs.title;

    if (bodyEl) {
      const metricsHtml = cs.metrics
        .map(
          (m) => `
          <div class="case-metric">
            <span class="case-metric-k">${escapeHtml(m.k)}</span>
            <span class="case-metric-v">${escapeHtml(m.v)}</span>
          </div>`
        )
        .join("");
      const decisionsHtml = cs.decisions.map((d) => `<li>${d}</li>`).join("");
      const verifyHtml = cs.verification.map((v) => `<li>${v}</li>`).join("");
      const refsHtml = cs.references.map((r) => `<li>${escapeHtml(r)}</li>`).join("");

      bodyEl.innerHTML = `
        <div class="case-section">
          <h3>Objective &amp; Problem Statement</h3>
          <p>${escapeHtml(cs.objective)}</p>
        </div>
        <div class="case-metrics">${metricsHtml}</div>
        <div class="case-section">
          <h3>Engineering Decisions, Math &amp; Constraints</h3>
          <ul class="case-list">${decisionsHtml}</ul>
        </div>
        <div class="case-section">
          <h3>Verification &amp; Bring-Up Evidence</h3>
          <ul class="case-list">${verifyHtml}</ul>
        </div>
        <div class="case-section">
          <h3>Datasheets &amp; Technical References</h3>
          <ul class="case-list">${refsHtml}</ul>
        </div>
      `;
      bodyEl.scrollTop = 0;
    }

    if (footerEl) {
      footerEl.innerHTML = `
        <a class="btn btn-primary" href="${escapeHtml(cs.repoUrl)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(cs.repoLabel)}</span>
          <span aria-hidden="true">&#8599;</span>
        </a>
        <button class="btn btn-secondary" type="button" id="drawer-done-btn">Close Breakdown</button>
      `;
      const doneBtn = document.getElementById("drawer-done-btn");
      if (doneBtn) doneBtn.addEventListener("click", closeCaseDrawer);
    }

    backdropEl.hidden = false;
    document.body.classList.add("drawer-open");
    requestAnimationFrame(() => {
      backdropEl.classList.add("is-open");
      if (closeBtn) closeBtn.focus();
    });
  }

  function closeCaseDrawer() {
    if (!backdropEl || backdropEl.hidden) return;
    backdropEl.classList.remove("is-open");
    document.body.classList.remove("drawer-open");
    setTimeout(() => {
      backdropEl.hidden = true;
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
    }, 220);
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-case]");
    if (trigger) {
      openCaseDrawer(trigger.getAttribute("data-case"), trigger);
    }
  });

  if (closeBtn) closeBtn.addEventListener("click", closeCaseDrawer);
  if (backdropEl) {
    backdropEl.addEventListener("click", (e) => {
      if (e.target === backdropEl) closeCaseDrawer();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCaseDrawer();
  });

  // =========================================================================
  // 4. Interactive ESP32-S3 Music Keychain Simulator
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
  let simState = "spinning";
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
    if (simState === "spinning") setSimState("hud");
    else if (simState === "hud") setSimState("paused");
    else setSimState("spinning");
  }

  function triggerShake() {
    if (bezelEl) {
      bezelEl.classList.remove("is-shaking");
      void bezelEl.offsetWidth;
      bezelEl.classList.add("is-shaking");
    }
    if (simState !== "qr") prevStateBeforeQr = simState;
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
    if (simState === "qr") clearQrTimer();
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

  // =========================================================================
  // 5. Interactive 2024 PCBWay 8x8 1588BS LED Matrix Blueprint
  // =========================================================================
  const pcbMatrixEl = document.getElementById("pcb-matrix-grid");
  const pcbPatternLabel = document.getElementById("pcb-pattern-label");
  const pcbBtns = Array.from(document.querySelectorAll("[data-pcb-mode]"));

  const PCB_PATTERNS = {
    snake: {
      label: "MODE: SNAKE",
      rows: [
        "00000000",
        "00000010",
        "00111000",
        "00101000",
        "00101110",
        "00100000",
        "01100000",
        "00000000",
      ],
    },
    tetris: {
      label: "MODE: RIPTETRIS",
      rows: [
        "00010000",
        "00111000",
        "00000000",
        "00000000",
        "00000011",
        "10000111",
        "11011111",
        "11111011",
      ],
    },
    heart: {
      label: "MODE: SYMBOL",
      rows: [
        "00000000",
        "01100110",
        "11111111",
        "11111111",
        "01111110",
        "00111100",
        "00011000",
        "00000000",
      ],
    },
    wave: {
      label: "MODE: SAND SIM",
      rows: [
        "00000000",
        "00000000",
        "00000001",
        "00000111",
        "00011111",
        "00111111",
        "01111111",
        "11111111",
      ],
    },
  };

  function renderPcbMatrix(mode) {
    if (!pcbMatrixEl) return;
    const pat = PCB_PATTERNS[mode] || PCB_PATTERNS.snake;
    const bits = pat.rows.join("");
    pcbMatrixEl.innerHTML = bits
      .split("")
      .map((b) => `<span class="pcb-led${b === "1" ? " is-on" : ""}"></span>`)
      .join("");
    if (pcbPatternLabel) pcbPatternLabel.textContent = pat.label;
  }

  renderPcbMatrix("snake");
  pcbBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderPcbMatrix(btn.getAttribute("data-pcb-mode"));
    });
  });

  // =========================================================================
  // 6. Scroll Reveal Observer
  // =========================================================================
  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
