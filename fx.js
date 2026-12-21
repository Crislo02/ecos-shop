/* Ecos · efectos visuales (inspirados en sitios premiados de Awwwards / CSS Design Awards / FWA)
   - Aparición escalonada al hacer scroll · tarjetas 3D con brillo · botones magnéticos
   - Animación "vuela al carrito" · barra de progreso · header que se esconde
   - Parallax del banner · contadores animados · marquesina que acelera con el scroll
   Todo se apaga con "reducir movimiento" del sistema. */
(function () {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const $ = s => document.querySelector(s);
  document.documentElement.classList.add("fx");
  if (reduce) document.documentElement.classList.add("fx-reduce");

  // 1. Aparición al hacer scroll
  const io = "IntersectionObserver" in window && !reduce ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;
  function observe() {
    document.querySelectorAll(".fx-in:not(.in), .step-card:not(.in), .ccard:not(.in), .perks>div:not(.in)").forEach(el => {
      el.classList.add("fx-in"); if (io) io.observe(el); else el.classList.add("in");
    });
  }

  // 2. Tarjetas con inclinación 3D y brillo que sigue al mouse
  function tilt() {
    if (!fine || reduce) return;
    document.querySelectorAll(".card:not([data-tilt])").forEach(c => {
      c.dataset.tilt = 1; let raf = 0;
      c.addEventListener("pointermove", e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
          c.style.setProperty("--rx", ((0.5 - y) * 7).toFixed(2) + "deg"); c.style.setProperty("--ry", ((x - 0.5) * 9).toFixed(2) + "deg");
          c.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        });
      });
      c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
    });
  }

  // 3. Botones magnéticos
  function magnet() {
    if (!fine || reduce) return;
    document.querySelectorAll(".how-cta .btn:not([data-mag]), .cart-btn:not([data-mag]), .icon-btn:not([data-mag])").forEach(b => {
      b.dataset.mag = 1;
      b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`; });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
  }

  // 4. Vuela al carrito
  function fly(img) {
    const cart = $("#cartBtn"); if (!img || !cart || reduce) return;
    const a = img.getBoundingClientRect(), b = cart.getBoundingClientRect(); if (!a.width) return;
    const g = img.cloneNode(); g.className = "flyer"; g.removeAttribute("loading");
    Object.assign(g.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px" });
    document.body.appendChild(g);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const anim = g.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1, borderRadius: "16px" },
      { transform: `translate(${dx * 0.55}px,${dy - 80}px) scale(.45)`, opacity: .95, offset: .55 },
      { transform: `translate(${dx}px,${dy}px) scale(.08)`, opacity: .2, borderRadius: "50%" }
    ], { duration: 620, easing: "cubic-bezier(.5,0,.2,1)" });
    anim.onfinish = () => { g.remove(); bump(); };
  }
  function bump() { const c = $("#cartBtn"); if (!c || reduce) return; c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }

  // 5. Scroll: progreso, header, parallax, volver arriba, marquesina
  const header = $(".header"), hero = $(".hero img"), prog = $("#progress"), ring = $("#totopRing"), totop = $("#totop"), mq = $("#bigmq");
  let lastY = scrollY, mqX = 0, vel = 0, ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY, max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? y / max : 0;
      if (prog) prog.style.transform = `scaleX(${p})`;
      if (ring) ring.style.strokeDashoffset = (100.5 * (1 - p)).toFixed(1);
      if (totop) totop.classList.toggle("show", y > 700);
      if (header && !document.body.classList.contains("srch-open")) {
        header.classList.toggle("scrolled", y > 10);
        header.classList.toggle("hide", y > 420 && y > lastY + 4 && $("#mega").hidden && $("#mnav").hidden);
        if (y < lastY - 4) header.classList.remove("hide");
      }
      if (hero && !reduce && y < innerHeight * 1.2) hero.style.transform = `translateY(${y * 0.18}px) scale(${1 + y * 0.00012})`;
      vel = Math.min(14, Math.abs(y - lastY));
      lastY = y; ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  if (totop) totop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));
  if (mq && !reduce) {
    (function loop() {
      mqX -= 0.6 + vel * 0.5; vel *= 0.92;
      const w = mq.scrollWidth / 2; if (-mqX > w) mqX += w;
      mq.style.transform = `translate3d(${mqX}px,0,0)`; requestAnimationFrame(loop);
    })();
  }

  // 6. Contadores
  const cio = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, suf = el.dataset.suf || "";
    if (el.dataset.txt) { el.textContent = el.dataset.txt; return; }
    if (reduce) { el.textContent = to + suf; return; }
    const t0 = performance.now(), d = 1100;
    (function step(t) { const k = Math.min(1, (t - t0) / d), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = v + suf; if (k < 1) requestAnimationFrame(step); })(t0);
  }), { threshold: 0.6 }) : null;
  document.querySelectorAll("[data-count]").forEach(el => cio ? cio.observe(el) : (el.textContent = (el.dataset.txt || el.dataset.count + (el.dataset.suf || ""))));

  function refresh() { observe(); tilt(); magnet(); }
  window.ecosFx = { refresh, fly, bump };
  refresh(); onScroll();
  new MutationObserver(() => { observe(); magnet(); }).observe(document.getElementById("steps") || document.body, { childList: true });
})();
