(() => {
  "use strict";

  const FALLBACK = window.NEBUBU_DATA || { tribes: [], species: [] };
  let tribes = FALLBACK.tribes.slice();
  let species = FALLBACK.species.slice();
  let filteredList = [];
  let activeTribe = "all";
  let activeTrack = "all";
  let searchQuery = "";
  let stagePos = 0;
  let dossierId = null;
  let lastDossierTrigger = null;
  let codexTrigger = null;
  let fortuneSpecies = null;
  let fortuneTrigger = null;
  let quizTrigger = null;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // DOM References
  const topbar = document.getElementById("topbar");
  const chapters = Array.from(document.querySelectorAll(".chapter[data-chapter]"));
  const railDots = Array.from(document.querySelectorAll("[data-rail]"));
  const navChapterLinks = Array.from(document.querySelectorAll("[data-nav-chapter]"));
  const mobileBarLinks = Array.from(document.querySelectorAll("#mobileBar [data-bar]"));

  // Stage elements
  const stageSection = document.getElementById("stage");
  const stageViewport = document.getElementById("stageViewport");
  const stageCounter = document.getElementById("stageCounter");
  const stageTribe = document.getElementById("stageTribe");
  const stageWm = document.getElementById("stageWm");
  const stageFigureWrap = document.getElementById("stageFigureWrap");
  const stageImg = document.getElementById("stageImg");
  const stageName = document.getElementById("stageName");
  const stageEn = document.getElementById("stageEn");
  const stageQuote = document.getElementById("stageQuote");
  const stageDna = document.getElementById("stageDna");
  const stageScrubber = document.getElementById("stageScrubber");
  const stageScrubberFill = document.getElementById("stageScrubberFill");
  const stageLiveBtn = document.getElementById("stageLiveBtn");
  const sparkCanvas = document.getElementById("sparkCanvas");
  const sparkCtx = sparkCanvas ? sparkCanvas.getContext("2d") : null;

  // Codex drawer elements
  const codexDrawer = document.getElementById("codexDrawer");
  const codexScroll = document.getElementById("codexScroll");
  const tribeScrollWrap = document.getElementById("tribeScrollWrap");
  const tribeTabs = document.getElementById("tribeTabs");
  const trackTabs = document.getElementById("trackTabs");
  const speciesSearch = document.getElementById("speciesSearch");
  const indexCount = document.getElementById("indexCount");
  const indexGrid = document.getElementById("indexGrid");

  // Dossier elements
  const dossier = document.getElementById("dossier");
  const dossierBody = document.getElementById("dossierBody");
  const dossierVisual = document.getElementById("dossierVisual");
  const dossierImg = document.getElementById("dossierImg");
  const dossierSiblingStrip = document.getElementById("dossierSiblingStrip");
  const dossierSiblingsLabel = document.getElementById("dossierSiblingsLabel");
  const dossierShareBtn = document.getElementById("dossierShareBtn");

  // Fortune & Quiz & Film elements
  const fortuneModal = document.getElementById("fortuneModal");
  const fortuneCard = document.getElementById("fortuneCard");
  const quizModal = document.getElementById("quizModal");
  const quizStepView = document.getElementById("quizStepView");
  const quizScanView = document.getElementById("quizScanView");
  const quizResultView = document.getElementById("quizResultView");
  const quizProgressFill = document.getElementById("quizProgressFill");
  const quizStepCounter = document.getElementById("quizStepCounter");
  const quizBackBtn = document.getElementById("quizBackBtn");
  const quizQTitle = document.getElementById("quizQTitle");
  const quizQSub = document.getElementById("quizQSub");
  const quizOpts = document.getElementById("quizOpts");
  const quizNickname = document.getElementById("quizNickname");
  const quizPosterWrap = document.getElementById("quizPosterWrap");
  const quizPosterPreview = document.getElementById("quizPosterPreview");
  const copyWechatBtn = document.getElementById("copyWechatBtn");
  const copyFeedback = document.getElementById("copyFeedback");

  // Physics state
  let mouseNX = 0, mouseNY = 0;
  let lerpX = 0, lerpY = 0;
  let dragStartX = 0, dragStartY = 0, dragTargetX = 0, dragX = 0;
  let isDragging = false, dragLocked = null;
  let jellyScale = 1, jellyVel = 0;
  let sparks = [];
  let activeParticleTheme = "starlight";

  // Pre-cache multiplane layer nodes per chapter
  const chapterMeta = chapters.map((section) => ({
    el: section,
    id: section.dataset.chapter,
    particle: section.dataset.particle || "starlight",
    planes: Array.from(section.querySelectorAll("[data-depth]")).map((node) => ({
      el: node,
      depth: node.dataset.depth,
      dir: Number(node.dataset.dir || 1)
    }))
  }));

  /* ========================================================================
     UTILITIES
     ======================================================================== */
  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function toLocalHref(url) {
    return window.location.protocol === "file:" && url && !/^https?:\/\//.test(url) && url.endsWith("/")
      ? `${url}index.html`
      : url;
  }

  function shortTribeName(name) {
    return String(name || "").replace(/族$/, "");
  }

  function findById(id) {
    return species.find((s) => s.id === id) || species[0];
  }

  function anyOverlayOpen() {
    return (
      (codexDrawer && codexDrawer.classList.contains("is-open")) ||
      (dossier && dossier.classList.contains("is-open")) ||
      (fortuneModal && fortuneModal.classList.contains("is-open")) ||
      (quizModal && quizModal.classList.contains("is-open"))
    );
  }

  function syncBodyLock() {
    document.body.style.overflow = anyOverlayOpen() ? "hidden" : "";
  }

  function syncUrlHash(hashVal) {
    try {
      if (hashVal) history.replaceState(null, "", `#${hashVal}`);
      else history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (_) {}
  }

  async function copyTextSafe(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  /* ========================================================================
     1. 2.5D MULTIPLANE SCROLL & POINTER CAMERA ENGINE
     ======================================================================== */
  function updateParallax() {
    const vh = window.innerHeight || 900;
    const isMobile = window.innerWidth <= 820;
    const amp = isMobile ? 0.55 : 1.0;

    topbar.classList.toggle("is-scrolled", window.scrollY > 32);

    let bestChapter = chapterMeta[0];
    let bestOverlap = -1;

    for (const ch of chapterMeta) {
      const rect = ch.el.getBoundingClientRect();
      // Compute active chapter by viewport center overlap
      const visibleTop = Math.max(0, rect.top);
      const visibleBottom = Math.min(vh, rect.bottom);
      const overlap = Math.max(0, visibleBottom - visibleTop);
      if (overlap > bestOverlap) {
        bestOverlap = overlap;
        bestChapter = ch;
      }

      // Skip offscreen chapters for zero wasted GPU compositing
      if (rect.bottom < -vh * 0.4 || rect.top > vh * 1.4) continue;

      const travel = Math.max(1, rect.height - vh);
      // Normalized progress p: 0 when sticky engages top, 1 when sticky releases bottom
      const rawP = -rect.top / travel;
      const p = clamp(rawP, -0.35, 1.35);
      // Centered offset t in [-1, 1] around mid-chapter (0.5)
      const t = (clamp(rawP, 0, 1) - 0.5) * 2;
      const px = finePointer ? lerpX : 0;
      const py = finePointer ? lerpY : 0;

      for (const layer of ch.planes) {
        const d = layer.dir;
        switch (layer.depth) {
          case "bg": {
            const x = (-t * 14 * d - px * 10) * amp;
            const y = (-t * 20 - py * 7) * amp;
            const sc = 1.06 + (p + 0.35) * 0.045;
            layer.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
            break;
          }
          case "mid": {
            const x = (t * 28 * d + px * 14) * amp;
            const y = (-t * 32 + py * 9) * amp;
            const sc = 0.99 + clamp(rawP, 0, 1) * 0.055;
            layer.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
            break;
          }
          case "cast-back": {
            const x = (t * 42 * d + px * 22) * amp;
            const y = (-t * 44 + py * 12) * amp;
            layer.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
            break;
          }
          case "cast-hero": {
            const x = (t * 56 * d + px * 30) * amp;
            const y = (-t * 56 + py * 15) * amp;
            const sc = 0.97 + clamp(rawP, 0, 1) * 0.065;
            layer.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
            break;
          }
          case "fg": {
            const x = (t * 96 * d + px * 42) * amp;
            const y = (-t * 88 + py * 20) * amp;
            const sc = 1.02 + clamp(rawP, 0, 1) * 0.09;
            layer.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
            break;
          }
          case "beat": {
            // Subtle floating arrival shift; always remains legible (>= 0.85 opacity)
            const y = (-t * 14) * amp;
            layer.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
            break;
          }
        }
      }
    }

    if (bestChapter) {
      activeParticleTheme = bestChapter.particle;
      railDots.forEach((dot) => dot.classList.toggle("is-active", dot.dataset.rail === bestChapter.id));
      navChapterLinks.forEach((link) => {
        const match =
          (link.dataset.navChapter === "ch-theater" && bestChapter.id === "ch-theater") ||
          (link.dataset.navChapter === "ch-arrival" && bestChapter.id !== "ch-theater");
        link.classList.toggle("is-active", match);
      });
      mobileBarLinks.forEach((link) => {
        const active =
          (link.dataset.bar === "ch-theater" && bestChapter.id === "ch-theater") ||
          (link.dataset.bar === "ch-arrival" && bestChapter.id !== "ch-theater");
        link.classList.toggle("is-active", active);
      });
    }
  }

  /* ========================================================================
     2. DYNAMIC AMBIENT PARTICLE CANVAS (Adapts per Chapter World)
     ======================================================================== */
  const worldCanvas = document.getElementById("worldParticles");
  const worldCtx = worldCanvas ? worldCanvas.getContext("2d") : null;
  const PARTICLE_COUNT = 38;
  const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.1 + Math.random() * 2.4,
    speed: 0.03 + Math.random() * 0.08,
    drift: (Math.random() - 0.5) * 0.03,
    phase: Math.random() * Math.PI * 2
  }));

  function resizeWorldCanvas() {
    if (!worldCanvas || !worldCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    worldCanvas.width = Math.round(window.innerWidth * dpr);
    worldCanvas.height = Math.round(window.innerHeight * dpr);
    worldCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function renderWorldParticles(dt, nowSec) {
    if (!worldCanvas || !worldCtx || reduceMotion) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    worldCtx.clearRect(0, 0, w, h);

    const theme = activeParticleTheme;
    for (const pt of particles) {
      if (theme === "rain") {
        // Slanted luminous star-rain streaks for Chapter 04
        pt.y = (pt.y + dt * (0.28 + pt.speed * 2.2)) % 1;
        pt.x = (pt.x - dt * 0.06 + 1) % 1;
        const x = pt.x * w;
        const y = pt.y * h;
        worldCtx.strokeStyle = pt.r > 2.4 ? "rgba(132, 234, 255, 0.34)" : "rgba(218, 248, 255, 0.2)";
        worldCtx.lineWidth = pt.r > 2.4 ? 1.3 : 0.85;
        worldCtx.beginPath();
        worldCtx.moveTo(x, y);
        worldCtx.lineTo(x - 3.5, y + 14 + pt.r * 3);
        worldCtx.stroke();
      } else {
        // Gentle floating starlight dust / lantern embers / cosmos motes
        pt.y = (pt.y - dt * pt.speed + 1) % 1;
        pt.x = (pt.x + dt * pt.drift + Math.sin(nowSec * 0.7 + pt.phase) * 0.00018 + 1) % 1;
        const x = pt.x * w;
        const y = pt.y * h;
        const pulse = 0.45 + 0.55 * Math.sin(nowSec * 1.9 + pt.phase);

        if (theme === "lantern") {
          worldCtx.fillStyle = pt.r > 2.3
            ? `rgba(255, 198, 126, ${(0.52 * pulse).toFixed(2)})`
            : `rgba(255, 168, 200, ${(0.42 * pulse).toFixed(2)})`;
        } else if (theme === "cosmos") {
          worldCtx.fillStyle = pt.r > 2.3
            ? `rgba(255, 174, 108, ${(0.5 * pulse).toFixed(2)})`
            : `rgba(132, 234, 255, ${(0.46 * pulse).toFixed(2)})`;
        } else {
          worldCtx.fillStyle = pt.r > 2.2
            ? `rgba(248, 218, 146, ${(0.54 * pulse).toFixed(2)})`
            : `rgba(132, 234, 255, ${(0.4 * pulse).toFixed(2)})`;
        }

        worldCtx.beginPath();
        worldCtx.arc(x, y, pt.r, 0, Math.PI * 2);
        worldCtx.fill();
      }
    }
  }

  /* ========================================================================
     3. ON-DEMAND PROMO FILM DIALOG
     ======================================================================== */
  function initFilm() {
    const openBtn = document.getElementById("heroFilmOpen");
    const dialog = document.getElementById("heroFilmDialog");
    const video = document.getElementById("heroFilmVideo");
    if (!openBtn || !dialog || !video) return;

    openBtn.addEventListener("click", () => {
      if (!video.poster && video.dataset.poster) video.poster = video.dataset.poster;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      video.play().catch(() => {});
    });

    dialog.addEventListener("close", () => {
      video.pause();
    });

    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) {
        if (typeof dialog.close === "function") dialog.close();
        else {
          dialog.removeAttribute("open");
          video.pause();
        }
      }
    });
  }

  /* ========================================================================
     4. CHAPTER 05 — 64-SOUL LIVE INTERACTIVE THEATER STAGE
     ======================================================================== */
  function emitSparks(cx, cy) {
    if (!sparkCanvas || reduceMotion) return;
    const palette = ["#F8DA92", "#84EAFF", "#FFAEBE", "#FFFDF7"];
    for (let i = 0; i < 18; i++) {
      const ang = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.4;
      const spd = 2.4 + Math.random() * 5.2;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 6 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        life: 1,
        color: palette[i % palette.length]
      });
    }
  }

  function triggerBounce() {
    jellyVel = 0.26;
    if (sparkCanvas) emitSparks(sparkCanvas.width / 2, sparkCanvas.height / 2);
  }

  function renderStage(pos, withFade = true) {
    if (!species.length) return;
    stagePos = ((pos % species.length) + species.length) % species.length;
    const s = species[stagePos];

    stageCounter.textContent = `${String(stagePos + 1).padStart(2, "0")} / ${String(species.length).padStart(2, "0")}`;
    stageTribe.textContent = `${s.tribeName} · ${s.trackLabel}`;
    stageWm.textContent = String(s.num).padStart(2, "0");
    stageName.textContent = s.name;
    stageEn.textContent = s.codename.toUpperCase();
    stageQuote.textContent = s.voiceLine;
    stageDna.textContent = `${s.colorDna} · ${s.scale}`;
    stageSection.style.setProperty("--stage-tint", `${s.themeHex || "#84EAFF"}38`);
    stageSection.style.setProperty("--stage-glow", `${s.themeHex || "#84EAFF"}64`);
    stageSection.style.setProperty("--figure-glow", `${s.themeHex || "#84EAFF"}4A`);
    stageScrubberFill.style.width = `${((stagePos + 1) / species.length) * 100}%`;

    if (stageLiveBtn) {
      if (s.liveHref) {
        stageLiveBtn.style.display = "inline-flex";
        stageLiveBtn.textContent = s.liveHref.startsWith("games/") ? "PLAY ▶" : "LIVE ↗";
        stageLiveBtn.href = toLocalHref(s.liveHref);
        if (s.liveHref.startsWith("http")) {
          stageLiveBtn.target = "_blank";
          stageLiveBtn.rel = "noreferrer";
        } else {
          stageLiveBtn.removeAttribute("target");
          stageLiveBtn.removeAttribute("rel");
        }
      } else {
        stageLiveBtn.style.display = "none";
      }
    }

    if (withFade && !reduceMotion) {
      stageImg.classList.add("is-swapping");
      window.setTimeout(() => {
        stageImg.src = s.artWebp;
        stageImg.alt = `${s.num} ${s.name}`;
        stageImg.classList.remove("is-swapping");
        jellyVel = 0.14;
      }, 95);
    } else {
      stageImg.src = s.artWebp;
      stageImg.alt = `${s.num} ${s.name}`;
    }
  }

  function shuffleStage() {
    if (species.length < 2) return;
    const current = species[stagePos];
    let pick = current;
    while (pick === current) pick = species[Math.floor(Math.random() * species.length)];
    const idx = species.findIndex((x) => x.id === pick.id);
    renderStage(idx >= 0 ? idx : 0, true);
  }

  function initStageInteractions() {
    document.getElementById("stagePrevBtn").addEventListener("click", () => renderStage(stagePos - 1));
    document.getElementById("stageNextBtn").addEventListener("click", () => renderStage(stagePos + 1));
    document.getElementById("stageShuffleBtn").addEventListener("click", shuffleStage);
    document.getElementById("stageFortuneBtn").addEventListener("click", (e) => openFortuneModal(e.currentTarget));
    document.getElementById("stageSpecBtn").addEventListener("click", (e) => {
      if (species[stagePos]) openDossier(species[stagePos].id, e.currentTarget);
    });

    stageFigureWrap.addEventListener("click", () => {
      if (Math.abs(dragTargetX) < 8) triggerBounce();
    });

    stageScrubber.addEventListener("click", (e) => {
      const rect = stageScrubber.getBoundingClientRect();
      const ratio = clamp((e.clientX - rect.left) / rect.width, 0, 0.999);
      renderStage(Math.floor(ratio * species.length));
    });

    stageViewport.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a")) return;
      isDragging = true;
      dragLocked = null;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    });

    window.addEventListener(
      "pointermove",
      (e) => {
        if (finePointer) {
          mouseNX = (e.clientX / window.innerWidth) * 2 - 1;
          mouseNY = (e.clientY / window.innerHeight) * 2 - 1;
        }
        if (!isDragging) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (!dragLocked) {
          if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) dragLocked = "h";
          else if (Math.abs(dy) > 12) {
            isDragging = false;
            dragTargetX = 0;
            return;
          }
        }
        if (dragLocked === "h") dragTargetX = dx * 0.55;
      },
      { passive: true }
    );

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      if (dragTargetX < -42) renderStage(stagePos + 1);
      else if (dragTargetX > 42) renderStage(stagePos - 1);
      dragTargetX = 0;
      dragLocked = null;
    };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
  }

  /* ========================================================================
     5. FULL-SCREEN 64-SPECIES CODEX DRAWER
     ======================================================================== */
  function updateTribeScrollFade() {
    if (!tribeScrollWrap || !tribeTabs) return;
    const maxScroll = tribeTabs.scrollWidth - tribeTabs.clientWidth;
    tribeScrollWrap.classList.toggle("has-left-fade", tribeTabs.scrollLeft > 8);
    tribeScrollWrap.classList.toggle("has-right-fade", maxScroll - tribeTabs.scrollLeft > 8);
  }

  function renderTribeTabs() {
    const tabs = [
      `<button class="tribe-tab ${activeTribe === "all" ? "is-active" : ""}" type="button" data-tribe="all">ALL ${species.length}</button>`,
      ...tribes.map(
        (t) =>
          `<button class="tribe-tab ${activeTribe === t.key ? "is-active" : ""}" type="button" data-tribe="${t.key}">${shortTribeName(t.name)}</button>`
      )
    ];
    tribeTabs.innerHTML = tabs.join("");
    const activeEl = tribeTabs.querySelector(".tribe-tab.is-active");
    if (activeEl) {
      const tab = activeEl.getBoundingClientRect();
      const track = tribeTabs.getBoundingClientRect();
      const offset = tab.left + tab.width / 2 - track.left - track.width / 2;
      tribeTabs.scrollBy({ left: offset, behavior: reduceMotion ? "instant" : "smooth" });
    }
    window.requestAnimationFrame(updateTribeScrollFade);
  }

  function syncTrackTabs() {
    if (!trackTabs) return;
    trackTabs.querySelectorAll("[data-track]").forEach((btn) => {
      const track = btn.dataset.track;
      const active = track === activeTrack;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
      if (track === "minigame") btn.textContent = `小游戏 ${species.filter((s) => s.track === "minigame").length}`;
      else if (track === "miniprogram") btn.textContent = `小程序 ${species.filter((s) => s.track === "miniprogram").length}`;
    });
  }

  function matchesSearch(s, q) {
    if (!q) return true;
    const hay = [s.name, s.codename, s.code, s.colorDna, s.tribeName, s.habitat, s.archetype, s.surfaceRole, s.visualSpec]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  }

  function renderIndexGrid() {
    const q = searchQuery.trim().toLowerCase();
    filteredList = species.filter((s) => {
      if (activeTribe !== "all" && s.tribe !== activeTribe) return false;
      if (activeTrack !== "all" && s.track !== activeTrack) return false;
      if (!matchesSearch(s, q)) return false;
      return true;
    });

    const isUnfiltered = activeTribe === "all" && activeTrack === "all" && !q;
    indexCount.textContent = isUnfiltered
      ? `${species.length} / ${species.length} · ALL COMPLETE`
      : `${filteredList.length} / ${species.length} SOULS`;

    if (!filteredList.length) {
      indexGrid.innerHTML = `
        <div class="index-empty">
          <p>没有找到符合条件的星卜卜。</p>
          <button class="reset-filters-btn" id="resetFiltersBtn" type="button">重置筛选</button>
        </div>
      `;
      return;
    }

    indexGrid.innerHTML = filteredList
      .map(
        (s) => `
          <button class="cell" type="button" data-species-id="${s.id}" style="--cell-accent:${s.themeHex || "#F8DA92"};">
            <div class="cell-top">
              <span>#${String(s.num).padStart(2, "0")} · ${s.scale}</span>
              ${
                s.liveHref
                  ? `<span class="cell-live-badge"><i aria-hidden="true"></i>${s.liveHref.startsWith("games/") ? "PLAY" : "LIVE"}</span>`
                  : `<span>${s.track === "miniprogram" ? "小程序" : "小游戏"}</span>`
              }
            </div>
            <div class="cell-media">
              <span class="cell-wm" aria-hidden="true">${String(s.num).padStart(2, "0")}</span>
              <img src="${s.artWebp}" alt="${s.name}" loading="lazy" decoding="async" />
            </div>
            <div>
              <div class="cell-name">${s.name}</div>
              <div class="cell-dna">${s.colorDna}</div>
              <div class="cell-role" title="${s.surfaceRole}">${s.surfaceRole}</div>
            </div>
          </button>
        `
      )
      .join("");
  }

  function openCodex(tribeKey = "all", triggerEl = null) {
    codexTrigger = triggerEl || document.activeElement;
    if (tribeKey) {
      activeTribe = tribeKey;
      activeTrack = "all";
      searchQuery = "";
      if (speciesSearch) speciesSearch.value = "";
      renderTribeTabs();
      syncTrackTabs();
      renderIndexGrid();
    }
    codexDrawer.classList.add("is-open");
    codexDrawer.setAttribute("aria-hidden", "false");
    if (codexScroll) codexScroll.scrollTop = 0;
    syncBodyLock();
    window.requestAnimationFrame(() => {
      updateTribeScrollFade();
      document.getElementById("codexCloseBtn").focus();
    });
  }

  function closeCodex() {
    if (!codexDrawer.classList.contains("is-open")) return;
    codexDrawer.classList.remove("is-open");
    codexDrawer.setAttribute("aria-hidden", "true");
    syncBodyLock();
    if (codexTrigger && typeof codexTrigger.focus === "function") codexTrigger.focus();
  }

  /* ========================================================================
     6. FULL-SCREEN EDITORIAL CHARACTER DOSSIER
     ======================================================================== */
  function populateDossier(s) {
    if (!s) return;
    dossierId = s.id;
    if (dossier.classList.contains("is-open")) syncUrlHash(s.id);
    document.getElementById("dossierCode").textContent = `${s.code} / ${String(species.length).padStart(2, "0")}`;
    document.getElementById("dossierTitle").textContent = `${String(s.num).padStart(2, "0")} ${s.name}`;
    document.getElementById("dossierEn").textContent = `${s.codename.toUpperCase()} · ${s.archetype}`;
    document.getElementById("dossierQuote").textContent = s.voiceLine;
    document.getElementById("dossierDna").textContent = s.colorDna;
    document.getElementById("dossierScale").textContent = s.scale;
    document.getElementById("dossierTribe").textContent = `${s.tribeName} · ${s.habitat}`;
    document.getElementById("dossierRole").textContent = s.surfaceRole;
    document.getElementById("dossierVisualSpec").textContent = s.visualSpec;

    document.getElementById("dBarE").style.width = `${s.stats.energy}%`;
    document.getElementById("dValE").textContent = s.stats.energy;
    document.getElementById("dBarL").style.width = `${s.stats.logic}%`;
    document.getElementById("dValL").textContent = s.stats.logic;
    document.getElementById("dBarC").style.width = `${s.stats.calm}%`;
    document.getElementById("dValC").textContent = s.stats.calm;

    const wm = document.getElementById("dossierWm");
    if (wm) wm.textContent = String(s.num).padStart(2, "0");
    dossierVisual.style.setProperty("--dossier-glow", `${s.themeHex || "#84EAFF"}3A`);
    dossierImg.src = s.artWebp;
    dossierImg.alt = s.name;

    if (dossierSiblingStrip) {
      const mates = species.filter((m) => m.tribe === s.tribe);
      if (dossierSiblingsLabel) dossierSiblingsLabel.textContent = `${s.tribeName} · 同族伙伴 (${mates.length})`;
      dossierSiblingStrip.innerHTML = mates
        .map(
          (m) => `
            <button class="sibling-chip ${m.id === s.id ? "is-current" : ""}" type="button" data-sibling-id="${m.id}" title="#${String(m.num).padStart(2, "0")} ${m.name}" aria-label="切换至 ${m.name}">
              <img src="${m.artWebp}" alt="${m.name}" loading="lazy" decoding="async" />
            </button>
          `
        )
        .join("");
    }

    if (dossierShareBtn) dossierShareBtn.textContent = "SHARE LINK ✦";

    const act = document.getElementById("dossierAction");
    if (s.liveHref) {
      act.textContent = s.liveHref.startsWith("games/")
        ? `PLAY ${s.codename.toUpperCase()} ▶`
        : `OPEN LIVE ${s.codename.toUpperCase()} ↗`;
      act.href = toLocalHref(s.liveHref);
      if (s.liveHref.startsWith("http")) {
        act.target = "_blank";
        act.rel = "noreferrer";
      } else {
        act.removeAttribute("target");
        act.removeAttribute("rel");
      }
    } else {
      act.textContent = "VIEW ON STAGE ↑";
      act.href = "#ch-theater";
      act.removeAttribute("target");
      act.removeAttribute("rel");
    }
  }

  function openDossier(id, triggerEl) {
    lastDossierTrigger = triggerEl || document.activeElement;
    const target = findById(id);
    dossier.classList.add("is-open");
    dossier.setAttribute("aria-hidden", "false");
    syncBodyLock();
    populateDossier(target);
    window.requestAnimationFrame(() => document.getElementById("dossierCloseBtn").focus());
  }

  function closeDossier() {
    if (!dossier.classList.contains("is-open")) return;
    dossier.classList.remove("is-open");
    dossier.setAttribute("aria-hidden", "true");
    syncBodyLock();
    syncUrlHash("");
    if (lastDossierTrigger && typeof lastDossierTrigger.focus === "function") lastDossierTrigger.focus();
  }

  function stepDossier(delta) {
    const list = filteredList.length ? filteredList : species;
    const idx = list.findIndex((s) => s.id === dossierId);
    const nextIdx = idx === -1 ? 0 : (idx + delta + list.length) % list.length;
    populateDossier(list[nextIdx]);
  }

  /* ========================================================================
     7. DAILY COMPANION FORTUNE MODAL & CANVAS POSTER
     ======================================================================== */
  const ARCHETYPE_OMENS = {
    "热血行动派": { doText: "把拖了三天的那件小事今天先开个头", avoidText: "在还没出发前就反复纠结完美方案" },
    "冷静推演派": { doText: "把复杂思绪列成三条清晰清单再做决定", avoidText: "被外界临时噪音打乱原本的节奏" },
    "细腻共情派": { doText: "给自己泡一杯热饮、认真夸奖今天的自己", avoidText: "把别人的情绪重担全都揽在自己肩上" },
    "深夜慢游派": { doText: "今晚提早半小时放下手机，留一段安静空白", avoidText: "深夜反复翻看让人焦虑的信息流" },
    "好奇收藏派": { doText: "顺手记下今天冒出来的第一个新奇灵感", avoidText: "觉得日常小点子不值一提而随手放过" },
    "松弛禅意派": { doText: "允许自己慢半拍，去窗边吹吹风发呆五分钟", avoidText: "拿别人的进度条来催促自己的步调" },
    "元气管家派": { doText: "只挑今天最重要的一件事稳稳做完就够棒了", avoidText: "把日程塞得太满忘了留出呼吸缝隙" },
    "古灵精怪派": { doText: "换一种好玩的新角度去解决眼前的老问题", avoidText: "被一成不变的惯例困住想象力" }
  };

  function todayStamp() {
    const d = new Date();
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
  }

  function getOmenFor(s) {
    return (
      ARCHETYPE_OMENS[s.archetype] || {
        doText: "保持温柔与好奇，把手头的小事稳稳做好",
        avoidText: "在疲惫时对自己过于苛刻"
      }
    );
  }

  function drawFortune(excludeCurrent = false) {
    if (!species.length || !fortuneModal) return;
    let pool = species;
    if (excludeCurrent && fortuneSpecies && species.length > 1) {
      pool = species.filter((x) => x.id !== fortuneSpecies.id);
    }
    const pick = pool[Math.floor(Math.random() * pool.length)];
    fortuneSpecies = pick;

    const idx = species.findIndex((x) => x.id === pick.id);
    if (idx >= 0) renderStage(idx, true);

    if (!reduceMotion && fortuneCard) {
      fortuneCard.classList.add("is-drawing");
      window.setTimeout(() => fortuneCard.classList.remove("is-drawing"), 200);
    }

    const omen = getOmenFor(pick);
    document.getElementById("fortuneDate").textContent = `${todayStamp()} · 今日陪伴签`;
    document.getElementById("fortuneArt").style.setProperty("--fortune-tint", `${pick.themeHex || "#F8DA92"}3A`);
    const fImg = document.getElementById("fortuneImg");
    fImg.src = pick.artWebp;
    fImg.alt = pick.name;
    document.getElementById("fortuneKicker").textContent = `${pick.code} · ${pick.archetype} · ${pick.colorDna}`;
    document.getElementById("fortuneName").textContent = pick.name;
    document.getElementById("fortuneQuote").textContent = pick.voiceLine;
    document.getElementById("fortuneOmen").innerHTML = `<div><strong>宜</strong>${omen.doText}</div><div><strong>忌</strong>${omen.avoidText}</div>`;
    document.getElementById("fortuneSaveBtn").textContent = "保存分享签图 ↓";
  }

  function openFortuneModal(triggerEl) {
    if (!fortuneModal) return;
    fortuneTrigger = triggerEl || document.activeElement;
    drawFortune(false);
    fortuneModal.classList.add("is-open");
    fortuneModal.setAttribute("aria-hidden", "false");
    syncBodyLock();
    window.requestAnimationFrame(() => document.getElementById("fortuneCloseBtn").focus());
  }

  function closeFortuneModal() {
    if (!fortuneModal || !fortuneModal.classList.contains("is-open")) return;
    fortuneModal.classList.remove("is-open");
    fortuneModal.setAttribute("aria-hidden", "true");
    syncBodyLock();
    if (fortuneTrigger && typeof fortuneTrigger.focus === "function") fortuneTrigger.focus();
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    const lines = [];
    let line = "";
    for (const ch of Array.from(text)) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  async function exportFortunePoster() {
    const s = fortuneSpecies || species[stagePos];
    if (!s) return;
    const saveBtn = document.getElementById("fortuneSaveBtn");
    const omen = getOmenFor(s);
    const baseShareUrl = `${window.location.href.split("#")[0]}#${s.id}`;

    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = s.artWebp;
      });

      const W = 1080, H = 1350;
      const cv = document.createElement("canvas");
      cv.width = W;
      cv.height = H;
      const c = cv.getContext("2d");

      c.fillStyle = "#070B17";
      c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(248, 218, 146, 0.55)";
      c.lineWidth = 3;
      c.strokeRect(42, 42, W - 84, H - 84);
      c.strokeStyle = "rgba(248, 218, 146, 0.18)";
      c.lineWidth = 1.5;
      c.strokeRect(56, 56, W - 112, H - 112);

      c.fillStyle = "#F7F4EC";
      c.font = '700 26px "Fredoka", sans-serif';
      c.fillText("NEBUBU · 今日星卜卜搭子签", 88, 118);
      c.textAlign = "right";
      c.fillStyle = "#84EAFF";
      c.fillText(todayStamp(), W - 88, 118);
      c.textAlign = "left";

      const grad = c.createRadialGradient(W / 2, 460, 30, W / 2, 460, 320);
      grad.addColorStop(0, `${s.themeHex || "#84EAFF"}55`);
      grad.addColorStop(1, "rgba(7, 11, 23, 0)");
      c.fillStyle = grad;
      c.fillRect(140, 170, W - 280, 580);

      c.textAlign = "center";
      c.font = '700 300px "Fredoka", sans-serif';
      c.fillStyle = "rgba(247, 244, 236, 0.06)";
      c.strokeStyle = "rgba(248, 218, 146, 0.34)";
      c.lineWidth = 4;
      const numText = String(s.num).padStart(2, "0");
      c.fillText(numText, W / 2, 510);
      c.strokeText(numText, W / 2, 510);

      c.drawImage(img, (W - 520) / 2, 195, 520, 520);

      c.fillStyle = "#84EAFF";
      c.font = '700 24px "Fredoka", sans-serif';
      c.fillText(`${s.code} · ${s.archetype} · ${s.colorDna}`, W / 2, 775);

      c.fillStyle = "#F7F4EC";
      c.font = '700 64px "ZCOOL KuaiLe", "Fredoka", sans-serif';
      c.fillText(s.name, W / 2, 855);

      c.fillStyle = "#CFD7EA";
      c.font = '500 30px "M PLUS Rounded 1c", sans-serif';
      wrapCanvasLines(c, s.voiceLine, W - 220)
        .slice(0, 2)
        .forEach((ln, i) => c.fillText(ln, W / 2, 922 + i * 44));

      c.fillStyle = "#0D1426";
      c.fillRect(88, 1028, W - 176, 172);
      c.strokeStyle = "rgba(248, 218, 146, 0.25)";
      c.strokeRect(88, 1028, W - 176, 172);

      c.textAlign = "left";
      c.fillStyle = "#F7F4EC";
      c.font = '700 27px "M PLUS Rounded 1c", sans-serif';
      c.fillText(`宜 · ${omen.doText}`, 124, 1094);
      c.fillStyle = "#CFD7EA";
      c.font = '500 26px "M PLUS Rounded 1c", sans-serif';
      c.fillText(`忌 · ${omen.avoidText}`, 124, 1152);

      c.fillStyle = "#8D9AB9";
      c.font = '700 22px "Fredoka", sans-serif';
      c.fillText("NEBUBU · 星卜卜 · 64 SOULS", 88, 1264);
      c.textAlign = "right";
      c.fillStyle = "#F8DA92";
      c.fillText("ONE TAIL STAR ✦", W - 88, 1264);

      const url = cv.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `nebubu-fortune-${s.id}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      saveBtn.textContent = "签图已保存 ✓";
    } catch (_) {
      const shareText = `【今日星卜卜搭子签】#${String(s.num).padStart(2, "0")} ${s.name}（${s.archetype}）\n${s.voiceLine}\n宜：${omen.doText}\n${baseShareUrl}`;
      await copyTextSafe(shareText);
      saveBtn.textContent = "签文链接已复制 ✓";
    }
  }

  /* ========================================================================
     8. 6-QUESTION SOUL-MATCH QUIZ & 3:4 QR POSTER ENGINE
     ======================================================================== */
  let quizStep = 0;
  let quizAnswers = [];
  let quizMatch = null;
  let quizSyncPct = "97.2%";

  const QR_QUIZ_ROWS = [
    "1111111010011010101111111", "1000001010111000101000001", "1011101011000110001011101",
    "1011101001101111101011101", "1011101011100010101011101", "1000001001010100001000001",
    "1111111010101010101111111", "0000000000011101000000000", "1001111111111011110010111",
    "0000000101010001000111110", "1111001101100011001001001", "1110110010110011001111111",
    "0101101110001000101100001", "1011000100100101000010010", "1110001011011111001011111",
    "1010110010010000000101101", "1010001010100101111110110", "0000000010011101100010110",
    "1111111011110110101010001", "1000001011101101100010010", "1011101010001011111110011",
    "1011101011000100011000011", "1011101001101111000011111", "1000001000000000001110111",
    "1111111011001110101001001"
  ];

  const QUIZ_QUESTIONS = [
    {
      title: "推开星屿任意门，你最想降落到哪片风景里？",
      sub: "第一眼心动的宇宙坐标，往往藏着你的灵魂底色。",
      options: [
        { label: "霓虹闪烁的失重太空港与赛博滑道", hint: "未来感 · 机械 · 光速穿行", t: { cosmos: 5, street: 4 }, e: 14, l: 10 },
        { label: "青花飞檐的东方夜坊与薄雾森林", hint: "雅韵 · 东方 · 灵动自然", t: { eastern: 5, nature: 4 }, c: 14, l: 8 },
        { label: "飘着烤松饼香气的云朵糖果小镇", hint: "治愈 · 甜点 · 暖灯小屋", t: { gourmet: 5, cozy: 4 }, c: 16, e: -4 },
        { label: "飘浮着魔药星尘与古老卷轴的高塔", hint: "神秘 · 秩序 · 占星秘境", t: { arcane: 5, academy: 4 }, l: 14, c: 6 }
      ]
    },
    {
      title: "挑一张随身带着的小物件，你会选哪样？",
      sub: "它能折射出你最舒服的生活质感。",
      options: [
        { label: "一枚能看见星座轨迹的透明水晶仪", hint: "星辰与神秘共鸣", t: { cosmos: 4, arcane: 4, gourmet: 3 }, e: 10, c: 6 },
        { label: "一把刻着朱砂云纹与潮酷贴纸的小折扇", hint: "国风锋芒与街头态度", t: { eastern: 4, street: 4, academy: 3 }, e: 14, l: 10 },
        { label: "一本夹着晒干树叶的柔软棉布手账本", hint: "森海呼吸与睡衣温柔", t: { nature: 4, cozy: 4, cosmos: 3 }, c: 14, e: -6 },
        { label: "一只装满日程卡和微甜水果糖的铁皮盒", hint: "学院秩序与烟火美味", t: { academy: 4, gourmet: 4, street: 3 }, l: 12, e: 6 }
      ]
    },
    {
      title: "难得清闲的周六深夜，你通常会怎么给自己充电？",
      sub: "没有任何催促的时候，灵魂就会露出身形。",
      options: [
        { label: "戴上耳机把节奏拉满，去兜风或挑战高分", hint: "高能释放 · 热血直球", a: { "热血行动派": 5, "古灵精怪派": 3 }, e: 34, l: -12, c: -20, sc: 0.25 },
        { label: "泡杯饮品独自拆解有趣的新点子或看书", hint: "冷静推演 · 好奇收藏", a: { "冷静推演派": 5, "好奇收藏派": 3 }, e: -16, l: 34, c: 4, sc: 0.05 },
        { label: "钻进蓬松被窝听风听雨，彻底放空发呆", hint: "深夜慢游 · 松弛禅意", a: { "深夜慢游派": 5, "松弛禅意派": 4 }, e: -32, l: 4, c: 34, sc: -0.15 },
        { label: "收拾好书桌顺手记下今天的温柔碎片", hint: "细腻共情 · 元气管家", a: { "细腻共情派": 5, "元气管家派": 4 }, e: -4, l: 14, c: 24, sc: -0.05 }
      ]
    },
    {
      title: "突然遇到一件完全没预料到的麻烦事，你第一反应是？",
      sub: "直觉比理性更快一步亮出你的底牌。",
      options: [
        { label: "迅速拆成三步清单，冷静找出最优突破口", hint: "秩序感与全局掌控", a: { "冷静推演派": 4, "元气管家派": 4 }, l: 24, c: 8, trk: 2 },
        { label: "管他那么多，先冲上去试一回合再说！", hint: "行动力比犹豫重要", a: { "热血行动派": 4, "好奇收藏派": 4 }, e: 24, l: -4, trk: -2 },
        { label: "突然脑洞大开，用大家想不到的奇招绕过去", hint: "灵感跳跃 · 拒绝套路", a: { "古灵精怪派": 4, "深夜慢游派": 4 }, e: 6, c: 14, sc: -0.1 },
        { label: "先深呼吸安抚好心情，天塌下来也有办法", hint: "情绪稳定 · 温柔托底", a: { "细腻共情派": 4, "松弛禅意派": 5 }, c: 26, e: -14, sc: 0.1 }
      ]
    },
    {
      title: "理想中贴身陪伴你的小猫搭子，最希望它是哪种气场？",
      sub: "选一个最想把它揣进口袋或放在桌面的模样。",
      options: [
        { label: "袖珍软萌团子，能乖乖窝在掌心眨眼睛", hint: "娇小可爱 · 轻盈无压力", sc_pref: 0.8, trk: -1, slotMod: [0, 4] },
        { label: "全副武装大只佬，带在身边安全感直接拉满", hint: "气场霸气 · 存在感爆棚", sc_pref: 1.35, trk: -1, slotMod: [1, 5] },
        { label: "干净利落小帮手，稳稳蹲在键盘或笔记本旁", hint: "实用日常 · 细腻敏锐", sc_pref: 0.98, trk: 3, slotMod: [2, 6] },
        { label: "带着反差萌与一点神秘故事感的独特伙伴", hint: "个性鲜明 · 越相处越甜", sc_pref: 1.12, trk: 1, slotMod: [3, 7] }
      ]
    },
    {
      title: "最后一步：选择此刻最吸引你的尾尖星核频率！",
      sub: "四束不同颜色的星光正在与你的电波共振。",
      options: [
        { label: "炽金火花 · 点燃当下的行动力与好运气", hint: "活力充能 · 勇往直前", a: { "热血行动派": 2, "元气管家派": 2 } },
        { label: "深空冰蓝 · 让杂乱的思绪瞬间清澈透亮", hint: "冷静笃定 · 自在笃行", a: { "冷静推演派": 2, "松弛禅意派": 2 } },
        { label: "晚霞甜桃 · 把一整天的疲惫揉成棉花糖", hint: "温柔贴贴 · 满血回蓝", a: { "细腻共情派": 2, "好奇收藏派": 2 } },
        { label: "极光幻紫 · 召唤今天意想不到的浪漫彩蛋", hint: "古灵精怪 · 奇妙频率", a: { "古灵精怪派": 2, "深夜慢游派": 2 } }
      ]
    }
  ];

  const ARCHETYPE_INSIGHTS = {
    "热血行动派": "你身上有极强的开机即战力，不喜欢在原地内耗，只要认定一件事就会发光冲刺；你的星卜卜搭子正是你最好的加速助推器。",
    "冷静推演派": "你在嘈杂世界里总能保持一丝清醒的观测角度，擅长在细节与规律里拼出全局蓝图；这只冷静同频的小猫最懂你的步调。",
    "细腻共情派": "你能精准察觉空气里微妙的情绪起伏，看似平静却总在悄悄照顾身边人；你需要一只同样温柔懂分寸的星卜卜互相取暖。",
    "深夜慢游派": "白天把能量分给世界后，夜晚才是你真正的宇宙主场。这只陪你在凌晨宇宙慢飘的星卜卜，永远不催你赶进度。",
    "好奇收藏派": "你的眼睛对一切新鲜事物都亮晶晶的，哪怕一只独特的配色、一枚小贴纸都能让你开心半天——它和你一样爱收集闪光。",
    "松弛禅意派": "你天生带一点“随他去吧”的可贵松弛感，知道不必按别人的时钟赶路；这只高治愈属性的星卜卜会为你守住每天的发呆时间。",
    "元气管家派": "你既保留了孩子气的热忱，又能把乱糟糟的日常整理出清晰秩序。这只可靠搭子会陪你稳稳拿捏生活的节奏。",
    "古灵精怪派": "脑回路从不按常规出牌就是你的超能力！枯燥的规则留给别人，这只鬼马精灵星卜卜专程来陪你把日常玩出新花样。"
  };

  function computeQuizMatch(answers) {
    const tW = {}, aW = {};
    let eT = 62, lT = 66, cT = 74, scT = 1.0, trkPref = 0;

    answers.forEach((choice, qIdx) => {
      const eff = QUIZ_QUESTIONS[qIdx].options[choice];
      if (eff.t) Object.entries(eff.t).forEach(([k, v]) => { tW[k] = (tW[k] || 0) + v; });
      if (eff.a) Object.entries(eff.a).forEach(([k, v]) => { aW[k] = (aW[k] || 0) + v; });
      eT += eff.e || 0;
      lT += eff.l || 0;
      cT += eff.c || 0;
      scT += eff.sc || 0;
      if (typeof eff.sc_pref === "number") scT = (scT + eff.sc_pref) / 2;
      trkPref += eff.trk || 0;
    });

    const q5 = answers[4], q6 = answers[5];
    const slotMods = QUIZ_QUESTIONS[4].options[q5].slotMod;
    const halfPref = eT > cT || answers[3] === 1 || answers[3] === 3 ? 1 : 0;

    let best = species[0];
    let bestScore = -1e9;

    for (const s of species) {
      let sc = (tW[s.tribe] || 0) * 3.8 + (aW[s.archetype] || 0) * 2.2;
      const st = s.stats;
      const dist =
        Math.abs(st.energy - clamp(eT, 20, 98)) +
        Math.abs(st.logic - clamp(lT, 20, 98)) +
        Math.abs(st.calm - clamp(cT, 20, 98));
      sc -= dist * 0.08;
      const scaleNum = parseFloat(String(s.scale).replace("×", "")) || 1;
      sc -= Math.abs(scaleNum - scT) * 6.0;
      if (trkPref > 0 && s.track === "miniprogram") sc += 2.2;
      if (trkPref < 0 && s.track === "minigame") sc += 1.8;
      const inTribe = (s.num - 1) % 8;
      if (slotMods.includes(inTribe)) sc += 11.0;
      if (inTribe % 4 === q6) sc += 8.0;
      if (Math.floor(inTribe / 4) === halfPref) sc += 4.5;
      if (sc > bestScore) {
        bestScore = sc;
        best = s;
      }
    }

    const syncNum = (93.4 + ((best.num * 7 + answers.reduce((acc, v, i) => acc + v * (i + 3), 0)) % 58) * 0.1).toFixed(1);
    return { s: best, sync: `${syncNum}%` };
  }

  function pickQuizBesties(match) {
    const sameTribe = species.find((x) => x.tribe === match.tribe && x.id !== match.id) || species[0];
    const alt = species.find((x) => x.tribe !== match.tribe && x.archetype !== match.archetype && x.num !== sameTribe.num) || species[1];
    return [
      { tag: "同频死党 · 同族", item: sameTribe },
      { tag: "反差互补 · 异族", item: alt }
    ];
  }

  function updateQuizOwnerLine() {
    if (!quizMatch) return;
    const nick = quizNickname ? quizNickname.value.trim() : "";
    document.getElementById("quizResultOwner").textContent = nick ? `「${nick}」的本命星卜卜 · SOUL MATCH` : "你的本命星卜卜 · SOUL MATCH";
  }

  function renderQuizStep() {
    const q = QUIZ_QUESTIONS[quizStep];
    quizStepView.hidden = false;
    quizScanView.hidden = true;
    quizResultView.hidden = true;
    quizProgressFill.style.width = `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%`;
    quizStepCounter.textContent = `QUESTION ${String(quizStep + 1).padStart(2, "0")} / 06`;
    quizBackBtn.hidden = quizStep === 0;
    quizQTitle.textContent = q.title;
    quizQSub.textContent = q.sub;

    const letters = ["A", "B", "C", "D"];
    const picked = quizAnswers[quizStep];
    quizOpts.innerHTML = q.options
      .map(
        (opt, idx) => `
          <button class="quiz-opt ${picked === idx ? "is-picked" : ""}" type="button" data-q-choice="${idx}">
            <span class="quiz-opt-key">${letters[idx]}</span>
            <span class="quiz-opt-text">
              <span class="quiz-opt-main">${opt.label}</span>
              <span class="quiz-opt-hint">${opt.hint}</span>
            </span>
          </button>
        `
      )
      .join("");
  }

  function showQuizResult() {
    const res = computeQuizMatch(quizAnswers);
    quizMatch = res.s;
    quizSyncPct = res.sync;

    quizStepView.hidden = true;
    quizScanView.hidden = true;
    quizResultView.hidden = false;
    quizProgressFill.style.width = "100%";
    if (quizPosterWrap) quizPosterWrap.hidden = true;

    const numStr = String(quizMatch.num).padStart(2, "0");
    document.getElementById("quizHeroBox").style.setProperty("--quiz-glow", `${quizMatch.themeHex || "#84EAFF"}4A`);
    document.getElementById("quizResultWm").textContent = numStr;
    const rImg = document.getElementById("quizResultImg");
    rImg.src = quizMatch.artWebp;
    rImg.alt = quizMatch.name;

    document.getElementById("quizSyncScore").innerHTML = `灵魂契合度 <strong>${quizSyncPct}</strong> · TOP 1.6%`;
    document.getElementById("quizTribeBadge").textContent = `${quizMatch.tribeName} · ${quizMatch.archetype}`;
    updateQuizOwnerLine();
    document.getElementById("quizResultName").textContent = quizMatch.name;
    document.getElementById("quizResultCode").textContent = quizMatch.code;
    document.getElementById("quizResultQuote").textContent = quizMatch.voiceLine;

    document.getElementById("qBarE").style.width = `${quizMatch.stats.energy}%`;
    document.getElementById("qValE").textContent = quizMatch.stats.energy;
    document.getElementById("qBarL").style.width = `${quizMatch.stats.logic}%`;
    document.getElementById("qValL").textContent = quizMatch.stats.logic;
    document.getElementById("qBarC").style.width = `${quizMatch.stats.calm}%`;
    document.getElementById("qValC").textContent = quizMatch.stats.calm;

    document.getElementById("quizInsight").textContent =
      ARCHETYPE_INSIGHTS[quizMatch.archetype] || ARCHETYPE_INSIGHTS["好奇收藏派"];

    const besties = pickQuizBesties(quizMatch);
    document.getElementById("quizBesties").innerHTML = besties
      .map(
        (b) => `
          <button class="quiz-bestie-btn" type="button" data-bestie-id="${b.item.id}">
            <img src="${b.item.artWebp}" alt="${b.item.name}" loading="lazy" />
            <span class="quiz-bestie-meta">
              <span class="quiz-bestie-tag">${b.tag}</span>
              <span class="quiz-bestie-name">#${String(b.item.num).padStart(2, "0")} ${b.item.name}</span>
            </span>
          </button>
        `
      )
      .join("");

    document.getElementById("quizPosterBtn").textContent = "生成并保存 3:4 专属海报 ↓";
    document.getElementById("quizShareBtn").textContent = "复制分享文案 ✦";

    const stageIdx = species.findIndex((x) => x.id === quizMatch.id);
    if (stageIdx >= 0) renderStage(stageIdx, true);
  }

  function drawQuizQr(c, ox, oy, size) {
    const n = QR_QUIZ_ROWS.length;
    const quiet = Math.round(size * 0.08);
    const mod = (size - quiet * 2) / n;
    c.fillStyle = "#FFFFFF";
    c.fillRect(ox, oy, size, size);
    c.fillStyle = "#070B17";
    for (let r = 0; r < n; r++) {
      const row = QR_QUIZ_ROWS[r];
      for (let col = 0; col < n; col++) {
        if (row[col] === "1") c.fillRect(ox + quiet + col * mod, oy + quiet + r * mod, Math.ceil(mod), Math.ceil(mod));
      }
    }
  }

  async function exportQuizPoster() {
    const s = quizMatch || species[stagePos];
    if (!s) return;
    const btn = document.getElementById("quizPosterBtn");
    btn.textContent = "正在渲染高清海报…";

    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = s.artWebp;
      });

      const W = 1080, H = 1440;
      const cv = document.createElement("canvas");
      cv.width = W;
      cv.height = H;
      const c = cv.getContext("2d");

      c.fillStyle = "#070B17";
      c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(248, 218, 146, 0.55)";
      c.lineWidth = 3;
      c.strokeRect(40, 40, W - 80, H - 80);

      const nick = quizNickname ? quizNickname.value.trim() : "";
      const topLabel = nick ? `「${nick}」的本命星卜卜测试报告` : "NEBUBU · 本命星卜卜测试报告";
      c.fillStyle = "#84EAFF";
      c.font = '700 26px "Fredoka", "M PLUS Rounded 1c", sans-serif';
      c.fillText(topLabel, 86, 114);
      c.textAlign = "right";
      c.fillStyle = "#F8DA92";
      c.fillText(`契合度 ${quizSyncPct}`, W - 86, 114);
      c.textAlign = "left";

      const grad = c.createRadialGradient(W / 2, 430, 30, W / 2, 430, 320);
      grad.addColorStop(0, `${s.themeHex || "#84EAFF"}66`);
      grad.addColorStop(1, "rgba(7, 11, 23, 0)");
      c.fillStyle = grad;
      c.fillRect(100, 150, W - 200, 560);

      const numText = String(s.num).padStart(2, "0");
      c.textAlign = "center";
      c.font = '700 320px "Fredoka", sans-serif';
      c.fillStyle = "rgba(247, 244, 236, 0.06)";
      c.strokeStyle = "rgba(248, 218, 146, 0.36)";
      c.lineWidth = 4;
      c.fillText(numText, W / 2, 492);
      c.strokeText(numText, W / 2, 492);
      c.drawImage(img, (W - 500) / 2, 178, 500, 500);

      c.fillStyle = "#84EAFF";
      c.font = '700 24px "Fredoka", "M PLUS Rounded 1c", sans-serif';
      c.fillText(`${s.code} · ${s.tribeName} · ${s.archetype}`, W / 2, 732);

      c.fillStyle = "#F7F4EC";
      c.font = '700 68px "ZCOOL KuaiLe", "Fredoka", sans-serif';
      c.fillText(s.name, W / 2, 816);

      c.fillStyle = "#CFD7EA";
      c.font = '500 28px "M PLUS Rounded 1c", sans-serif';
      wrapCanvasLines(c, s.voiceLine, W - 210)
        .slice(0, 2)
        .forEach((ln, i) => c.fillText(ln, W / 2, 878 + i * 40));

      const statItems = [["活力", s.stats.energy], ["理性", s.stats.logic], ["治愈", s.stats.calm]];
      c.textAlign = "left";
      statItems.forEach(([lbl, val], idx) => {
        const y = 968 + idx * 38;
        c.fillStyle = "#8D9AB9";
        c.font = '700 22px "M PLUS Rounded 1c", sans-serif';
        c.fillText(lbl, 94, y);
        c.fillStyle = "rgba(248, 218, 146, 0.14)";
        c.fillRect(164, y - 13, 720, 8);
        const barGrad = c.createLinearGradient(164, 0, 884, 0);
        barGrad.addColorStop(0, "#84EAFF");
        barGrad.addColorStop(1, "#F8DA92");
        c.fillStyle = barGrad;
        c.fillRect(164, y - 13, Math.round(720 * (val / 100)), 8);
        c.fillStyle = "#F7F4EC";
        c.textAlign = "right";
        c.fillText(String(val), W - 94, y);
        c.textAlign = "left";
      });

      const insight = ARCHETYPE_INSIGHTS[s.archetype] || "";
      c.fillStyle = "#0D1426";
      c.fillRect(86, 1084, W - 172, 134);
      c.strokeStyle = "rgba(248, 218, 146, 0.25)";
      c.strokeRect(86, 1084, W - 172, 134);
      c.fillStyle = "#F7F4EC";
      c.font = '500 24px "M PLUS Rounded 1c", sans-serif';
      wrapCanvasLines(c, insight, W - 236)
        .slice(0, 2)
        .forEach((ln, i) => c.fillText(ln, 114, 1132 + i * 36));
      const besties = pickQuizBesties(s);
      c.fillStyle = "#F8DA92";
      c.font = '700 22px "M PLUS Rounded 1c", sans-serif';
      c.fillText(`✦ 最佳拍档：#${String(besties[0].item.num).padStart(2, "0")} ${besties[0].item.name}  /  #${String(besties[1].item.num).padStart(2, "0")} ${besties[1].item.name}`, 114, 1198);

      c.fillStyle = "#84EAFF";
      c.font = '700 26px "Fredoka", sans-serif';
      c.fillText("测测你的本命星卜卜 ✦", 86, 1296);
      c.fillStyle = "#CFD7EA";
      c.font = '600 22px "Fredoka", sans-serif';
      c.fillText("打开官网或扫码解锁你的 64 星卜卜灵魂图鉴", 86, 1334);
      c.fillStyle = "#8D9AB9";
      c.fillText("NEBUBU.CO/#QUIZ", 86, 1368);

      drawQuizQr(c, W - 226, 1244, 140);

      const url = cv.toDataURL("image/png");
      if (quizPosterPreview && quizPosterWrap) {
        quizPosterPreview.src = url;
        quizPosterWrap.hidden = false;
        quizPosterWrap.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      }
      const a = document.createElement("a");
      a.href = url;
      a.download = `nebubu-soul-${s.id}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      btn.textContent = "海报已保存 ✓（可长按下方转发）";
    } catch (_) {
      btn.textContent = "生成失败，请改用复制分享文案";
    }
  }

  function openQuizModal(triggerEl) {
    if (!quizModal) return;
    quizTrigger = triggerEl || document.activeElement;
    quizStep = 0;
    quizAnswers = [];
    quizMatch = null;
    if (quizPosterWrap) quizPosterWrap.hidden = true;
    renderQuizStep();
    quizModal.classList.add("is-open");
    quizModal.setAttribute("aria-hidden", "false");
    syncBodyLock();
    syncUrlHash("quiz");
    window.requestAnimationFrame(() => document.getElementById("quizCloseBtn").focus());
  }

  function closeQuizModal() {
    if (!quizModal || !quizModal.classList.contains("is-open")) return;
    quizModal.classList.remove("is-open");
    quizModal.setAttribute("aria-hidden", "true");
    syncBodyLock();
    if ((window.location.hash || "").toLowerCase() === "#quiz") syncUrlHash("");
    if (quizTrigger && typeof quizTrigger.focus === "function") quizTrigger.focus();
  }

  /* ========================================================================
     9. GLOBAL EVENTS, DEEP LINKS & 60FPS PHYSICS LOOP
     ======================================================================== */
  function resolveHashSpecies() {
    const raw = decodeURIComponent((window.location.hash || "").replace(/^#/, "")).trim();
    if (!raw || raw.startsWith("ch-") || raw === "stage") return false;
    if (raw.toLowerCase() === "quiz") {
      openQuizModal();
      return true;
    }
    if (raw.toLowerCase() === "codex" || raw.toLowerCase() === "index") {
      openCodex("all");
      return true;
    }
    const found = species.find(
      (s) => s.id.toLowerCase() === raw.toLowerCase() || s.code.toLowerCase() === raw.toLowerCase()
    );
    if (!found) return false;
    const idx = species.findIndex((s) => s.id === found.id);
    if (idx >= 0) renderStage(idx, false);
    openDossier(found.id);
    return true;
  }

  function initGlobalEvents() {
    // Open Codex buttons across topbar, chapters, finale, and mobile dock
    document.addEventListener("click", (e) => {
      const codexBtn = e.target.closest("[data-open-codex]");
      if (codexBtn) {
        openCodex(codexBtn.dataset.openCodex || "all", codexBtn);
        return;
      }
      const dossierBtn = e.target.closest("[data-open-dossier]");
      if (dossierBtn) {
        openDossier(dossierBtn.dataset.openDossier, dossierBtn);
      }
    });

    document.getElementById("codexCloseBtn").addEventListener("click", closeCodex);
    document.getElementById("topShuffleBtn").addEventListener("click", (e) => openFortuneModal(e.currentTarget));
    document.getElementById("finaleFortuneBtn").addEventListener("click", (e) => openFortuneModal(e.currentTarget));
    document.getElementById("topQuizBtn").addEventListener("click", (e) => openQuizModal(e.currentTarget));
    document.getElementById("finaleQuizBtn").addEventListener("click", (e) => openQuizModal(e.currentTarget));

    tribeTabs.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-tribe]");
      if (!tab) return;
      activeTribe = tab.dataset.tribe;
      renderTribeTabs();
      renderIndexGrid();
    });

    tribeTabs.addEventListener("scroll", updateTribeScrollFade, { passive: true });
    window.addEventListener("resize", () => {
      updateTribeScrollFade();
      resizeWorldCanvas();
    }, { passive: true });

    trackTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-track]");
      if (!btn) return;
      activeTrack = btn.dataset.track;
      syncTrackTabs();
      renderIndexGrid();
    });

    speciesSearch.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderIndexGrid();
    });

    indexGrid.addEventListener("click", (e) => {
      if (e.target.closest("#resetFiltersBtn")) {
        activeTribe = "all";
        activeTrack = "all";
        searchQuery = "";
        speciesSearch.value = "";
        renderTribeTabs();
        syncTrackTabs();
        renderIndexGrid();
        return;
      }
      const cell = e.target.closest(".cell[data-species-id]");
      if (cell) openDossier(cell.dataset.speciesId, cell);
    });

    copyWechatBtn.addEventListener("click", async () => {
      const ok = await copyTextSafe("Nebubu");
      copyFeedback.textContent = ok ? "COPIED: NEBUBU" : "SEARCH: NEBUBU";
    });

    document.getElementById("dossierCloseBtn").addEventListener("click", closeDossier);
    document.getElementById("dossierPrevBtn").addEventListener("click", () => stepDossier(-1));
    document.getElementById("dossierNextBtn").addEventListener("click", () => stepDossier(1));
    dossierImg.addEventListener("click", () => { jellyVel = 0.24; });

    dossierSiblingStrip.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-sibling-id]");
      if (chip) populateDossier(findById(chip.dataset.siblingId));
    });

    dossierShareBtn.addEventListener("click", async () => {
      const s = findById(dossierId);
      const shareUrl = `${window.location.href.split("#")[0]}#${s.id}`;
      const ok = await copyTextSafe(shareUrl);
      dossierShareBtn.textContent = ok ? "LINK COPIED ✓" : `#${s.id}`;
    });

    // Dossier touch swipe
    let dTouchX = 0, dTouchY = 0, dTouching = false;
    dossier.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" || e.target.closest("button, a")) return;
      dTouching = true;
      dTouchX = e.clientX;
      dTouchY = e.clientY;
    });
    dossier.addEventListener("pointerup", (e) => {
      if (!dTouching) return;
      dTouching = false;
      const dx = e.clientX - dTouchX;
      const dy = e.clientY - dTouchY;
      if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.25) stepDossier(dx < 0 ? 1 : -1);
      else if (dy > 85 && Math.abs(dy) > Math.abs(dx) * 1.4 && (!dossierBody || dossierBody.scrollTop <= 4)) closeDossier();
    });
    dossier.addEventListener("pointercancel", () => { dTouching = false; });

    document.getElementById("dossierAction").addEventListener("click", (e) => {
      if (document.getElementById("dossierAction").getAttribute("href") === "#ch-theater") {
        e.preventDefault();
        const idx = species.findIndex((x) => x.id === dossierId);
        if (idx >= 0) renderStage(idx, false);
        closeDossier();
        closeCodex();
        document.getElementById("ch-theater").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      }
    });

    // Fortune modal events
    document.getElementById("fortuneCloseBtn").addEventListener("click", closeFortuneModal);
    document.getElementById("fortuneRedrawBtn").addEventListener("click", () => drawFortune(true));
    document.getElementById("fortuneSaveBtn").addEventListener("click", exportFortunePoster);
    document.getElementById("fortuneOpenDossierBtn").addEventListener("click", () => {
      const targetId = fortuneSpecies ? fortuneSpecies.id : species[stagePos].id;
      closeFortuneModal();
      openDossier(targetId);
    });
    fortuneModal.addEventListener("click", (e) => {
      if (e.target === fortuneModal) closeFortuneModal();
    });

    // Quiz modal events
    document.getElementById("quizCloseBtn").addEventListener("click", closeQuizModal);
    quizModal.addEventListener("click", (e) => {
      if (e.target === quizModal) closeQuizModal();
    });
    quizBackBtn.addEventListener("click", () => {
      if (quizStep > 0) {
        quizStep--;
        renderQuizStep();
      }
    });
    quizOpts.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-q-choice]");
      if (!btn) return;
      quizAnswers[quizStep] = Number(btn.dataset.qChoice);
      if (quizStep < QUIZ_QUESTIONS.length - 1) {
        quizStep++;
        renderQuizStep();
      } else if (reduceMotion) {
        showQuizResult();
      } else {
        quizStepView.hidden = true;
        quizScanView.hidden = false;
        window.setTimeout(showQuizResult, 620);
      }
    });
    quizNickname.addEventListener("input", updateQuizOwnerLine);
    document.getElementById("quizPosterBtn").addEventListener("click", exportQuizPoster);
    document.getElementById("quizShareBtn").addEventListener("click", async () => {
      const s = quizMatch || species[0];
      const nick = quizNickname ? quizNickname.value.trim() : "";
      const who = nick ? `${nick} 测出了` : "我测出了";
      const msg = `${who}本命星卜卜：#${String(s.num).padStart(2, "0")} ${s.name}（${s.archetype} · 契合度 ${quizSyncPct}）！\n${s.voiceLine}\n64 只全独立配色宇宙小猫等你匹配 👉 https://nebubu.co/#quiz`;
      const ok = await copyTextSafe(msg);
      document.getElementById("quizShareBtn").textContent = ok ? "文案已复制 ✓" : "请手动复制链接";
    });
    document.getElementById("quizDossierBtn").addEventListener("click", () => {
      const id = quizMatch ? quizMatch.id : species[0].id;
      closeQuizModal();
      openDossier(id);
    });
    document.getElementById("quizRetryBtn").addEventListener("click", () => openQuizModal(quizTrigger));
    document.getElementById("quizBesties").addEventListener("click", (e) => {
      const b = e.target.closest("[data-bestie-id]");
      if (!b) return;
      const id = b.dataset.bestieId;
      closeQuizModal();
      openDossier(id);
    });

    // Global keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if (quizModal.classList.contains("is-open")) {
        if (e.key === "Escape") closeQuizModal();
        return;
      }
      if (fortuneModal.classList.contains("is-open")) {
        if (e.key === "Escape") closeFortuneModal();
        return;
      }
      if (dossier.classList.contains("is-open")) {
        if (e.key === "Escape") closeDossier();
        else if (e.key === "ArrowLeft") stepDossier(-1);
        else if (e.key === "ArrowRight") stepDossier(1);
        return;
      }
      if (codexDrawer.classList.contains("is-open")) {
        if (e.key === "Escape") closeCodex();
        return;
      }
      const rect = stageSection.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4) {
        if (e.key === "ArrowLeft") renderStage(stagePos - 1);
        else if (e.key === "ArrowRight") renderStage(stagePos + 1);
      }
    });

    window.addEventListener("hashchange", resolveHashSpecies);
  }

  function initPhysicsLoop() {
    if (sparkCanvas) {
      sparkCanvas.width = 460;
      sparkCanvas.height = 460;
    }
    resizeWorldCanvas();

    if (reduceMotion) {
      // Static calm update on scroll only for rail highlights
      window.addEventListener("scroll", () => {
        topbar.classList.toggle("is-scrolled", window.scrollY > 32);
      }, { passive: true });
      return;
    }

    let lastTs = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      lerpX += (mouseNX - lerpX) * 0.08;
      lerpY += (mouseNY - lerpY) * 0.08;
      dragX += (dragTargetX - dragX) * 0.22;

      jellyVel += (1 - jellyScale) * 0.22;
      jellyVel *= 0.72;
      jellyScale += jellyVel;

      // 1. Multiplane 2.5D parallax camera update
      updateParallax();

      // 2. Stage 3D interactive figure + jelly bounce
      stageWm.style.transform = `translate3d(${(-lerpX * 18 + dragX * 0.28).toFixed(1)}px, ${(-lerpY * 12).toFixed(1)}px, 0) translateY(-6%)`;
      const sx = jellyScale.toFixed(4);
      const syScale = (2 - jellyScale).toFixed(4);
      const rotY = (lerpX * 7 + dragX * 0.05).toFixed(2);
      const rotX = (-lerpY * 6).toFixed(2);
      stageFigureWrap.style.transform =
        `perspective(900px) translate3d(${(lerpX * 14 + dragX).toFixed(1)}px, ${(lerpY * 10).toFixed(1)}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${sx}, ${syScale})`;

      if (dossier.classList.contains("is-open")) {
        dossierImg.style.transform = `perspective(900px) rotateX(${(-lerpY * 6).toFixed(2)}deg) rotateY(${(lerpX * 7).toFixed(2)}deg)`;
      }

      // 3. Stage click spark burst
      if (sparkCtx && sparks.length) {
        sparkCtx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
        sparks = sparks.filter((sp) => sp.life > 0.04);
        for (const sp of sparks) {
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vx *= 0.94;
          sp.vy *= 0.94;
          sp.life *= 0.91;
          sparkCtx.save();
          sparkCtx.translate(sp.x, sp.y);
          sparkCtx.rotate(sp.rot);
          sparkCtx.globalAlpha = sp.life;
          sparkCtx.fillStyle = sp.color;
          const r = sp.size * sp.life;
          sparkCtx.beginPath();
          sparkCtx.moveTo(0, -r);
          sparkCtx.lineTo(r * 0.28, -r * 0.28);
          sparkCtx.lineTo(r, 0);
          sparkCtx.lineTo(r * 0.28, r * 0.28);
          sparkCtx.lineTo(0, r);
          sparkCtx.lineTo(-r * 0.28, r * 0.28);
          sparkCtx.lineTo(-r, 0);
          sparkCtx.lineTo(-r * 0.28, -r * 0.28);
          sparkCtx.closePath();
          sparkCtx.fill();
          sparkCtx.restore();
        }
      }

      // 4. Global ambient particles
      renderWorldParticles(dt, now / 1000);

      window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }

  async function boot() {
    document.getElementById("year").textContent = String(new Date().getFullYear());

    if (window.location.protocol === "file:") {
      document.querySelectorAll("a[href]").forEach((a) => {
        a.setAttribute("href", toLocalHref(a.getAttribute("href")));
      });
    } else {
      try {
        const res = await fetch("data/species-64.json");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.species) && data.species.length) {
            tribes = data.tribes || FALLBACK.tribes;
            species = data.species;
          }
        }
      } catch (_) {}
    }

    renderStage(0, false);
    renderTribeTabs();
    syncTrackTabs();
    renderIndexGrid();
    resolveHashSpecies();
    updateParallax();
  }

  initFilm();
  initStageInteractions();
  initGlobalEvents();
  initPhysicsLoop();
  boot();
})();
