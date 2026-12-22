// Scroll and canvas effects. Everything here is decoration: the pages work without it.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $$ = s => [...document.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const shown = e => e.getClientRects().length > 0;

  // entrance animations
  if (!still && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(list => list.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
    }), {rootMargin: "0px 0px -8% 0px"});
    $$("[data-in]").forEach(e => { e.style.setProperty("--delay", (e.dataset.in || 0) + "s"); io.observe(e); });
    // remove the class afterwards so hover effects work again
    document.addEventListener("animationend", e => { if (e.animationName === "enter") e.target.classList.remove("in"); });
  }

  // words that light up as you scroll
  const words = $$("[data-words]").map(el => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");
    return {el, w: [...el.children]};
  });

  // particle K
  const fields = $$("canvas[data-k]").map(cv => {
    const ctx = cv.getContext("2d"), paths = cv.dataset.k.split("|").map(d => new Path2D(d));
    const probe = document.createElement("canvas").getContext("2d"), pts = [];
    for (let y = 8; y < 1248; y += 19) for (let x = 8; x < 1000; x += 19)
      paths.forEach((p, c) => { if (probe.isPointInPath(p, x, y)) pts.push({tx: x, ty: y, c, x: Math.random() * 1000, y: Math.random() * 1248, vx: 0, vy: 0, s: Math.random() * 6.3}); });
    const f = {cv, ctx, pts, mx: -1e4, my: -1e4, w: 0, h: 0};
    const move = e => { const r = cv.getBoundingClientRect(); f.mx = e.clientX - r.left; f.my = e.clientY - r.top; };
    cv.addEventListener("pointermove", move); cv.addEventListener("pointerdown", move);
    cv.addEventListener("pointerleave", () => f.mx = f.my = -1e4);
    return f;
  });
  // dot colours for the K: [top arm, upright, bottom leg]. Set them in public/config.js (kColors)
  const colors = Array.from({length: 3}, (_, i) => (window.SITE && SITE.kColors || [])[i] || ["#FFFFFF", "#C6B5FF", "#D2FF4A"][i]);
  function particles(f, t) {
    const {cv, ctx} = f, w = cv.clientWidth, h = cv.clientHeight, r = cv.getBoundingClientRect();
    if (!w || r.bottom < 0 || r.top > innerHeight) return;
    if (w !== f.w || h !== f.h) {
      const d = Math.min(devicePixelRatio || 1, 2); f.w = w; f.h = h; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    ctx.clearRect(0, 0, w, h);
    const k = Math.min(w * .8 / 1000, h * .72 / 1248), ox = (w - 1000 * k) / 2, oy = (h - 1248 * k) / 2 + (w > 500 ? 30 : 0);
    const burst = still ? 0 : clamp(scrollY / (innerHeight * .9)), size = Math.max(2.2, 13 * k);
    colors.forEach((col, c) => {
      ctx.fillStyle = col; ctx.beginPath();
      for (const p of f.pts) {
        if (p.c !== c) continue;
        const bx = p.tx + Math.cos(p.s * 7) * burst * 700, by = p.ty + Math.sin(p.s * 7) * burst * 700;
        if (still) { p.x = p.tx; p.y = p.ty; }
        else {
          p.vx += (bx + Math.sin(t / 700 + p.s) * 5 - p.x) * .018; p.vy += (by + Math.cos(t / 800 + p.s) * 5 - p.y) * .018;
          const dx = ox + p.x * k - f.mx, dy = oy + p.y * k - f.my, q = dx * dx + dy * dy;
          if (q < 8100) { const n = (8100 - q) / 8100 * 9 / (Math.sqrt(q) + 1); p.vx += dx * n; p.vy += dy * n; }
          p.vx *= .84; p.vy *= .84; p.x += p.vx; p.y += p.vy;
        }
        const x = ox + p.x * k, y = oy + p.y * k;
        ctx.moveTo(x + size / 2, y); ctx.arc(x, y, size / 2, 0, 6.2832);
      }
      ctx.fill();
    });
  }

  // typing line
  const asks = ["Fix our checkout page", "Make the site load faster", "Connect our CRM to email", "Add a chatbot to support", "We have an idea for an app"];
  const cmds = $$("[data-type]");
  if (!still && cmds.length) {
    let a = 0, n = 0, dir = 1, hold = 0;
    setInterval(() => {
      if (hold-- > 0) return;
      n += dir;
      if (n >= asks[a].length) { dir = -1; hold = 22; }
      if (n <= 0) { dir = 1; a = (a + 1) % asks.length; }
      cmds.forEach(c => c.textContent = asks[a].slice(0, n));
    }, 60);
  }

  // live clocks
  const clock = () => {
    const f = tz => new Intl.DateTimeFormat("en-GB", {hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz}).format(new Date());
    $$("[data-clock]").forEach(e => e.textContent = f(e.dataset.clock || undefined));
  };
  clock(); setInterval(clock, 10000);

  const bar = document.querySelector(".progress");
  let last = scrollY, speed = 0, offset = 0;
  function frame(t) {
    const vh = innerHeight, y = scrollY;
    speed += (Math.abs(y - last) - speed) * .1; last = y;
    bar.style.transform = `scaleX(${clamp(y / (document.documentElement.scrollHeight - vh || 1))})`;
    fields.forEach(f => particles(f, t));

    if (!still) {
      offset += .6 + speed * .25;
      $$(".tape > div").forEach((e, i) => {
        if (!shown(e)) return;
        const half = e.scrollWidth / 2, x = offset % half;
        e.style.transform = `translateX(${i % 2 ? x - half : -x}px)`;
      });
    }

    words.forEach(({el, w}) => {
      if (!shown(el)) return;
      const r = el.getBoundingClientRect(), p = still ? 1 : clamp((vh * .85 - r.top) / (r.height + vh * .3));
      w.forEach((s, i) => s.style.opacity = i < p * w.length ? 1 : .3);
    });

    $$("[data-rail]").forEach(rail => {
      if (!shown(rail)) return;
      const track = rail.querySelector(".track"), pin = !still && innerWidth > 900 && innerHeight > 640;
      rail.classList.toggle("pinned", pin);
      if (!pin) { rail.style.height = ""; track.style.transform = ""; return; }
      const max = Math.max(0, track.scrollWidth - innerWidth), h = vh + max + "px";
      if (rail.style.height !== h) rail.style.height = h;
      track.style.transform = `translateX(${-clamp(-rail.getBoundingClientRect().top, 0, max)}px)`;
    });

    $$("[data-steps]").forEach(list => {
      if (!shown(list)) return;
      const r = list.getBoundingClientRect(), mid = vh * .65;
      list.style.setProperty("--p", still ? 1 : clamp((mid - r.top) / r.height));
      [...list.children].forEach(li => li.classList.toggle("on", still || li.getBoundingClientRect().top < mid));
    });

    // stacked cards shrink a little as the next one covers them
    $$(".stack").forEach(st => {
      if (!shown(st)) return;
      [...st.children].forEach((c, i, all) => {
        const next = all[i + 1];
        let p = 0;
        if (next && !still && getComputedStyle(c).position === "sticky")
          p = clamp(1 - (next.getBoundingClientRect().top - c.getBoundingClientRect().top - 16) / c.offsetHeight);
        c.style.scale = 1 - p * .06;
        c.style.filter = p ? `brightness(${1 - p * .12})` : "";
      });
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
