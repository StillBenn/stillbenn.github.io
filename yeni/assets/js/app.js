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
          c.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.append(w); return; }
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

  // ---------------------------------------------------------------- menu (small screens)
  const mb = $("[data-menu]"), mp = $("[data-menu-panel]");
  if (mb && mp) {
    const set = open => {
      mb.setAttribute("aria-expanded", open); root.classList.toggle("menu-open", open);
      if (open) { mp.hidden = false; requestAnimationFrame(() => mp.classList.add("is-open")); }
      else { mp.classList.remove("is-open"); setTimeout(() => { if (!mp.classList.contains("is-open")) mp.hidden = true; }, 700); }
    };
    mb.addEventListener("click", () => set(mb.getAttribute("aria-expanded") !== "true"));
    addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
    $$("a", mp).forEach(a => a.addEventListener("click", () => set(false)));
  }

  // ---------------------------------------------------------------- copy the address
  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch (_) { return; }
    const t = b.textContent; b.textContent = b.dataset.done; b.classList.add("is-done");
    setTimeout(() => { b.textContent = t; b.classList.remove("is-done"); }, 1800);
  }));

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
    const peek = $("[data-peek]"), pv = peek && $("video", peek);
    if (peek && fine) {
      let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
      const loop = () => { x += (tx - x) * .14; y += (ty - y) * .14; peek.style.transform = `translate3d(${x}px,${y}px,0)`; raf = requestAnimationFrame(loop); };
      $$(".wl__row", wl).forEach(r => {
        r.addEventListener("pointerenter", () => {
          if (pv.dataset.cur !== r.dataset.preview) { pv.dataset.cur = r.dataset.preview; pv.poster = r.dataset.poster; pv.src = r.dataset.preview; pv.play().catch(() => {}); }
          peek.classList.add("is-on"); if (!raf) loop();
        });
        r.addEventListener("pointerleave", () => peek.classList.remove("is-on"));
      });
      addEventListener("pointermove", e => { tx = e.clientX + 28; ty = e.clientY - 120; }, { passive: true });
    }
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

  // ---------------------------------------------------------------- brief form -> mail
  const br = $("[data-brief]");
  if (br) {
    // the stone behind the form closes as the brief fills in: tell it how complete the brief is
    const fill = (sent) => {
      const parts = [$$('.chips [aria-pressed="true"]', br).length > 0, ...$$("input, textarea", br).map(x => x.value.trim().length > 1)];
      dispatchEvent(new CustomEvent("larisel:brief", { detail: { p: parts.filter(Boolean).length / parts.length, sent: !!sent } }));
    };
    $$(".chips button", br).forEach(b => b.addEventListener("click", () => { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); fill(); }));
    br.addEventListener("input", () => fill());
    const doneEl = $("[data-brief-done]", br);
    // fallback when no mail app opens: the brief goes to the clipboard
    $("[data-brief-copy]", br)?.addEventListener("click", e => {
      const b = e.currentTarget, label = b.textContent;
      navigator.clipboard?.writeText(`${br.dataset.subject}\n\n${br.dataset.body || ""}`).then(() => { b.textContent = b.dataset.done; setTimeout(() => b.textContent = label, 1800); });
    });
    $("[data-brief-again]", br)?.addEventListener("click", () => { br.classList.remove("is-done"); doneEl.hidden = true; fill(); });
    br.addEventListener("submit", e => {
      fill(true);
      // the brief becomes the confirmation; the stone behind it closes and its letter lights
      br.classList.add("is-done"); doneEl.hidden = false;
      e.preventDefault();
      const f = new FormData(br);
      const need = $$('.chips [aria-pressed="true"]', br).map(b => b.textContent).join(", ");
      const body = [need && `${br.dataset.need}: ${need}`, f.get("name") && `${f.get("name")}`, f.get("company") && `${f.get("company")}`, "", f.get("msg") || ""].filter(x => x !== false && x !== null).join("\n");
      br.dataset.body = body;
      location.href = `mailto:${br.dataset.to}?subject=${encodeURIComponent(br.dataset.subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  // ---------------------------------------------------------------- small things
  $$("[data-year]").forEach(y => y.textContent = new Date().getFullYear());
  $$("[data-top]").forEach(b => b.addEventListener("click", () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })));

  // ---------------------------------------------------------------- cursor: a small ring that names what it is over
  const cur = $("[data-cursor-el]");
  if (cur && fine && !reduce) {
    const lab = $("span", cur);
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    root.classList.add("has-cursor");
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; cur.classList.add("is-on"); }, { passive: true });
    d.addEventListener("pointerleave", () => cur.classList.remove("is-on"));
    const loop = () => { x += (tx - x) * .2; y += (ty - y) * .2; cur.style.transform = `translate3d(${x}px,${y}px,0)`; requestAnimationFrame(loop); };
    loop();
    d.addEventListener("pointerover", e => {
      const t = e.target.closest("[data-cursor],a,button,[data-hover]");
      cur.classList.toggle("is-label", !!(t && t.dataset.cursor));
      cur.classList.toggle("is-link", !!t && !(t && t.dataset.cursor));
      lab.textContent = t && t.dataset.cursor ? t.dataset.cursor : "";
    });
  }

  // ---------------------------------------------------------------- contact: something silver moves under the paper
  const fish = $("[data-fish]");
  if (fish && !reduce) {
    let t = 0;
    const loop = () => {
      t += 1 / 60;
      const w = innerWidth, h = fish.parentElement.offsetHeight;
      const p = (t % 26) / 26;                                  // one slow crossing every 26 s
      const x = -0.25 * w + p * 1.5 * w, y = h * (.62 + Math.sin(p * Math.PI * 2) * .06);
      const a = Math.cos(p * Math.PI * 2) * .06;
      fish.style.transform = `translate3d(${x}px,${y}px,0) rotate(${a}rad)`;
      fish.style.setProperty("--tail", Math.sin(t * 3.1).toFixed(3));
      requestAnimationFrame(loop);
    };
    loop();
  }

  // ---------------------------------------------------------------- prefetch the next project while the reader is still here
  const nx = $(".next");
  if (nx && HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) {
    const s = d.createElement("script"); s.type = "speculationrules";
    s.textContent = JSON.stringify({ prerender: [{ source: "list", urls: [nx.getAttribute("href")] }] });
    d.head.append(s);
  } else if (nx) {
    const l = d.createElement("link"); l.rel = "prefetch"; l.href = nx.getAttribute("href"); d.head.append(l);
  }
})();
