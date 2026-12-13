/* Larisel: everything on the page that is not the plate. */
(() => {
  const d = document, root = d.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];

  // pages without a loader are ready at once
  if (!$("[data-loader]") && !$("[data-plate]")) root.classList.add("is-loaded");

  // ---------------------------------------------------------------- ink: words rise out of the paper
  $$("[data-ink]").forEach(el => {
    const walk = n => {
      [...n.childNodes].forEach(c => {
        if (c.nodeType === 3) {
          const frag = d.createDocumentFragment();
          c.textContent.split(/([ \t\n\r]+)/).forEach(w => {
            if (!w) return;
            if (/^[ \t\n\r]+$/.test(w)) { frag.append(w); return; }
            const s = d.createElement("span"); s.className = "w"; const i = d.createElement("span"); i.textContent = w; s.append(i); frag.append(s);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) walk(c);
      });
    };
    walk(el);
    $$(".w > span", el).forEach((s, i) => s.style.setProperty("--i", i));
  });

  // ---------------------------------------------------------------- reveal on view
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -12% 0px" });
  const watch = () => $$("[data-ink],[data-reveal]").forEach(el => io.observe(el));
  if (root.classList.contains("is-loaded")) watch(); else addEventListener("larisel:ready", watch, { once: true });

  // ---------------------------------------------------------------- videos: load near view, play in view
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src && v.dataset.src) { v.src = v.dataset.src; v.load(); }
      if (!reduce) v.play().catch(() => {});
    } else if (!v.paused) v.pause();
  }), { rootMargin: "25% 0px" });
  $$("video[data-lazy-video]").forEach(v => vio.observe(v));

  // ---------------------------------------------------------------- header: hide on the way down, return on the way up
  const hd = $("[data-hd]");
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    if (hd) { hd.classList.toggle("is-hidden", y > lastY && y > 160 && !root.classList.contains("menu-open")); hd.classList.toggle("is-scrolled", y > 40); }
    lastY = y;
    press();
  };
  addEventListener("scroll", onScroll, { passive: true });

  // ---------------------------------------------------------------- the paper press: the sheet comes down on the plate, the light changes
  const sheet = $(".is-home [data-sheet]");
  const hint = $("[data-scroll-hint]");
  function press() {
    if (!sheet) return;
    const r = sheet.getBoundingClientRect(), h = innerHeight;
    const k = Math.min(Math.max(1 - r.top / h, 0), 1);
    root.style.setProperty("--press", k.toFixed(3));
    if (hint) hint.classList.toggle("is-gone", scrollY > 30);
  }
  press();

  // dark sections switch the header to light ink
  const darks = $$("[data-dark],[data-end],.is-dark-page main");
  if (hd && darks.length) {
    const check = () => {
      const y = 36; let on = false;
      darks.forEach(s => { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) on = true; });
      hd.classList.toggle("on-dark", on);
    };
    addEventListener("scroll", check, { passive: true }); check();
  }

  // ---------------------------------------------------------------- menu: the relief wall (drawn by the page's module)
  const mb = $("[data-menu]"), mp = $("[data-menu-panel]");
  if (mb && mp) {
    const lab = $("span", mb);
    let closing = 0;
    const set = open => {
      if ((mb.getAttribute("aria-expanded") === "true") === open) return;
      mb.setAttribute("aria-expanded", open); root.classList.toggle("menu-open", open);
      lab.textContent = open ? mb.dataset.close : mb.dataset.open;
      dispatchEvent(new CustomEvent("larisel:menu", { detail: { open } }));
      clearTimeout(closing);
      if (open) { mp.hidden = false; requestAnimationFrame(() => mp.classList.add("is-open")); window.__lenis && window.__lenis.stop(); }
      else { mp.classList.remove("is-open"); window.__lenis && window.__lenis.start(); closing = setTimeout(() => { mp.hidden = true; }, 900); }
    };
    mb.addEventListener("click", () => set(mb.getAttribute("aria-expanded") !== "true"));
    addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
    $$("a", mp).forEach(a => a.addEventListener("click", () => set(false)));
  }

  // ---------------------------------------------------------------- studio index: name list drives one big screen
  $$("[data-index]").forEach(ix => {
    const rows = $$("[data-idx]", ix), scr = $$("[data-screen]", ix);
    const show = k => {
      scr.forEach((s, i) => {
        s.classList.toggle("is-on", i === k);
        const v = $("video", s);
        if (v) { if (i === k) { if (!v.src) { v.src = v.dataset.src; } v.play().catch(() => {}); } else v.pause(); }
      });
      rows.forEach((r, i) => r.classList.toggle("is-on", i === k));
    };
    rows.forEach((r, i) => { r.addEventListener("pointerenter", () => show(i)); r.addEventListener("focus", () => show(i)); });
    if (!fine) {
      const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) show(+e.target.dataset.idx); }), { rootMargin: "-45% 0px -45% 0px" });
      rows.forEach(r => o.observe(r));
    }
    rows[0] && rows[0].classList.add("is-on");
  });

  // ---------------------------------------------------------------- work list: filter + a moving preview
  const wl = $("[data-worklist]");
  if (wl) {
    const btns = $$("[data-filter]");
    const apply = c => {
      btns.forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === c));
      $$(".wl__item", wl).forEach(li => li.classList.toggle("is-out", c !== "all" && li.dataset.cat !== c));
    };
    btns.forEach(b => b.addEventListener("click", () => { apply(b.dataset.filter); history.replaceState(null, "", b.dataset.filter === "all" ? location.pathname : "#" + b.dataset.filter); }));
    const h = location.hash.slice(1); if (h && btns.some(b => b.dataset.filter === h)) apply(h);
    // one project is always open: its film plays on the stage beside the list
    const stage = $("[data-peek]"), sv = stage && $("video", stage);
    const show = r => {
      if (!r) return;
      $$(".wl__row", wl).forEach(x => x.classList.toggle("is-on", x === r));
      if (sv && sv.dataset.cur !== r.dataset.preview) {
        stage.classList.add("is-swap");
        setTimeout(() => { stage.style.setProperty("--z", r.style.getPropertyValue("--z") || "1.02"); stage.style.setProperty("--o", r.style.getPropertyValue("--o") || "50% 0"); stage.style.setProperty("--f", r.style.getPropertyValue("--f") || "none"); sv.dataset.cur = r.dataset.preview; sv.poster = r.dataset.poster; sv.src = r.dataset.preview; sv.play().catch(() => {}); stage.classList.remove("is-swap"); }, 220);
      }
    };
    const first = () => show($$(".wl__item:not(.is-out) .wl__row", wl)[0]);
    $$(".wl__row", wl).forEach(r => { r.addEventListener("pointerenter", () => show(r)); r.addEventListener("focus", () => show(r)); });
    btns.forEach(b => b.addEventListener("click", first));
    if (stage && getComputedStyle(stage).display !== "none") first();
    else $$(".wl__row", wl)[0]?.classList.add("is-on");
  }

  // ---------------------------------------------------------------- case page: the screen grows to the edges as you scroll
  const grow = $("[data-grow]");
  if (grow && !reduce) {
    const g = () => {
      const r = grow.getBoundingClientRect(), h = innerHeight;
      const k = Math.min(Math.max((h - r.top) / (h * .9), 0), 1);
      grow.style.setProperty("--g", k.toFixed(3));
    };
    addEventListener("scroll", g, { passive: true }); g();
  }

  // ---------------------------------------------------------------- small things
  $$("[data-year]").forEach(y => y.textContent = new Date().getFullYear());
  $$("[data-top]").forEach(b => b.addEventListener("click", () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })));

})();
