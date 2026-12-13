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

  // ---------------------------------------------------------------- brief: one sentence with blanks -> mail
  const br = $("[data-brief]");
  if (br) {
    const blanks = $$(".say__in", br), pick = $("[data-pick]", br), list = $("[data-list]", br);
    const opts = $$("[role=option]", list);
    let need = "";
    // the stone behind the sentence closes as the blanks fill: tell it how complete the brief is
    const fill = sent => {
      const parts = [need !== "", ...blanks.map(x => x.textContent.trim().length > 1)];
      dispatchEvent(new CustomEvent("larisel:brief", { detail: { p: parts.filter(Boolean).length / parts.length, sent: !!sent } }));
    };
    blanks.forEach((b, i) => {
      b.addEventListener("input", () => { if (!b.textContent.trim()) b.textContent = ""; fill(); });
      // plain text only, and Enter moves on rather than breaking the line
      b.addEventListener("paste", e => { e.preventDefault(); d.execCommand("insertText", false, (e.clipboardData.getData("text/plain") || "").replace(/\s+/g, " ")); });
      b.addEventListener("keydown", e => {
        if (e.key !== "Enter") return;
        e.preventDefault();
        const order = [...$$(".say__in, [data-pick]", br)], k = order.indexOf(b);
        (order[k + 1] || $("[type=submit]", br)).focus();
      });
    });
    const label = $("span", pick);
    pick.classList.add("is-empty");
    const open = on => {
      pick.setAttribute("aria-expanded", on); list.hidden = !on; br.classList.toggle("is-picking", on);
      if (on) (opts.find(o => o.getAttribute("aria-selected") === "true") || opts[0]).focus();
    };
    pick.addEventListener("click", () => open(list.hidden));
    opts.forEach((o, i) => {
      o.addEventListener("click", () => {
        need = o.dataset.v; label.textContent = need; pick.classList.remove("is-empty");
        opts.forEach(x => x.setAttribute("aria-selected", x === o));
        open(false); pick.focus(); fill();
      });
      o.addEventListener("keydown", e => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); opts[(i + (e.key === "ArrowDown" ? 1 : opts.length - 1)) % opts.length].focus(); }
        if (e.key === "Escape") { open(false); pick.focus(); }
      });
    });
    d.addEventListener("pointerdown", e => { if (!list.hidden && !e.target.closest(".say__need")) open(false); });
    const doneEl = $("[data-brief-done]", br);
    // the e-mail is the sentence itself, as the visitor wrote it
    const sentence = () => {
      const c = $("[data-say]", br).cloneNode(true);
      $$(".say__list", c).forEach(x => x.remove()); $$(".say__pick i", c).forEach(x => x.remove());
      $$(".say__in", c).forEach(x => { if (!x.textContent.trim()) x.textContent = "…"; });
      if (!need) $$(".say__pick span", c).forEach(x => x.textContent = "…");
      return c.textContent.replace(/\s+/g, " ").trim();
    };
    $("[data-brief-copy]", br)?.addEventListener("click", e => {
      const b = e.currentTarget, l = b.textContent;
      navigator.clipboard?.writeText(`${br.dataset.subject}\n\n${br.dataset.body || ""}`).then(() => { b.textContent = b.dataset.done; setTimeout(() => b.textContent = l, 1800); });
    });
    $("[data-brief-again]", br)?.addEventListener("click", () => { br.classList.remove("is-done"); doneEl.hidden = true; fill(); });
    br.addEventListener("submit", e => {
      e.preventDefault();
      const body = sentence();
      br.dataset.body = body;
      fill(true);
      const said = $("[data-brief-said]", br); if (said) said.textContent = body;
      br.classList.add("is-done"); doneEl.hidden = false;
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
