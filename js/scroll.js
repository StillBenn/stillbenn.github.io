/* ==========================================================================
   Damped scrolling
   --------------------------------------------------------------------------
   A mouse wheel does not produce motion, it produces STEPS: one notch is a
   fixed jump, and on a page made of films those steps read as the film
   stuttering. The real scroll position follows a target on a critically
   damped spring instead: a notch becomes a short glide that gathers speed
   and settles without overshoot, and a run of notches one continuous
   movement. (An exponential ease — the first version, the café site's RATE 5 — leaps to full speed
   on the first frame of a notch; the spring's start is soft too.)

   The scroll POSITION is what gets eased, not a fake transform: the films,
   the plates, the header — everything that reads window.scrollY — follows the
   same eased value with no changes of its own.

   Deliberately limited:
   · Fine pointers only. Touch scrolling is already inertial and smooth.
   · Off entirely under prefers-reduced-motion.
   · Never a zoom gesture (ctrl + wheel), never a box that scrolls itself
     (the bot's chat, the brief's note): the wheel is theirs while they can
     still move.
   · Anything that scrolls the page without us — a scrollbar drag, find-in-
     page, a screen reader — is adopted rather than fought.
   A long way to an in-page link (past a film) is not glided: the page fades
   to its own colour, moves, and fades back — easing through it would play
   every film on the way at fast-forward.
   ========================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;
  var root = document.documentElement;

  /* the fade a long in-page jump passes through (every pointer, every motion setting) */
  var veil = document.createElement("div");
  veil.className = "veil";
  veil.setAttribute("aria-hidden", "true");
  document.body.appendChild(veil);
  var jumps = 0;
  var goUp = null;                       /* the way back up (set below, where the corner button lives) */
  /* look: extra veil classes for this jump — "is-night is-soft" fades slowly through the night
     (the way back up to a night film); the default is a quick fade through the cream page */
  function fadeJump(to, then, look) {
    if (reduced) { window.scrollTo(0, to); if (then) then(); return; }
    var mine = ++jumps;                  /* a second jump inside the first one's fade owns the veil from then on */
    veil.className = "veil" + (look ? " " + look : "");
    void veil.offsetWidth;               /* the new colour and pace before the fade starts */
    veil.classList.add("is-on");
    setTimeout(function () {
      if (mine !== jumps) return;
      veil.classList.add("is-on");
      window.__filmSharpOf = {};
      window.scrollTo(0, to);
      if (then) then();
      /* landing inside a film: it has cut to the new moment under the veil, and the veil
         lifts once that moment is on screen sharp (film.js __filmSharpOf), or after 1.5 s.
         A film's word is only taken once it has run since the jump (__filmTickOf): a film
         that was asleep off screen still carries the state it was left in. */
      var t0 = performance.now(), frames = 0;
      (function lift() {
        if (mine !== jumps) return;
        /* the film whose stage fills the screen at the landing, if any (the page holds several) */
        var film = null, films = document.querySelectorAll("[data-film]:not([data-pending]):not(.is-still)");
        for (var i = 0; i < films.length; i++) {
          var r = films[i].getBoundingClientRect();
          if (r.top <= 1 && r.bottom >= window.innerHeight * 0.5) { film = films[i]; break; }
        }
        var id = film && (film.getAttribute("data-film") || "main");
        var fresh = film && ((window.__filmTickOf || {})[id] || 0) > t0;
        var ok = !film || (fresh && (film.classList.contains("is-faded") || (window.__filmSharpOf || {})[id]));
        if (++frames > 2 && (ok || performance.now() - t0 > 1500)) veil.classList.remove("is-on");
        else requestAnimationFrame(lift);
      })();
    }, look && look.indexOf("is-soft") >= 0 ? 560 : 260);
  }

  /* the opening film's chapter list (film.js) crosses the page through the same fade */
  window.__fadeJump = function (to) {
    measure();
    to = clamp(to);
    current = target = written = to; vel = 0; running = false;   /* a glide still running would scroll there before the veil is up */
    fadeJump(to);
  };

  var OMEGA = 8;          /* the spring's stiffness: ~0.6 s to settle a notch */
  var SETTLE = 0.35;     /* px: below this (and slow) we snap and stop the loop */
  var target = window.scrollY, current = target, written = Math.round(current), vel = 0;
  var max = 0, running = false, last = 0;

  function measure() {
    max = Math.max(0, root.scrollHeight - window.innerHeight);
    if (target > max) target = max;
  }
  function clamp(v) { return v < 0 ? 0 : v > max ? max : v; }

  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    /* the spring solved exactly over dt: the same glide at 60, 144 and 300 Hz */
    var x0 = current - target, e = Math.exp(-OMEGA * dt), c = vel + OMEGA * x0;
    current = target + (x0 + c * dt) * e;
    vel = (vel - OMEGA * c * dt) * e;
    if (Math.abs(target - current) < SETTLE && Math.abs(vel) < 6) { current = target; vel = 0; running = false; }
    written = Math.round(current);
    window.scrollTo(0, current);
    if (running) requestAnimationFrame(frame);
  }
  function start() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }

  /* a box between the pointer and the page that can still scroll that way keeps the wheel */
  function ownsWheel(el, dy) {
    for (; el && el.nodeType === 1 && el !== document.body && el !== root; el = el.parentElement) {
      var oy = getComputedStyle(el).overflowY;
      if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1) {
        if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
      }
    }
    return false;
  }

  if (!reduced && fine) {
    root.style.scrollBehavior = "auto";          /* the CSS smooth-scroll would race this one */

    window.addEventListener("wheel", function (e) {
      if (e.ctrlKey) return;                     /* pinch zoom is not a scroll */
      if (root.classList.contains("has-modal")) return;   /* a sheet is open (js/mail.js): the page holds still, the sheet scrolls itself */
      if (ownsWheel(e.target, e.deltaY)) return;
      e.preventDefault();
      /* deltaMode 1 is lines, 2 is pages — normalise both to pixels */
      var d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
      measure();
      target = clamp(target + d);
      start();
    }, { passive: false });

    /* keys too, or the page would glide under the wheel and snap under the space bar */
    var KEYS = {
      PageDown: function () { return window.innerHeight * 0.9; },
      PageUp: function () { return -window.innerHeight * 0.9; },
      ArrowDown: function () { return 110; },
      ArrowUp: function () { return -110; },
      Home: function () { return -Infinity; },
      End: function () { return Infinity; },
      " ": function (e) { return window.innerHeight * (e.shiftKey ? -0.9 : 0.9); }
    };
    window.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target.isContentEditable) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (root.classList.contains("has-modal")) return;
      var step = KEYS[e.key];
      if (!step) return;
      /* space on a focused button or link presses it — it must not also scroll */
      if (e.key === " " && e.target.closest && e.target.closest("button, [role='button'], a, summary, select")) return;
      e.preventDefault();
      measure();
      var d = step(e);
      if (d === Infinity || d === -Infinity) {
        current = target = written = d === Infinity ? max : 0; vel = 0; running = false;
        fadeJump(target);
        return;
      }
      target = clamp(target + d);
      start();
    });

    /* Someone else moved the page: adopt it. Compared against the last
       position WE wrote — scroll events arrive late, and comparing with
       `current` cut fast glides short (measured). */
    window.addEventListener("scroll", function () {
      if (Math.abs(window.scrollY - written) > 2) { current = target = written = window.scrollY; vel = 0; }
    }, { passive: true });

    window.addEventListener("resize", measure);
    if ("ResizeObserver" in window) new ResizeObserver(measure).observe(document.body);
    measure();
  }

  /* In-page links: a short way glides, a long way fades through */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    /* the page's own top (the studio's name in the header): the same soft way up as the corner button */
    if (id === "top" && goUp && !a.classList.contains("skip-link")) { e.preventDefault(); goUp(e.detail === 0); return; }
    var el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    measure();
    var to = clamp(el.getBoundingClientRect().top + window.scrollY);
    var focus = function () { if (a.classList.contains("skip-link")) { el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); } };
    if (Math.abs(to - window.scrollY) > window.innerHeight * 2.5 || reduced) {
      current = target = written = to; vel = 0; running = false;
      fadeJump(to, focus);
    } else if (!fine) {
      window.scrollTo({ top: to, behavior: "smooth" });    /* a phone's own glide */
      focus();
    } else {
      target = to;
      start();
      focus();
    }
    /* (a page whose address holds its filter, Projects' #film…, keeps it) */
    if (history.replaceState && !document.querySelector(".work-filter")) history.replaceState(null, "", "#" + id);
  });

  /* ---- Night or day behind a point (the scrollbar and the way back up read it) ----
     A film under the point says its tone (film.js data-tone); otherwise a picture, a clip or
     a held frame (their own pixels behind the point) or the first solid ground decides. A picture is read together with the
     ground its section was designed on: a night section's picture sits under a shade, so
     it turns a control to ink only when it is clearly bright (a cream one's only when
     clearly dark). groundAt.clip: a playing clip was read (it may change; look again). */
  var OWN = ".sbar, .totop, .hdr, .veil, .mcta";
  var probe = document.createElement("canvas");
  probe.width = probe.height = 8;
  var pctx = probe.getContext("2d", { willReadFrequently: true });
  /* how bright a picture or clip is inside a box of the viewport: the part of the source that
     object-fit puts there, read through an 8×8 canvas (-1: not drawable yet, or not ours) */
  function mediaLum(el, bx0, bx1, by0, by1) {
    var w = el.naturalWidth || el.videoWidth, h = el.naturalHeight || el.videoHeight;
    if (!w || !h || !pctx) return -1;
    var r = el.getBoundingClientRect();
    if (!r.width || !r.height) return -1;
    var fit = getComputedStyle(el).objectFit, sx = r.width / w, sy = r.height / h;
    if (fit === "cover") sx = sy = Math.max(sx, sy);
    else if (fit === "contain") sx = sy = Math.min(sx, sy);
    var ox = r.left + (r.width - w * sx) / 2, oy = r.top + (r.height - h * sy) / 2;
    var x0 = Math.max(0, Math.min(w - 1, (bx0 - ox) / sx)), x1 = Math.max(x0 + 1, Math.min(w, (bx1 - ox) / sx));
    var y0 = Math.max(0, Math.min(h - 1, (by0 - oy) / sy)), y1 = Math.max(y0 + 1, Math.min(h, (by1 - oy) / sy));
    try {
      pctx.clearRect(0, 0, 8, 8);
      pctx.drawImage(el, x0, y0, x1 - x0, y1 - y0, 0, 0, 8, 8);
      var d = pctx.getImageData(0, 0, 8, 8).data, s = 0, n = 0;
      for (var k = 0; k < d.length; k += 4) if (d[k + 3] > 128) { s += 0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2]; n++; }
      return n ? s / n / 255 : -1;
    } catch (err) { return -1; }
  }
  /* x, y: the point; half: half the size of the control there */
  function groundAt(x, y, half) {
    groundAt.clip = false;
    var els = document.elementsFromPoint(x, y), lum = -1;
    var box = function (el) { return mediaLum(el, x - half, x + half, y - half, y + half); };
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest && el.closest(OWN)) continue;
      var cs = getComputedStyle(el);
      if (parseFloat(cs.opacity) < 0.5) continue;
      if (el.tagName === "IMG" || el.tagName === "VIDEO") {
        if (lum < 0) { lum = box(el); if (el.tagName === "VIDEO" && lum >= 0) groundAt.clip = true; }
        continue;
      }
      /* inside a film (its picture, its words, its stage): the film says what it shows (film.js
         data-tone) — not the page's film tone, which is the film at mid-screen, maybe not this point's */
      var film = el.closest && el.closest(".film");
      if (film) {
        if (film.dataset.tone && !film.classList.contains("is-faded")) return film.dataset.tone === "dark" ? "night" : "day";
        if (el.tagName === "CANVAS") continue;
      }
      if (lum < 0 && (el === document.body || el === root)) {
        /* down to the page itself: a film's last frame may be held behind it (js/plate.js .plate,
           fixed and out of the pointer's way, so the point never lists it) — then it is the ground */
        var plates = document.querySelectorAll("img.plate");
        for (var j = 0; j < plates.length; j++) {
          if (parseFloat(getComputedStyle(plates[j]).opacity) < 0.5) continue;
          var pl = box(plates[j]);
          if (pl >= 0) return pl < 0.45 ? "night" : "day";
        }
      }
      var m = cs.backgroundColor.match(/[\d.]+/g);
      if (!m || (m.length > 3 && parseFloat(m[3]) < 0.5)) continue;
      var night = (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255 < 0.45;
      if (lum < 0) return night ? "night" : "day";
      return night ? (lum > 0.58 ? "day" : "night") : (lum < 0.35 ? "night" : "day");
    }
    return lum >= 0 && lum < 0.45 ? "night" : "day";
  }

  /* ---- The scrollbar (home.css .sbar) ----
     Mouse pointers only; touch screens keep their own. The thumb reads what is
     under it (groundAt above) and turns to night or day.
     Dragging it moves the page on the same spring as the wheel while the thumb
     stays under the hand; a click on the track glides there, or fades through
     when the way is long, as in-page links do. Reduced motion: no glide. */
  if (fine && matchMedia("(hover: hover)").matches) (function () {
    var bar = document.createElement("div");
    bar.className = "sbar";
    bar.setAttribute("aria-hidden", "true");
    var thumb = document.createElement("i");
    thumb.className = "sbar__thumb";
    bar.appendChild(thumb);
    document.body.appendChild(bar);
    root.classList.add("has-sbar");

    var INSET = 14, MIN = 44;
    var trackH = 0, thumbH = 0, room = 0, docMax = 0, thumbY = INSET, queued = false, toneAt = 0, trail = 0, sleep = 0, drag = null;

    function geom() {
      var vh = window.innerHeight, sh = root.scrollHeight;
      docMax = Math.max(0, sh - vh);
      trackH = vh - INSET * 2;
      thumbH = Math.max(MIN, Math.min(trackH, trackH * vh / Math.max(1, sh)));
      room = Math.max(1, trackH - thumbH);
      thumb.style.height = thumbH + "px";
      bar.hidden = docMax < 2;
    }
    function put(y) {
      thumbY = Math.min(INSET + room, Math.max(INSET, y));
      thumb.style.transform = "translate3d(0," + thumbY.toFixed(1) + "px,0)";
    }
    function place() {
      queued = false;
      if (!drag) put(INSET + (docMax ? window.scrollY / docMax : 0) * room);
      var now = performance.now();
      clearTimeout(trail);
      if (now - toneAt > 120) { toneAt = now; tone(); }
      else trail = setTimeout(function () { toneAt = performance.now(); tone(); }, 130);   /* the last position always gets its look */
    }
    function queue() { if (!queued) { queued = true; requestAnimationFrame(place); } }

    /* a clip changes under a thumb at rest: while one is behind it, look again every second */
    var again = 0;
    function tone() {
      bar.classList.toggle("is-day", groundAt(window.innerWidth - 10, thumbY + thumbH / 2, Math.min(10, thumbH / 2)) === "day");
      clearTimeout(again);
      if (groundAt.clip) again = setTimeout(function () { if (!document.hidden) tone(); }, 1000);
    }

    function wake() {
      bar.classList.add("is-awake");
      clearTimeout(sleep);
      sleep = setTimeout(function () { if (!drag) bar.classList.remove("is-awake"); tone(); }, 1300);
    }

    function go(to, glide) {
      measure();
      to = clamp(to);
      if (reduced) { window.scrollTo(0, to); return; }
      if (glide && Math.abs(to - window.scrollY) > window.innerHeight * 2.5) {
        current = target = written = to; vel = 0; running = false;
        fadeJump(to);
        return;
      }
      target = to;
      start();
    }

    thumb.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      geom();
      drag = { dy: e.clientY - thumbY };
      thumb.setPointerCapture(e.pointerId);
      bar.classList.add("is-drag", "is-awake");
      root.classList.add("is-sbar-drag");
    });
    thumb.addEventListener("pointermove", function (e) {
      if (!drag) return;
      put(e.clientY - drag.dy);
      go((thumbY - INSET) / room * docMax, false);
    });
    function release() {
      if (!drag) return;
      drag = null;
      bar.classList.remove("is-drag");
      root.classList.remove("is-sbar-drag");
      wake();
      queue();
    }
    thumb.addEventListener("pointerup", release);
    thumb.addEventListener("pointercancel", release);
    thumb.addEventListener("lostpointercapture", release);

    bar.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || e.target === thumb) return;
      e.preventDefault();
      geom();
      go(Math.min(1, Math.max(0, (e.clientY - INSET - thumbH / 2) / room)) * docMax, true);
      wake();
    });
    bar.addEventListener("pointerenter", wake);

    window.addEventListener("scroll", function () { queue(); wake(); }, { passive: true });
    window.addEventListener("resize", function () { geom(); queue(); });
    if ("ResizeObserver" in window) new ResizeObserver(function () { geom(); queue(); }).observe(document.body);
    var retone = new MutationObserver(function () { toneAt = 0; queue(); });
    retone.observe(root, { attributes: true, attributeFilter: ["data-film"] });
    /* a film changing what it shows (film.js data-tone, its fade) under a thumb at rest */
    [].forEach.call(document.querySelectorAll(".film"), function (f) { retone.observe(f, { attributes: true, attributeFilter: ["data-tone", "class"] }); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) tone(); });
    geom();
    place();
  })();
  /* ---- The way back up (home.css .totop) ----
     Shown once the page is more than a screen and a bit behind, and never beside the
     opening's "Skip the film" (they share the corner). Its ring is the page behind you; it
     takes the tone of what is behind it, and it steps aside the moment the footer's own "Back to top"
     (.foot__up, the same way up) comes on screen: never two at once, never a stretch with neither.
     The way up is soft: past a film it fades slowly through the night and opens at the top
     (gliding back through the films would play every one of them in reverse at speed); a
     page without films glides there on a slow ease-in-out, which a wheel, a finger or a
     key takes back at once. Reduced motion: straight there. */
  var up = document.querySelector(".totop");
  if (up) (function () {
    var skips = document.querySelectorAll(".film__skip");
    var own = document.querySelector(".foot__up");             /* the footer's own way up */
    var queued = false, toneAt = 0, trail = 0, again = 0, glide = 0;

    /* where the skip is heading, not where its fade is now: a jump back into the opening caught it at
       0.01 on its way up and both stood in the corner (its opacity is 1 - the film's --film-end) */
    function skipShown() {
      if (root.classList.contains("is-loading")) return false;
      for (var i = 0; i < skips.length; i++) {
        var r = skips[i].getBoundingClientRect();
        if (r.bottom <= 0 || r.top >= window.innerHeight) continue;
        var film = skips[i].closest(".film");
        var end = film ? parseFloat(getComputedStyle(film).getPropertyValue("--film-end")) || 0 : 0;
        if (end < 0.95) return true;
      }
      return false;
    }
    function tone() {
      var r = up.getBoundingClientRect();
      if (!r.width) return;
      up.classList.toggle("is-day", groundAt(r.left + r.width - r.height / 2, r.top + r.height / 2, r.height / 2) === "day");
      clearTimeout(again);
      if (groundAt.clip) again = setTimeout(function () { if (!document.hidden) tone(); }, 1000);
    }
    function place() {
      queued = false;
      var vh = window.innerHeight, max = Math.max(1, root.scrollHeight - vh), y = window.scrollY;
      up.style.setProperty("--top-p", Math.min(1, y / max).toFixed(4));
      var docked = !!own && own.getBoundingClientRect().top < vh;   /* the moment it shows, the disc goes */
      var on = y > vh * 1.2 && !skipShown() && !root.classList.contains("has-modal") && !docked;
      up.classList.toggle("is-on", on);
      var now = performance.now();
      clearTimeout(trail);
      if (on && now - toneAt > 150) { toneAt = now; tone(); }
      else if (on) trail = setTimeout(function () { toneAt = performance.now(); tone(); }, 160);
    }
    function queue() { if (!queued) { queued = true; requestAnimationFrame(place); } }

    function stopGlide() {
      if (!glide) return;
      cancelAnimationFrame(glide);
      glide = 0;
      current = target = written = window.scrollY; vel = 0;
    }
    function glideUp() {
      var from = window.scrollY, t0 = 0, dur = Math.min(1500, Math.max(700, 450 + from * 0.22));
      var ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
      running = false; vel = 0;
      glide = requestAnimationFrame(function step(now) {
        if (!t0) t0 = now;
        var k = Math.min(1, (now - t0) / dur), y = from * (1 - ease(k));
        current = target = y; written = Math.round(y);
        window.scrollTo(0, y);
        glide = k < 1 ? requestAnimationFrame(step) : 0;
      });
    }
    ["wheel", "touchstart", "keydown"].forEach(function (t) { window.addEventListener(t, stopGlide, { passive: true }); });

    goUp = function (keyboard) {
      stopGlide();
      /* the address forgets a section it was sent to (#projects…), or a reload would land there again */
      if (location.hash && history.replaceState && !document.querySelector(".work-filter")) history.replaceState(null, "", location.pathname + location.search);
      measure();
      if (reduced) window.scrollTo(0, 0);
      else {
        var film = document.querySelector(".film");
        if (film && film.getBoundingClientRect().top < 0) {
          /* films on the way: a slow fade through the opening's own colour */
          current = target = written = 0; vel = 0; running = false;
          fadeJump(0, null, (film.dataset.tone || "dark") === "dark" ? "is-night is-soft" : "is-soft");
        } else glideUp();
      }
      if (keyboard) {
        var home = document.querySelector(".hdr a");
        if (home) home.focus({ preventScroll: true });
      }
    };
    up.addEventListener("click", function (e) { goUp(e.detail === 0); });
    [].forEach.call(document.querySelectorAll(".foot__up"), function (b) { b.addEventListener("click", function (e) { goUp(e.detail === 0); }); });

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    var watch = new MutationObserver(function () { toneAt = 0; queue(); });
    watch.observe(root, { attributes: true, attributeFilter: ["data-film", "class"] });
    /* style: the film's --film-end, which brings the skip back as the playhead catches up, with no scroll */
    [].forEach.call(document.querySelectorAll(".film"), function (f) { watch.observe(f, { attributes: true, attributeFilter: ["data-tone", "class", "style"] }); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) { toneAt = 0; queue(); } });
    queue();
  })();
})();
