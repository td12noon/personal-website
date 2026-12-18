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

  function tileInner(item) {
    const frag = document.createDocumentFragment();
    if (item.confidential) {
      // confidential tiles show only the brand color and a label
      const veil = el("span", "tile-veil");
      const label = el("span", "tile-veil-label");
      label.textContent = "Confidential";
      veil.append(label);
      frag.append(veil);
      return frag;
    }
    let logo;
    if (item.emoji) {
      // an emoji can stand in for a logo
      logo = el("span", "tile-emoji", { "aria-hidden": "true" });
      logo.textContent = item.emoji;
    } else {
      logo = el("img", "tile-logo", {
        src: item.logo,
        alt: "",
        loading: "lazy",
        decoding: "async",
      });
    }
    // tiles show the mark only; the name is the tile's label and tooltip
    frag.append(logo);
    return frag;
  }

  function applyTheme(node, theme) {
    node.style.setProperty("--tile-bg", theme.bg);
    node.classList.add(theme.ink === "light" ? "tile-ink-light" : "tile-ink-dark");
  }

  /* ---------- experience tiles ---------- */

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The back of the Tribe business card. The three marks are cut from the
  // real card art (images/tribe-card-back.svg) into files of their own.
  function businessCard(title) {
    const card = el("div", "bcard");
    card.innerHTML =
      '<img class="bcard-wordmark" alt="Tribe AI" src="images/tribe-card-wordmark.svg">' +
      '<img class="bcard-mark" alt="" src="images/tribe-card-mark.svg">' +
      '<img class="bcard-name" alt="Trevor Noon" src="images/tribe-card-name.svg">' +
      '<span class="bcard-title"></span><span class="bcard-site">tribe.ai</span>';
    card.querySelector(".bcard-title").textContent = title;
    return card;
  }

  function rolesList(roles) {
    const list = el("ol", "roles");
    roles.forEach((role) => {
      const li = el("li");
      const head = el("div", "role-head");
      const title = el("span", "role-title");
      title.textContent = role.title;
      const dates = el("span", "role-dates");
      dates.textContent = role.dates;
      head.append(title, dates);
      const text = el("p");
      text.textContent = role.text;
      li.append(head, text);
      list.append(li);
    });
    return list;
  }

  /* A tile is the front of a card. A click turns it over and opens the back. */

  const turn = el("dialog", "turn-dialog", { "aria-labelledby": "turn-title" });
  turn.innerHTML =
    '<div class="turn-card"><div class="turn-face turn-front" aria-hidden="true"></div>' +
    '<div class="turn-face turn-back"><div class="turn-sheet"></div></div></div>';
  const turnCard = turn.querySelector(".turn-card");
  const turnFront = turn.querySelector(".turn-front");
  const turnBack = turn.querySelector(".turn-back");
  const turnSheet = turn.querySelector(".turn-sheet");
  const turnClose = el("button", "turn-close", { type: "button", "aria-label": "Close" });
  turnClose.textContent = "\u00d7";
  turn.append(turnClose);
  // shown only when the card is taller than the screen
  const turnMore = el("button", "turn-more", { type: "button" });
  turnMore.innerHTML =
    'More <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 6l5 5 5-5" ' +
    'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  turnMore.hidden = true;
  turnBack.append(turnMore);
  function updateMore() {
    const more = turnSheet.scrollHeight - turnSheet.scrollTop - turnSheet.clientHeight > 12;
    turnMore.hidden = !more;
    turnBack.classList.toggle("has-more", more);
  }
  turnSheet.addEventListener("scroll", updateMore, { passive: true });
  window.addEventListener("resize", () => turn.open && updateMore());
  turnMore.addEventListener("click", () => {
    turnSheet.scrollBy({ top: turnSheet.clientHeight * 0.7, behavior: reduceMotion ? "auto" : "smooth" });
    turnSheet.focus({ preventScroll: true });
  });
  document.body.append(turn);
  let turnTile = null;
  let turnFrames = null;

  function openTurn(tile, item) {
    turnTile = tile;
    const light = item.theme.ink === "light";
    turnCard.style.setProperty("--tile-bg", item.theme.bg);
    turnCard.classList.toggle("tile-ink-light", light);
    turnCard.classList.toggle("tile-ink-dark", !light);
    turnSheet.classList.toggle("is-paper", Boolean(item.businessCard));

    const body = el("div", "turn-body");
    const heading = el("h3", "", { id: "turn-title" });
    heading.textContent = item.title;
    if (item.businessCard) {
      // the card art already shows the name and title
      heading.hidden = true;
      body.append(heading, rolesList(item.roles));
      turnSheet.replaceChildren(businessCard(item.roles[0].title), el("div", "turn-rule"), body);
    } else {
      const logo = el("img", "turn-logo", { src: item.logo, alt: "" });
      body.append(logo, heading);
      if (item.description) {
        const text = el("p");
        // descriptions are trusted site content from data.js and may contain links
        text.innerHTML = item.description;
        body.append(text);
      }
      if (item.roles) body.append(rolesList(item.roles));
      turnSheet.replaceChildren(body);
    }

    turn.showModal();
    turnSheet.scrollTop = 0;
    updateMore();
    const t = tile.getBoundingClientRect();
    const c = turnCard.getBoundingClientRect();

    // front: a copy of the tile at its real size, pinned to the top of the card
    turnFront.replaceChildren(...[...tile.children].map((n) => n.cloneNode(true)));
    turnFront.classList.toggle("tile-wide", tile.classList.contains("tile-wide"));
    turnFront.style.width = t.width + "px";
    turnFront.style.height = t.height + "px";
    turnFront.style.left = (c.width - t.width) / 2 + "px";

    // back: starts at the tile's width, cut to the tile's height, then opens
    const scale = t.width / c.width;
    const cut = Math.max(0, c.height - t.height / scale);
    const dx = t.left + t.width / 2 - (c.left + c.width / 2);
    const dy = t.top - c.top;
    turnFrames = {
      card: [
        { transform: `translate(${dx}px, ${dy}px) perspective(1600px) rotateY(-180deg)` },
        { transform: "translate(0px, 0px) perspective(1600px) rotateY(0deg)" },
      ],
      back: [{ transform: `scale(${scale})` }, { transform: "scale(1)" }],
      sheet: [
        { clipPath: `inset(0px 0px ${cut}px 0px round 18px)` },
        { clipPath: "inset(0px 0px 0px 0px round 18px)" },
      ],
    };
    tile.classList.add("is-away");
    const opts = { duration: reduceMotion ? 1 : 720, easing: "cubic-bezier(0.5, 0, 0.2, 1)" };
    turnCard.animate(turnFrames.card, opts);
    turnBack.animate(turnFrames.back, opts);
    turnSheet.animate(turnFrames.sheet, opts);
  }

  // closing plays the same turn backwards
  function closeTurn() {
    if (!turn.open || turn.classList.contains("is-closing")) return;
    turn.classList.add("is-closing");
    const opts = {
      duration: reduceMotion ? 1 : 440,
      easing: "cubic-bezier(0.5, 0, 0.3, 1)",
      direction: "reverse",
    };
    turnBack.animate(turnFrames.back, opts);
    turnSheet.animate(turnFrames.sheet, opts);
    turnCard.animate(turnFrames.card, opts).onfinish = () => {
      turn.close();
      turn.classList.remove("is-closing");
      if (turnTile) {
        turnTile.classList.remove("is-away");
        turnTile.focus({ preventScroll: true });
      }
    };
  }

  turnClose.addEventListener("click", closeTurn);
  // ESC
  turn.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeTurn();
  });
  // a click on the backdrop (the dialog element itself)
  turn.addEventListener("click", (e) => {
    if (e.target === turn) closeTurn();
  });

  const expGrid = document.getElementById("experience-grid");
  if (expGrid) {
    data.experience.filter((item) => !item.hidden).forEach((item) => {
      const tile = el("button", "tile", { type: "button" });
      applyTheme(tile, item.theme);
      if (item.wide) tile.classList.add("tile-wide");
      tile.setAttribute("aria-haspopup", "dialog");
      // logo only: the title is the label and the tooltip
      tile.setAttribute("aria-label", item.title);
      tile.setAttribute("title", item.title);
      tile.append(tileInner(item));
      tile.addEventListener("click", () => openTurn(tile, item));
      expGrid.append(tile);
    });
  }

  /* ---------- link tiles ---------- */

  const linksGrid = document.getElementById("links-grid");
  if (linksGrid) {
    data.links.forEach((item) => {
      const tile = el("a", "tile", { href: item.href, target: "_blank", rel: "noopener" });
      applyTheme(tile, item.theme);
      // logo only: the name stays as a label and a tooltip
      tile.setAttribute("aria-label", `${item.name}: ${item.tagline}`);
      tile.setAttribute("title", item.name);
      if (item.emoji) tile.classList.add("tile-has-emoji");
      tile.append(tileInner(item));
      linksGrid.append(tile);
    });
  }

  /* ---------- shelves (projects + interests) ---------- */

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
      const label = item.alt || item.title || "";
      if (item.emoji || item.logo) {
        // a tile face like the experience tiles: one mark on a flat color
        frame.classList.add("shelf-mark");
        if (item.theme) frame.style.setProperty("--tile-bg", item.theme.bg);
        if (item.emoji) {
          const mark = el("span", "mark-emoji", { "aria-hidden": "true" });
          mark.textContent = item.emoji;
          frame.append(mark);
        } else {
          frame.append(el("img", "mark-logo", { src: item.logo, alt: "", loading: "lazy", decoding: "async" }));
        }
      } else {
        frame.append(el("img", "", {
          src: item.image,
          alt: label,
          loading: "lazy",
          decoding: "async",
          width: "600",
          height: "600",
        }));
      }
      // a card with no caption keeps its name as a label and a tooltip
      if (item.href && !item.title) {
        card.setAttribute("aria-label", label);
        card.setAttribute("title", label);
      }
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

  buildShelf("projects-shelf", data.projects);
  buildShelf("interests-shelf", data.interests);

  /* ---------- scroll-reveal ---------- */

  const revealables = document.querySelectorAll(
    ".tile, .shelf-item, .section-head, .hero > *"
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

  const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
  const sections = navLinks
    .map((a) => document.getElementById(a.hash.slice(1)))
    .filter(Boolean);
  if (sections.length) {
    const setCurrent = (id) =>
      navLinks.forEach((a) =>
        a.hash.slice(1) === id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")
      );
    // The current section is the last one whose top is above a line 35% down
    // the window. At the bottom of the page the last section wins, because a
    // short last section can never reach that line.
    const spy = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = sections[0];
      if (atBottom) current = sections[sections.length - 1];
      else {
        const line = window.innerHeight * 0.35;
        sections.forEach((sec) => {
          if (sec.getBoundingClientRect().top <= line) current = sec;
        });
      }
      setCurrent(current.id);
    };
    // A click on a nav link wins until the visitor scrolls by hand again.
    let clicked = false;
    let ticking = false;
    const release = () => { clicked = false; };
    navLinks.forEach((a) =>
      a.addEventListener("click", () => {
        clicked = true;
        setCurrent(a.hash.slice(1));
      })
    );
    ["wheel", "touchmove", "keydown"].forEach((type) =>
      window.addEventListener(type, release, { passive: true })
    );
    window.addEventListener(
      "scroll",
      () => {
        if (clicked || ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          if (!clicked) spy();
        });
      },
      { passive: true }
    );
    window.addEventListener("resize", () => { if (!clicked) spy(); });
    spy();
  }

  /* ---------- footer: the local time in Durham ---------- */

  const clock = document.getElementById("local-time");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "America/New_York",
    });
    const tick = () => { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 30000);
  }
})();
