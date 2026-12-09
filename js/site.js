/* Renders the site from window.SITE_DATA and wires up interactions.
   Content lives in js/data.js — this file rarely needs editing. */
(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  /* ---------- helpers ---------- */

  function el(tag, className, attrs) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (attrs) for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  }

  function applyTheme(node, theme) {
    node.style.setProperty("--tile-bg", theme.bg);
    node.classList.add(theme.ink === "light" ? "tile-ink-light" : "tile-ink-dark");
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- experience: featured cards + an "Earlier" list ---------- */

  const dialog = document.getElementById("experience-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogBody = document.getElementById("dialog-body");

  function openDialog(item) {
    dialogTitle.textContent = item.title;
    // descriptions are trusted site content from data.js and may contain links
    dialogBody.innerHTML = item.description;
    dialog.showModal();
  }

  const shown = data.experience.filter((item) => !item.hidden);

  // Harvard's card: the Big Dipper, plus a bell curve for the statistics half
  const HARVARD_SKY =
    '<svg viewBox="0 0 160 64">' +
    '<polyline class="sky-line" points="6,18 26,12 42,17 57,25 63,45 89,50 95,28 57,25" />' +
    '<circle cx="6" cy="18" r="2.2"/><circle cx="26" cy="12" r="2.4"/><circle cx="29" cy="7" r="1"/>' +
    '<circle cx="42" cy="17" r="2.5"/><circle cx="57" cy="25" r="1.8"/><circle cx="63" cy="45" r="2.2"/>' +
    '<circle cx="89" cy="50" r="2.4"/><circle cx="95" cy="28" r="2.6"/>' +
    '<path class="sky-curve" d="M112 56 C124 56 126 22 136 22 C146 22 148 56 160 56" />' +
    '<line class="sky-line" x1="136" y1="22" x2="136" y2="56" />' +
    "</svg>";

  function cardText(item) {
    const text = el("span", "tile-text");
    const name = el("span", "tile-name");
    name.textContent = item.company;
    const role = el("span", "tile-role");
    role.textContent = item.role;
    text.append(name, role);
    return text;
  }

  function cardLead(item) {
    if (item.stat) {
      const stat = el("span", "feature-stat");
      const v = el("span", "feature-stat-value");
      v.textContent = item.stat.value;
      const l = el("span", "feature-stat-label");
      l.textContent = item.stat.label;
      stat.append(v, l);
      return stat;
    }
    if (item.note) {
      const note = el("span", "feature-note");
      note.textContent = item.note;
      return note;
    }
    const sky = el("span", "feature-constellation", { "aria-hidden": "true" });
    sky.innerHTML = HARVARD_SKY;
    return sky;
  }

  // the current role: a bigger card with a "Now" list. It holds links, so it
  // is not itself a button; "The full story" opens the dialog instead.
  function currentCard(item) {
    const card = el("article", "tile feature-card feature-current", { "aria-label": item.title });
    applyTheme(card, item.theme);
    const top = el("span", "feature-top");
    top.append(el("img", "tile-logo", { src: item.logo, alt: "", decoding: "async" }));
    const badge = el("span", "now-badge");
    badge.textContent = "Now";
    top.append(badge);
    card.append(top, cardLead(item), cardText(item));
    if (item.now) {
      const list = el("dl", "now-list");
      item.now.items.forEach((n) => {
        const row = el("div", "now-row");
        const dt = el("dt");
        dt.textContent = n.label;
        const dd = el("dd");
        dd.innerHTML = n.text; // trusted content from data.js (may contain a link)
        row.append(dt, dd);
        list.append(row);
      });
      card.append(list);
    }
    const foot = el("span", "feature-foot");
    const more = el("button", "feature-more", { type: "button", "aria-haspopup": "dialog" });
    more.textContent = "The full story →";
    more.addEventListener("click", () => openDialog(item));
    foot.append(more);
    if (item.now && item.now.updated) {
      const upd = el("span", "now-updated");
      upd.textContent = `Updated ${item.now.updated}`;
      foot.append(upd);
    }
    card.append(foot);
    return card;
  }

  const featured = document.getElementById("experience-featured");
  if (featured) {
    shown.filter((item) => item.featured).forEach((item) => {
      if (item.current) {
        featured.append(currentCard(item));
        return;
      }
      const card = el("button", "tile feature-card", { type: "button" });
      applyTheme(card, item.theme);
      card.setAttribute("aria-haspopup", "dialog");
      card.setAttribute("aria-label", item.title);
      card.addEventListener("click", () => openDialog(item));
      if (item.confidential) {
        // confidential cards show only the brand color and a label
        const veil = el("span", "tile-veil");
        const label = el("span", "tile-veil-label");
        label.textContent = "Confidential";
        veil.append(label);
        card.append(veil);
      } else {
        card.append(
          el("img", "tile-logo", { src: item.logo, alt: "", loading: "lazy", decoding: "async" }),
          cardLead(item),
          cardText(item)
        );
      }
      featured.append(card);
    });
  }

  const earlier = document.getElementById("experience-earlier");
  if (earlier) {
    shown.filter((item) => !item.featured).forEach((item) => {
      const li = el("li");
      const row = el("button", "row", { type: "button", "aria-haspopup": "dialog", "aria-label": item.title });
      const chip = el("span", "row-chip");
      chip.style.setProperty("--tile-bg", item.theme.bg);
      chip.append(el("img", "", { src: item.logo, alt: "", loading: "lazy", decoding: "async" }));
      const text = el("span", "row-text");
      const name = el("span", "row-title");
      name.textContent = item.company;
      const role = el("span", "row-sub");
      role.textContent = item.role;
      text.append(name, role);
      row.append(chip, text);
      if (item.stat) {
        const stat = el("span", "row-stat");
        const v = el("strong");
        v.textContent = item.stat.value;
        stat.append(v, " " + item.stat.label);
        row.append(stat);
      }
      row.append(el("span", "row-arrow", { "aria-hidden": "true" }));
      row.lastChild.textContent = "→";
      row.addEventListener("click", () => openDialog(item));
      li.append(row);
      earlier.append(li);
    });
  }

  if (dialog) {
    // close when the backdrop (the dialog element itself) is clicked
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  }

  /* ---------- projects: build cards with looping clips + publications ---------- */

  const linkAttrs = (href) =>
    // other sites open in a new tab; our own project pages open in place
    /^https?:\/\//.test(href) ? { href, target: "_blank", rel: "noopener" } : { href };

  const clips = [];
  const projectGrid = document.getElementById("projects-grid");
  if (projectGrid) {
    data.projects.forEach((p) => {
      const card = el("a", "project-card", linkAttrs(p.href));
      const media = el("span", "project-media");
      if (p.video) {
        // the clip loads only when it scrolls near the viewport (see below)
        const video = el("video", "", { poster: p.poster || p.image, preload: "none", "aria-hidden": "true" });
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        video.dataset.src = p.video;
        media.append(video);
        clips.push(video);
      } else if (p.logo) {
        // publications: the publisher's logo on its brand color
        media.classList.add("project-media-logo");
        applyTheme(media, p.theme);
        media.append(el("img", "", { src: p.logo, alt: "", loading: "lazy", decoding: "async" }));
        const tag = el("span", "project-tag");
        tag.textContent = "Guide";
        media.append(tag);
      } else {
        media.append(el("img", "", { src: p.image, alt: "", loading: "lazy", decoding: "async" }));
      }
      const body = el("span", "project-body");
      const t = el("span", "project-title");
      t.textContent = p.title;
      const sub = el("span", "project-sub");
      sub.textContent = p.subtitle || "";
      body.append(t, sub);
      card.append(media, body);
      projectGrid.append(card);
    });
  }

  // play clips only while on screen; with reduced motion they stay on the poster
  if (clips.length && !reduceMotion && "IntersectionObserver" in window) {
    const clipIO = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target: v, isIntersecting }) => {
          if (isIntersecting) {
            if (!v.src) v.src = v.dataset.src;
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { rootMargin: "120px 0px", threshold: 0.2 }
    );
    clips.forEach((v) => clipIO.observe(v));
  }

  /* ---------- links (sidebar + footer) ---------- */

  document.querySelectorAll("[data-links]").forEach((list) => {
    const side = list.dataset.links === "side";
    data.links
      .filter((item) => !(side && item.footerOnly))
      .forEach((item) => {
        const li = el("li");
        const a = el("a", "", { href: item.href, target: "_blank", rel: "noopener" });
        a.textContent = item.name + " ";
        const arrow = el("span", "", { "aria-hidden": "true" });
        arrow.textContent = "↗";
        a.append(arrow);
        li.append(a);
        list.append(li);
      });
  });

  /* ---------- local time in Durham (Eastern) ---------- */

  const clocks = document.querySelectorAll("[data-clock]");
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "America/New_York",
    });
    const tick = () => {
      const t = ` · ${fmt.format(new Date())} ET`;
      clocks.forEach((c) => (c.textContent = t));
    };
    tick();
    setInterval(tick, 30 * 1000);
  }

  /* ---------- starfield behind the hero ---------- */

  const starfield = document.querySelector(".starfield");
  if (starfield) {
    // a fixed seed so the sky is the same on every visit
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 100 60");
    svg.setAttribute("preserveAspectRatio", "xMaxYMin slice");
    for (let i = 0; i < 46; i++) {
      const c = document.createElementNS(NS, "circle");
      // denser toward the top right, thinning out toward the headline
      const x = 30 + Math.pow(rand(), 0.6) * 70;
      const y = Math.pow(rand(), 1.4) * 60;
      c.setAttribute("cx", x.toFixed(2));
      c.setAttribute("cy", y.toFixed(2));
      c.setAttribute("r", (0.12 + rand() * 0.28).toFixed(2));
      if (i % 5 === 0) {
        c.setAttribute("class", "twinkle");
        c.style.animationDelay = `${(rand() * 6).toFixed(2)}s`;
      }
      svg.append(c);
    }
    starfield.append(svg);
  }

  /* ---------- shelf (interests) ---------- */

  function buildShelf(containerId, items) {
    const shelf = document.getElementById(containerId);
    if (!shelf) return;
    const track = shelf.querySelector(".shelf-track");

    items.forEach((item) => {
      // other sites open in a new tab; our own project pages open in place
      const external = /^https?:\/\//.test(item.href || "");
      const card = item.href
        ? el("a", "shelf-item", external
            ? { href: item.href, target: "_blank", rel: "noopener" }
            : { href: item.href })
        : el("div", "shelf-item");
      const frame = el("span", "shelf-frame");
      const img = el("img", "", {
        src: item.image,
        alt: item.alt || item.title || "",
        loading: "lazy",
        decoding: "async",
        width: "600",
        height: "600",
      });
      if (item.href && !item.title) card.setAttribute("aria-label", item.alt || "");
      frame.append(img);
      card.append(frame);
      if (item.title) {
        const cap = el("span", "shelf-caption");
        const t = el("span", "shelf-title");
        t.textContent = item.title;
        cap.append(t);
        if (item.subtitle) {
          const s = el("span", "shelf-subtitle");
          s.textContent = item.subtitle;
          cap.append(s);
        }
        card.append(cap);
      }
      track.append(card);
    });

    const prev = shelf.querySelector(".shelf-btn-prev");
    const next = shelf.querySelector(".shelf-btn-next");
    // page by whole cards so the arrows always land on a card edge
    const unit = () =>
      track.children.length > 1
        ? track.children[1].offsetLeft - track.children[0].offsetLeft
        : 240;
    const step = () => unit() * Math.max(1, Math.floor((track.clientWidth * 0.9) / unit()));
    const page = (dir) => {
      const target = Math.round((track.scrollLeft + dir * step()) / unit()) * unit();
      track.scrollTo({ left: target, behavior: "smooth" });
    };
    prev.addEventListener("click", () => page(-1));
    next.addEventListener("click", () => page(1));

    function updateButtons() {
      const max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft <= 10;
      next.disabled = track.scrollLeft >= max - 10;
    }
    updateButtons();
    track.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
  }

  buildShelf("interests-shelf", data.interests);

  /* ---------- scroll-reveal ---------- */

  const revealables = document.querySelectorAll(
    ".tile, .row-list > li, .project-card, .shelf-item, .section-head, .hero > :not(.starfield)"
  );
  // stagger by position within each container so items reveal left to right
  const siblingCounts = new Map();
  revealables.forEach((node) => {
    const parent = node.parentElement;
    const i = siblingCounts.get(parent) || 0;
    siblingCounts.set(parent, i + 1);
    node.classList.add("reveal");
    node.style.setProperty("--reveal-delay", `${Math.min(i % 8, 5) * 60}ms`);
  });
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealables.forEach((n) => n.classList.add("in-view"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    revealables.forEach((n) => io.observe(n));
  }

  /* ---------- easter egg: click the headshot ---------- */

  const avatarBtn = document.querySelector(".avatar-btn");
  if (avatarBtn) {
    let running = false;
    avatarBtn.addEventListener("click", () => {
      const toast = el("div", "bills-toast");
      toast.textContent = "🏈 Go Bills!";
      document.body.append(toast);
      setTimeout(() => toast.remove(), 2200);

      if (running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      running = true;
      avatarBtn.classList.add("avatar-hyped");

      const canvas = document.createElement("canvas");
      canvas.className = "confetti-canvas";
      document.body.append(canvas);
      const ctx = canvas.getContext("2d");
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      ctx.scale(dpr, dpr);

      const rect = avatarBtn.getBoundingClientRect();
      const ox = rect.left + rect.width / 2;
      const oy = rect.top + rect.height / 2;
      const COLORS = ["#00338D", "#C60C30", "#FFFFFF", "#7A9BD4"]; // Bills palette
      const parts = Array.from({ length: 150 }, (_, i) => {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const speed = 4 + Math.random() * 8;
        return {
          x: ox, y: oy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          size: 5 + Math.random() * 6,
          color: COLORS[i % COLORS.length],
          ball: i % 24 === 0, // every so often, a football
        };
      });

      const started = performance.now();
      const DURATION = 2400;
      (function tick(now) {
        const t = (now || performance.now()) - started;
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        ctx.globalAlpha = Math.max(0, 1 - Math.max(0, t - 1600) / (DURATION - 1600));
        parts.forEach((p) => {
          p.vy += 0.22; // gravity
          p.vx *= 0.992;
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vr;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          if (p.ball) {
            ctx.font = "22px serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("🏈", 0, 0);
          } else {
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          }
          ctx.restore();
        });
        ctx.globalAlpha = 1;
        if (t < DURATION) {
          requestAnimationFrame(tick);
        } else {
          canvas.remove();
          avatarBtn.classList.remove("avatar-hyped");
          running = false;
        }
      })();
    });
  }

  /* ---------- theme picker (light / dark, defaults to the OS) ---------- */

  // The inline script in <head> applies a saved choice before first paint;
  // this wires the picker and keeps the browser chrome color in sync.
  // With nothing saved the site follows the OS, and the picker shows whichever
  // theme the OS is using. Picking the OS's own theme clears the saved choice,
  // so the site goes back to following the OS.
  const picker = document.querySelector(".theme-picker");
  if (picker) {
    const root = document.documentElement;
    const CHROME = { light: "#F6F5F1", dark: "#0F1014" }; // match --bg
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    const osDark = window.matchMedia("(prefers-color-scheme: dark)");
    const osTheme = () => (osDark.matches ? "dark" : "light");

    function setColorScheme(choice) {
      if (choice === "light" || choice === "dark") root.dataset.theme = choice;
      else delete root.dataset.theme;
      metas.forEach((m) => {
        const osScheme = m.media.includes("dark") ? "dark" : "light";
        m.content = CHROME[root.dataset.theme || osScheme];
      });
    }

    const syncPicker = () => {
      picker.querySelector(`input[value="${root.dataset.theme || osTheme()}"]`).checked = true;
    };

    let saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch (e) {}
    setColorScheme(saved);
    syncPicker();
    // keep the highlight right if the OS flips (e.g. auto dark mode at sunset)
    osDark.addEventListener("change", syncPicker);

    picker.addEventListener("change", (e) => {
      const choice = e.target.value === osTheme() ? null : e.target.value;
      try {
        if (choice) localStorage.setItem("theme", choice);
        else localStorage.removeItem("theme");
      } catch (err) {}
      const apply = () => setColorScheme(choice);
      // a soft cross-fade where supported; instant otherwise
      if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.startViewTransition(apply);
      } else {
        apply();
      }
    });
  }

  /* ---------- scrollspy nav ---------- */

  const navLinks = document.querySelectorAll(".site-nav a[href^='#']");
  const sections = [...navLinks]
    .map((a) => document.getElementById(a.hash.slice(1)))
    .filter(Boolean);
  if (sections.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((a) =>
            a.hash.slice(1) === entry.target.id
              ? a.setAttribute("aria-current", "true")
              : a.removeAttribute("aria-current")
          );
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }
})();
