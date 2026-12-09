/* ============================================================
   Arnab Adhikari Portfolio — Sci-Fi Python Core Engine
   High-FPS Adaptive Canvas, Glitch Text, Interactive REPL,
   Smart Phone/Desktop Image Detection & Zero-Lag Animations
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ---------- 1. Sci-Fi Kernel Boot Preloader ---------- */
  const preloader = document.getElementById("preloader");
  const loaderStatus = document.getElementById("loader-status");
  const loaderFill = document.getElementById("loader-bar-fill");
  let preloaderClosed = false;

  const bootSteps = [
    { pct: 32, text: "import arnab_core as py_expert" },
    { pct: 68, text: "mounting flask + neural_ui..." },
    { pct: 100, text: "SYSTEM ONLINE // READY" }
  ];

  function closePreloader() {
    if (preloaderClosed || !preloader) return;
    preloaderClosed = true;
    if (loaderFill) loaderFill.style.width = "100%";
    if (loaderStatus) loaderStatus.textContent = "SYSTEM ONLINE // READY";
    setTimeout(() => {
      preloader.classList.add("done");
      setTimeout(() => {
        if (preloader.parentNode) preloader.remove();
      }, 480);
    }, 180);
  }

  if (preloader && !prefersReducedMotion) {
    bootSteps.forEach((step, idx) => {
      setTimeout(() => {
        if (preloaderClosed) return;
        if (loaderFill) loaderFill.style.width = step.pct + "%";
        if (loaderStatus) loaderStatus.textContent = step.text;
      }, idx * 240);
    });
    window.addEventListener("load", () => setTimeout(closePreloader, 680), { once: true });
    setTimeout(closePreloader, 1500);
  } else {
    closePreloader();
  }

  /* ---------- 2. Adaptive Sci-Fi Python Neural Canvas (60 FPS, Zero Lag) ---------- */
  const canvas = document.getElementById("scifi-canvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d", { alpha: true });
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let glyphs = [];
    let rafId = null;
    let isVisible = true;
    const mouse = { x: -9999, y: -9999, active: false };
    const pyTokens = ["def", ">>>", "py", "0x3", "async", "self", "λ", "True", "None", "yield"];

    function initCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const nodeCount = isMobile ? 24 : 54;
      const glyphCount = isMobile ? 10 : 22;

      particles = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        r: Math.random() * 1.8 + 1,
        gold: Math.random() > 0.72
      }));

      glyphs = Array.from({ length: glyphCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: Math.random() * 0.45 + 0.22,
        text: pyTokens[Math.floor(Math.random() * pyTokens.length)],
        alpha: Math.random() * 0.14 + 0.05,
        gold: Math.random() > 0.68
      }));
    }

    function drawFrame() {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      // Subtle falling Python bytecode glyphs
      ctx.font = "600 11px 'JetBrains Mono', monospace";
      for (let i = 0; i < glyphs.length; i++) {
        const g = glyphs[i];
        g.y += g.vy;
        if (g.y > height + 20) {
          g.y = -16;
          g.x = Math.random() * width;
          g.text = pyTokens[Math.floor(Math.random() * pyTokens.length)];
        }
        ctx.fillStyle = g.gold
          ? `rgba(255, 212, 59, ${g.alpha})`
          : `rgba(0, 240, 255, ${g.alpha})`;
        ctx.fillText(g.text, g.x, g.y);
      }

      // Neural constellation nodes + links
      const maxDist = width < 768 ? 105 : 138;
      const maxDistSq = maxDist * maxDist;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < 19600 && dSq > 1) {
            const dist = Math.sqrt(dSq);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(255, 212, 59, ${(1 - dist / 140) * 0.35})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxDistSq) {
            const alpha = (1 - Math.sqrt(dSq) / maxDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? "rgba(255, 212, 59, 0.72)" : "rgba(0, 240, 255, 0.72)";
        ctx.fill();
      }

      rafId = requestAnimationFrame(drawFrame);
    }

    initCanvas();
    drawFrame();

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initCanvas, 180);
    }, { passive: true });

    if (!isTouchDevice) {
      window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
      }, { passive: true });
      window.addEventListener("mouseleave", () => { mouse.active = false; }, { passive: true });
    }

    document.addEventListener("visibilitychange", () => {
      isVisible = !document.hidden;
      if (isVisible) {
        if (!rafId) drawFrame();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
  }

  /* ---------- 3. Custom Tactical HUD Cursor (Desktop Pointer Only) ---------- */
  const hudCursor = document.getElementById("hud-cursor");
  if (hudCursor && !isTouchDevice && !prefersReducedMotion) {
    let cx = -100, cy = -100, tx = -100, ty = -100;
    let cursorRunning = false;

    function animateCursor() {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      hudCursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
        requestAnimationFrame(animateCursor);
      } else {
        cursorRunning = false;
      }
    }

    document.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      hudCursor.classList.add("active");
      if (!cursorRunning) {
        cursorRunning = true;
        requestAnimationFrame(animateCursor);
      }
    }, { passive: true });

    document.addEventListener("mouseleave", () => hudCursor.classList.remove("active"));

    document.addEventListener("mouseover", (e) => {
      const interactive = e.target.closest("a, button, .project-img, .repl-btn, .filter-btn");
      hudCursor.classList.toggle("hovering", Boolean(interactive));
    });
  }

  /* ---------- 4. Cyber Scramble Name + Typing Role Terminal ---------- */
  const heroName = document.getElementById("hero-name");
  if (heroName && !prefersReducedMotion) {
    const finalName = heroName.dataset.text || heroName.textContent;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%λ";
    function scrambleName() {
      let iter = 0;
      heroName.classList.add("glitching");
      const timer = setInterval(() => {
        heroName.textContent = finalName
          .split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx < iter) return finalName[idx];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");
        iter += 0.65;
        if (iter >= finalName.length) {
          clearInterval(timer);
          heroName.textContent = finalName;
          heroName.classList.remove("glitching");
        }
      }, 32);
    }
    setTimeout(scrambleName, 800);
    heroName.addEventListener("mouseenter", scrambleName);
  }

  const roleTyped = document.getElementById("role-typed");
  if (roleTyped && !prefersReducedMotion) {
    const roles = [
      "Python Expert & Backend Architect",
      "Flask & SQLite Systems Engineer",
      "Automation & Security Toolsmith",
      "Full-Stack Collaborator"
    ];
    let rIdx = 0;
    let cIdx = roles[0].length;
    let deleting = false;

    function tickRole() {
      const current = roles[rIdx];
      if (!deleting) {
        cIdx++;
        roleTyped.textContent = current.slice(0, cIdx);
        if (cIdx >= current.length) {
          deleting = true;
          setTimeout(tickRole, 2000);
          return;
        }
        setTimeout(tickRole, 55);
      } else {
        cIdx--;
        roleTyped.textContent = current.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
          setTimeout(tickRole, 280);
          return;
        }
        setTimeout(tickRole, 30);
      }
    }
    setTimeout(() => { deleting = true; tickRole(); }, 2400);
  }

  /* ---------- 5. Scroll Progress, Navbar Telemetry & Back-to-Top ---------- */
  const progressBar = document.getElementById("scroll-progress");
  const scrollPct = document.getElementById("scroll-pct");
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");
  let scrollTicking = false;

  function onScrollUpdate() {
    const scrollY = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = h > 0 ? Math.min(Math.max(scrollY / h, 0), 1) : 0;

    if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
    if (scrollPct) scrollPct.textContent = String(Math.round(ratio * 100)).padStart(2, "0") + "%";
    if (navbar) navbar.classList.toggle("scrolled", scrollY > 30);
    if (backToTop) backToTop.classList.toggle("show", scrollY > 450);
    scrollTicking = false;
  }

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScrollUpdate);
    }
  }, { passive: true });
  onScrollUpdate();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 6. Mobile Nav ---------- */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  if (hamburger && navLinks) {
    const closeMenu = () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    };
    hamburger.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = hamburger.classList.toggle("open");
      navLinks.classList.toggle("open", open);
      hamburger.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) closeMenu();
    });
  }

  /* ---------- 7. Active Nav Link Highlight ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll('#nav-links a[href^="#"]');
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navAnchors.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id)
        );
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((s) => navObserver.observe(s));

  /* ---------- 8. Interactive Python REPL in About Section ---------- */
  const replOutput = document.getElementById("repl-output");
  const replBtns = document.querySelectorAll(".repl-btn");
  const totalCount = typeof PROJECTS !== "undefined" ? PROJECTS.length : 12;
  const liveCount = typeof PROJECTS !== "undefined" ? PROJECTS.filter((p) => p.demo).length : 6;
  const teamCount = typeof PROJECTS !== "undefined" ? PROJECTS.filter((p) => p.type === "team").length : 3;

  const replCommands = {
    whoami: "Arnab Adhikari :: Python Core Specialist & Backend Architect",
    python: "['Flask', 'SQLite', 'SQLAlchemy', 'Steganography', 'Automation', 'REST APIs'] -> Mastery: 98%",
    collab: "Co-building full-stack apps with Anubhab Dutta (@duttaanubhab777-code) | Status: OPEN",
    stats: `{'total_projects': ${totalCount}, 'team_builds': ${teamCount}, 'live_deployments': ${liveCount}}`
  };

  replBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      replBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const out = replCommands[btn.dataset.cmd] || "OK";
      if (replOutput) {
        replOutput.innerHTML = `<span class="out-prefix">&gt;&gt;&gt;</span> ${out}`;
      }
    });
  });

  /* ---------- 9. Sci-Fi HUD Toast Helper ---------- */
  const hudToast = document.getElementById("hud-toast");
  let toastTimer = null;
  function showToast(message) {
    if (!hudToast) return;
    hudToast.textContent = message;
    hudToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => hudToast.classList.remove("show"), 3200);
  }

  // Copy email on right-click or show quick toast feedback
  document.querySelectorAll("[data-copy]").forEach((el) => {
    el.addEventListener("click", () => {
      const val = el.dataset.copy;
      if (navigator.clipboard && val) {
        navigator.clipboard.writeText(val).then(() => {
          showToast(`[COPIED] ${val}`);
        }).catch(() => {});
      }
    });
  });

  /* ---------- 10. Render Projects with Auto Phone/Desktop Frame & Always-On Buttons ---------- */
  const teamGrid = document.getElementById("team-grid");
  const soloGrid = document.getElementById("solo-grid");

  function formatDomain(url, fallback) {
    if (!url) return fallback.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".py";
    try {
      return new URL(url).hostname;
    } catch {
      return fallback;
    }
  }

  function cardHTML(p, idx) {
    const badgeClass = p.type === "team" ? "team" : p.type === "ui" ? "ui" : "solo";
    const badgeText = p.type === "team" ? "TEAM" : p.type === "ui" ? "UI POLISH" : "SOLO";
    const creators = p.creators
      ? `<div class="creators"><i class="fas fa-users"></i> ${p.creators}</div>`
      : "";

    const hasDemo = Boolean(p.demo && p.demo.trim());
    const demoBtn = hasDemo
      ? `<a href="${p.demo}" target="_blank" rel="noopener" class="lnk-demo"><i class="fas fa-arrow-up-right-from-square"></i> Live Demo</a>`
      : `<button type="button" class="lnk-demo is-pending" data-pending-title="${p.title}"><i class="fas fa-clock"></i> Live Demo</button>`;

    const hasCode = Boolean(p.code && p.code.trim());
    const codeBtn = hasCode
      ? `<a href="${p.code}" target="_blank" rel="noopener" class="lnk-code"><i class="fab fa-github"></i> Code</a>`
      : `<button type="button" class="lnk-code" data-pending-code="${p.title}"><i class="fab fa-github"></i> Code</button>`;

    const tagsHTML = p.tech
      .map((t) => {
        const isPy = /python|flask/i.test(t);
        return `<span class="${isPy ? "tag-py" : ""}">${t}</span>`;
      })
      .join("");

    const forcedOrient = p.orientation && p.orientation !== "auto" ? p.orientation : "auto";
    const urlLabel = formatDomain(p.demo || p.code, p.title);
    const hasPython = p.tech.some((t) => /python|flask/i.test(t));

    return `
      <article class="project-card hud-panel tilt-card reveal-up"
               data-type="${p.type}"
               data-python="${hasPython}"
               data-live="${hasDemo}"
               style="transition-delay: ${Math.min(idx * 55, 280)}ms">
        <div class="hud-corners" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
        <div class="project-img"
             data-full="${p.image}"
             data-title="${p.title}"
             data-demo="${p.demo || ""}"
             data-code="${p.code || ""}"
             data-orient="${forcedOrient}">
          <div class="media-backdrop" style="background-image:url('${p.image}')"></div>
          <span class="badge-tag ${badgeClass}">${badgeText}</span>
          <span class="device-pill"><i class="fas fa-display"></i> <span>AUTO</span></span>
          <span class="zoom-hint"><i class="fas fa-expand"></i> INSPECT</span>

          <div class="device-frame">
            <div class="desktop-bar" aria-hidden="true">
              <i class="bar-dot d1"></i>
              <i class="bar-dot d2"></i>
              <i class="bar-dot d3"></i>
              <span class="bar-url">${urlLabel}</span>
            </div>
            <img src="${p.image}" alt="${p.title} preview" loading="lazy" />
          </div>

          <div class="placeholder-hud" aria-hidden="true">
            <div class="ph-icon"><i class="fab fa-python"></i></div>
            <div class="ph-title">${p.title}</div>
            <div class="ph-sub">PREVIEW MODULE // READY FOR SCREENSHOT</div>
          </div>
        </div>

        <div class="project-body">
          <h3>${p.title}</h3>
          ${creators}
          <p class="desc">${p.desc}</p>
          <div class="project-tags">${tagsHTML}</div>
          <div class="project-links">${demoBtn}${codeBtn}</div>
        </div>
      </article>`;
  }

  function bindProjectImages(container) {
    if (!container) return;
    container.querySelectorAll(".project-img").forEach((stage) => {
      const img = stage.querySelector(".device-frame img");
      const pill = stage.querySelector(".device-pill");
      const forced = stage.dataset.orient;

      function applyOrientation() {
        if (!img || !img.naturalWidth || !img.naturalHeight) return;
        const ratio = img.naturalWidth / img.naturalHeight;
        const isPhone = forced === "phone" || (forced === "auto" && ratio < 0.85);

        stage.classList.remove("is-placeholder", "is-phone", "is-desktop");
        stage.classList.add(isPhone ? "is-phone" : "is-desktop");
        stage.dataset.detected = isPhone ? "MOBILE CAPTURE" : "DESKTOP CAPTURE";

        if (pill) {
          pill.innerHTML = isPhone
            ? '<i class="fas fa-mobile-screen"></i> <span>MOBILE</span>'
            : '<i class="fas fa-desktop"></i> <span>DESKTOP</span>';
        }
      }

      function applyFallback() {
        stage.classList.remove("is-phone", "is-desktop");
        stage.classList.add("is-placeholder");
        stage.dataset.broken = "true";
        if (pill) {
          pill.innerHTML = '<i class="fas fa-cube"></i> <span>MODULE</span>';
        }
      }

      if (img) {
        img.addEventListener("load", applyOrientation);
        img.addEventListener("error", applyFallback);
        if (img.complete) {
          if (img.naturalWidth > 0) applyOrientation();
          else applyFallback();
        }
      }
    });
  }

  if (typeof PROJECTS !== "undefined") {
    const team = PROJECTS.filter((p) => p.type === "team");
    const solo = PROJECTS.filter((p) => p.type !== "team");

    if (teamGrid) {
      teamGrid.innerHTML = team.map((p, i) => cardHTML(p, i)).join("");
      bindProjectImages(teamGrid);
    }
    if (soloGrid) {
      soloGrid.innerHTML = solo.map((p, i) => cardHTML(p, i)).join("");
      bindProjectImages(soloGrid);
    }

    const statProjects = document.getElementById("stat-projects");
    const statTeam = document.getElementById("stat-team");
    const statLive = document.getElementById("stat-live");
    if (statProjects) statProjects.dataset.target = String(PROJECTS.length);
    if (statTeam) statTeam.dataset.target = String(team.length);
    if (statLive) statLive.dataset.target = String(PROJECTS.filter((p) => p.demo).length);
  }

  /* ---------- 11. Solo Project Filter Tabs ---------- */
  const filterBtns = document.querySelectorAll("#solo-filters .filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const filter = btn.dataset.filter;
      if (!soloGrid) return;
      soloGrid.querySelectorAll(".project-card").forEach((card) => {
        let show = true;
        if (filter === "python") show = card.dataset.python === "true";
        else if (filter === "live") show = card.dataset.live === "true";
        else if (filter === "ui") show = card.dataset.type === "ui";

        card.classList.toggle("hidden-card", !show);
        if (show) card.classList.add("in-view");
      });
    });
  });

  /* ---------- 12. Pending Demo/Code Button Handler ---------- */
  document.addEventListener("click", (e) => {
    const pendingDemo = e.target.closest("[data-pending-title]");
    if (pendingDemo) {
      showToast(`[DEPLOY PENDING] Live demo for "${pendingDemo.dataset.pendingTitle}" will be added soon — explore Code meanwhile!`);
      return;
    }
    const pendingCode = e.target.closest("[data-pending-code]");
    if (pendingCode) {
      showToast(`[REPO PENDING] Source link for "${pendingCode.dataset.pendingCode}" will be linked soon.`);
    }
  });

  /* ---------- 13. Enhanced Sci-Fi Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-cap");
  const lbDevice = document.getElementById("lb-device");
  const lbActions = document.getElementById("lb-actions");
  const lbClose = document.getElementById("lb-close");

  function openLightbox(stage) {
    if (!lightbox || !lbImg) return;
    if (stage.dataset.broken === "true" || stage.classList.contains("is-placeholder")) {
      showToast(`[SCREENSHOT PENDING] Add "${stage.dataset.full}" to enable full preview.`);
      return;
    }

    lbImg.src = stage.dataset.full;
    lbImg.alt = stage.dataset.title || "Project Preview";
    if (lbCap) lbCap.textContent = stage.dataset.title || "";
    if (lbDevice) lbDevice.textContent = stage.dataset.detected || "PREVIEW";

    if (lbActions) {
      const demo = stage.dataset.demo;
      const code = stage.dataset.code;
      const demoHTML = demo
        ? `<a href="${demo}" target="_blank" rel="noopener" class="lnk-demo"><i class="fas fa-arrow-up-right-from-square"></i> Live Demo</a>`
        : `<button type="button" class="lnk-demo is-pending" data-pending-title="${stage.dataset.title}"><i class="fas fa-clock"></i> Live Demo</button>`;
      const codeHTML = code
        ? `<a href="${code}" target="_blank" rel="noopener" class="lnk-code"><i class="fab fa-github"></i> View Code</a>`
        : "";
      lbActions.innerHTML = demoHTML + codeHTML;
    }

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const imgBox = e.target.closest(".project-img");
    if (imgBox) openLightbox(imgBox);
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---------- 14. Scroll Reveals, Animated Counters & Skill Meters ---------- */
  const revealEls = document.querySelectorAll(".reveal-up, .reveal-scale");
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in-view");
        obs.unobserve(en.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // Animate stat counters
  const statsContainer = document.querySelector(".about-stats");
  if (statsContainer) {
    const statObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          statsContainer.querySelectorAll("b[data-target]").forEach((el) => {
            const target = parseInt(el.dataset.target || "0", 10);
            if (prefersReducedMotion || target <= 0) {
              el.textContent = String(target);
              return;
            }
            let current = 0;
            const stepTime = Math.max(40, Math.floor(650 / target));
            const timer = setInterval(() => {
              current++;
              el.textContent = String(current);
              if (current >= target) clearInterval(timer);
            }, stepTime);
          });
          obs.unobserve(en.target);
        });
      },
      { threshold: 0.3 }
    );
    statObs.observe(statsContainer);
  }

  // Animate Python radial meter & skill bars
  const skillsSection = document.getElementById("skills");
  if (skillsSection) {
    const skillObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          skillsSection.querySelectorAll(".skill-bar span[data-width]").forEach((bar) => {
            bar.style.width = bar.dataset.width;
          });
          skillsSection.querySelectorAll(".meter-fill[data-pct]").forEach((circle) => {
            const pct = parseFloat(circle.dataset.pct || "98");
            const circumference = 314;
            circle.style.strokeDashoffset = String(circumference - (circumference * pct) / 100);
          });
          obs.unobserve(en.target);
        });
      },
      { threshold: 0.18 }
    );
    skillObs.observe(skillsSection);
  }

  /* ---------- 15. Pointer Spotlight & Subtle 3D Tilt (Desktop Only, rAF-throttled) ---------- */
  if (!isTouchDevice && !prefersReducedMotion) {
    document.querySelectorAll(".hud-panel").forEach((card) => {
      let ticking = false;
      card.addEventListener("mousemove", (e) => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty("--mx", `${x}px`);
          card.style.setProperty("--my", `${y}px`);

          if (card.classList.contains("tilt-card")) {
            const rx = ((y / rect.height) - 0.5) * -6;
            const ry = ((x / rect.width) - 0.5) * 6;
            card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
          }
          ticking = false;
        });
      }, { passive: true });

      card.addEventListener("mouseleave", () => {
        if (card.classList.contains("tilt-card")) {
          card.style.transform = "";
        }
      });
    });
  }
});
