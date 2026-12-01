const CFG = {
  name: "Ami",
  age: 42,
  start: "2027-01-01T19:00:00+05:30",
  calStart: "20270101T190000",
  calEnd: "20270101T220000",
  // end time is a placeholder, not provided
  tz: "Asia/Kolkata",
  venue: "Cidade De Daman Beach Resort",
  address: "Devka Beach Road, Nani Daman, Daman, 396210",
  host: "Kashyap Family",
  phone: "917573840369",
  dress: null,
  shareUrl: "https://ambrishsrmd-spec.github.io/ami-birthday/",
  music: null,
  // path of a music file; if null a soft built-in Happy Birthday tune is used
  photos: []
};
function init(root, photoList) {
  if (photoList) CFG.photos = photoList;
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => Array.from(root.querySelectorAll(s));
  const q = encodeURIComponent;
  const dateTxt = "Friday, 1 January 2027 at 7:00 PM";
  if (CFG.age) $("[data-age]").textContent = "turning " + CFG.age;
  const cols = ["#f4b6c9", "#f9d3de", "#f0d58a", "#e58aa8", "#fbe7b8"];
  $("#ami-petals").innerHTML = Array.from({ length: 10 }, (_, i) => '<i style="left:' + (i * 9.6 + 2) + "%;--c:" + cols[i % 5] + ";--t:" + (14 + i * 7 % 11) + "s;--d:-" + i * 1.9 + 's"></i>').join("");
  const dest = q(CFG.venue + ", " + CFG.address);
  $("#ami-dir").href = "https://www.google.com/maps/dir/?api=1&destination=" + dest;
  $("#ami-viewmap").href = "https://www.google.com/maps/search/?api=1&query=" + dest;
  $("#ami-cal").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + q("Ami's Birthday Party") + "&dates=" + CFG.calStart + "/" + CFG.calEnd + "&ctz=" + q(CFG.tz) + "&location=" + q(CFG.venue + ", " + CFG.address) + "&details=" + q("Hosted by the " + CFG.host + ". Contact: +91 7573840369");
  $("#ami-share").href = "https://wa.me/?text=" + q("You're invited to " + CFG.name + "'s birthday celebration! \u{1F388}\n" + dateTxt + "\n" + CFG.venue + "\n\n" + CFG.shareUrl);
  const cards = [
    ["\u{1F389}", "Birthday Celebration", "linear-gradient(160deg,#e58aa8,#b8476b)", "7:00 PM onwards"],
    ["\u{1F382}", "Cake Cutting", "linear-gradient(160deg,#f3c46b,#c98a2a)", null],
    ["\u{1F37D}\uFE0F", "Dinner & Food", "linear-gradient(160deg,#8dbfd6,#4d86a3)", null],
    ["\u{1F3B6}", "Music & Dance", "linear-gradient(160deg,#b394e0,#7a55b8)", null],
    ["\u{1F3AF}", "Games & Fun", "linear-gradient(160deg,#f29a7b,#d1623c)", null]
  ];
  $("#ami-cards").innerHTML = cards.map(([ic, t, g2, tm]) => '<article class="ami-card" style="--g:' + g2 + '"><div class="ic">' + ic + "</div><small>You are invited to</small><h3>" + t + "</h3><p>Friday, 1 January 2027</p>" + (tm ? "<p><b>" + tm + "</b></p>" : '<p class="tba">Time to be shared soon</p>') + "<p>" + CFG.venue + "</p>" + (CFG.dress ? '<span class="pill">Dress code: ' + CFG.dress + "</span>" : "") + "</article>").join("");
  const g = $("#ami-gallery");
  if (CFG.photos.length) {
    const DIM = [[720, 720], [480, 720], [405, 720], [540, 720], [540, 720], [720, 540], [540, 720], [405, 720]];
    g.innerHTML = CFG.photos.map((p, i) => '<figure class="ph" style="margin-top:0;margin-bottom:0"><img width="' + (DIM[i] || [540, 720])[0] + '" height="' + (DIM[i] || [540, 720])[1] + '" ' + (i < 2 ? "" : 'loading="lazy" ') + 'decoding="async" alt="Photo ' + (i + 1) + '" src="' + p + '"></figure>').join("");
    $("#ami-photohint").textContent = "Swipe through " + CFG.photos.length + " memories \u2192";
  } else {
    $("#ami-gallery").hidden = true;
  }
  const flow = (el) => {
    const kids = Array.from(el.children);
    const cs = kids.map((k) => k.offsetLeft + k.offsetWidth / 2);
    kids.forEach((k) => {
      k.style.willChange = "transform, opacity";
    });
    let raf = 0;
    const paint = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      for (let i = 0; i < kids.length; i++) {
        const d = Math.min(1, Math.abs(mid - cs[i]) / 260);
        const k = kids[i];
        k.style.transform = "scale(" + (1 - 0.16 * d).toFixed(3) + ")";
        k.style.opacity = (1 - 0.45 * d).toFixed(3);
      }
    };
    const req = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    el.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", () => {
      for (let i = 0; i < kids.length; i++) cs[i] = kids[i].offsetLeft + kids[i].offsetWidth / 2;
      req();
    }, { passive: true });
    kids.forEach((k, i) => {
      k.style.zIndex = 1;
    });
    setTimeout(() => {
      for (let i = 0; i < kids.length; i++) cs[i] = kids[i].offsetLeft + kids[i].offsetWidth / 2;
      paint();
    }, 50);
  };
  [$("#ami-cards"), $("#ami-gallery")].forEach(flow);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("ami-off", !e.isIntersecting)), { rootMargin: "80px" });
    document.querySelectorAll(".ami-balloons, .ami-gift, .ami-tassel, .ami-pin, .ami-spin").forEach((n2) => io.observe(n2));
  }
  document.addEventListener("visibilitychange", () => document.documentElement.classList.toggle("ami-hidden", document.hidden));
  const target = new Date(CFG.start).getTime();
  const pad = (n2) => String(n2).padStart(2, "0");
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const setv = (k, v) => {
    const e = $("#cd-" + k);
    v = String(v);
    if (e.textContent !== v) {
      if (!rm && /^\d/.test(e.textContent)) {
        e.classList.remove("flip");
        void e.offsetWidth;
        e.classList.add("flip");
      }
      e.textContent = v;
    }
  };
  const tick = () => {
    const s = Math.floor((target - Date.now()) / 1e3);
    if (s <= 0) {
      ["d", "h", "m", "s"].forEach((k) => $("#cd-" + k).textContent = "00");
      $("#ami-seeyou").textContent = "It's party time! \u{1F389}";
      return;
    }
    setv("d", Math.floor(s / 86400));
    setv("h", pad(Math.floor(s % 86400 / 3600)));
    setv("m", pad(Math.floor(s % 3600 / 60)));
    setv("s", pad(s % 60));
  };
  tick();
  setInterval(tick, 1e3);
  const parts = /* @__PURE__ */ new WeakMap();
  function burst(cv, n2) {
    if (!cv) return;
    const r = cv.getBoundingClientRect();
    cv.width = r.width;
    cv.height = r.height;
    const ctx = cv.getContext("2d");
    const cl = ["#e58aa8", "#f0d58a", "#c0577a", "#fff", "#f9d3de", "#c9a24b"];
    const ps = parts.get(cv) || [];
    parts.set(cv, ps);
    for (let i = 0; i < n2; i++) ps.push({ x: cv.width / 2 + (Math.random() - 0.5) * 60, y: cv.height * 0.5, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 13 - 3, w: 6 + Math.random() * 6, h: 4 + Math.random() * 6, c: cl[i % cl.length], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4 });
    if (ps.running) return;
    ps.running = true;
    (function f() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.vy += 0.35;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.a += p.va;
        if (p.y > cv.height + 20) {
          ps.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (ps.length) requestAnimationFrame(f);
      else {
        ps.running = false;
        ctx.clearRect(0, 0, cv.width, cv.height);
      }
    })();
  }
  let ac = null, playing = false, timer = null, au = null;
  const N = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 392, A: 440, B: 493.88, c: 523.25, d: 587.33, e: 659.25, f: 698.46, g: 783.99 };
  const tune = [["G", 0.5], ["G", 0.5], ["A", 1], ["G", 1], ["c", 1], ["B", 2], ["G", 0.5], ["G", 0.5], ["A", 1], ["G", 1], ["d", 1], ["c", 2], ["G", 0.5], ["G", 0.5], ["g", 1], ["e", 1], ["c", 1], ["B", 1], ["A", 1], ["f", 0.5], ["f", 0.5], ["e", 1], ["c", 1], ["d", 1], ["c", 2]];
  const playTune = () => {
    if (!playing) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = ac || new AC();
    if (ac.state === "suspended") ac.resume();
    let t = ac.currentTime + 0.1;
    const beat = 0.42;
    tune.forEach(([n2, d]) => {
      const o = ac.createOscillator(), gn = ac.createGain();
      o.type = "triangle";
      o.frequency.value = N[n2];
      gn.gain.setValueAtTime(0, t);
      gn.gain.linearRampToValueAtTime(0.32, t + 0.03);
      gn.gain.exponentialRampToValueAtTime(1e-3, t + d * beat);
      o.connect(gn);
      gn.connect(ac.destination);
      o.start(t);
      o.stop(t + d * beat + 0.05);
      t += d * beat;
    });
    timer = setTimeout(playTune, (t - ac.currentTime + 2.5) * 1e3);
  };
  const setMusic = (on) => {
    playing = on;
    $("#ami-music").classList.toggle("on", on);
    if (CFG.music) {
      au = au || Object.assign(new Audio(CFG.music), { loop: true });
      on ? au.play() : au.pause();
    } else {
      clearTimeout(timer);
      if (on) playTune();
      else if (ac) ac.suspend();
    }
  };
  $("#ami-music").addEventListener("click", () => setMusic(!playing));
  const gift = $("#ami-gift");
  let opened = false;
  const open = () => {
    if (opened) return;
    opened = true;
    gift.classList.add("open");
    $("#ami-hint").hidden = true;
    $("#ami-music").hidden = false;
    try {
      setMusic(true);
    } catch (e) {
    }
    burst($("#ami-fx1"), 120);
    setTimeout(() => {
      $("#ami-s1").hidden = true;
      $("#ami-reveal").hidden = false;
      burst($("#ami-fx1"), 90);
    }, 1e3);
  };
  gift.addEventListener("click", open);
  gift.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  });
  $("#ami-enter").addEventListener("click", () => {
    $("#ami-main").hidden = false;
    $("#ami-open").style.display = "none";
    window.scrollTo(0, 0);
    $$(".ami-sec").forEach((el) => el.classList.add("ami-fade"));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        if (e.target.id === "ami-close") burst($("#ami-fx2"), 90);
        if (e.target.id === "ami-details" || e.target.id === "ami-star") $$(".ami-deck").forEach(flow);
        io.unobserve(e.target);
      }
    }), { threshold: 0.15 });
    $$(".ami-sec").forEach((el) => io.observe(el));
    $$(".ami-deck").forEach(flow);
  });
  $("#ami-again").addEventListener("click", () => burst($("#ami-fx2"), 120));
  const sc = $("#ami-scroll"), ts = $("#ami-tassel");
  let y0 = null, done = false;
  const reveal = () => {
    if (done) return;
    done = true;
    $("#ami-main").classList.remove("pre");
    sc.classList.add("on");
    ts.style.transform = "";
    {
      const af = $("#ami-after");
      af.hidden = false;
      af.classList.add("in");
    }
    burst($("#ami-fx2"), 70);
  };
  ts.addEventListener("pointerdown", (e) => {
    y0 = e.clientY;
    try {
      ts.setPointerCapture(e.pointerId);
    } catch (x) {
    }
  });
  ts.addEventListener("pointermove", (e) => {
    if (y0 === null || done) return;
    const dy = Math.max(0, Math.min(70, e.clientY - y0));
    ts.style.transform = "translateY(" + dy + "px)";
    if (dy > 45) {
      y0 = null;
      reveal();
    }
  });
  ts.addEventListener("pointerup", () => {
    if (y0 !== null && !done) ts.style.transform = "";
    y0 = null;
  });
  ts.addEventListener("click", reveal);
  $("#ami-paper").addEventListener("click", reveal);
  let ans = "yes", n = 1;
  const nameIn = $("#ami-guest"), wa = $("#ami-wa"), err = $("#ami-err");
  const upd = () => {
    $("#ami-n").textContent = n;
    $("#ami-cntwrap").hidden = ans === "no";
    $$(".ami-pick").forEach((b) => {
      const on = b.dataset.ans === ans;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on);
    });
    const nm = nameIn.value.trim() || "[my name]";
    const msg = ans === "yes" ? "Hi " + CFG.host + "! This is " + nm + ". Yes, we will be there for " + CFG.name + "'s birthday on 1 Jan 2027 at 7:00 PM. Number of guests: " + n + ". \u{1F389}" : "Hi " + CFG.host + "! This is " + nm + ". Sorry, we are unable to make it to " + CFG.name + "'s birthday on 1 Jan 2027. Sending lots of love! \u{1F496}";
    wa.href = "https://wa.me/" + CFG.phone + "?text=" + q(msg);
  };
  $$(".ami-pick").forEach((b) => b.addEventListener("click", () => {
    ans = b.dataset.ans;
    upd();
    if (ans === "yes" && !rm) burst($("#ami-fx3"), 70);
  }));
  $("#ami-minus").addEventListener("click", () => {
    n = Math.max(1, n - 1);
    upd();
  });
  $("#ami-plus").addEventListener("click", () => {
    n = Math.min(20, n + 1);
    upd();
  });
  nameIn.addEventListener("input", () => {
    err.hidden = true;
    upd();
  });
  wa.addEventListener("click", (e) => {
    if (!nameIn.value.trim()) {
      e.preventDefault();
      err.hidden = false;
      nameIn.focus();
    }
  });
  upd();
  const sp = $("#ami-splash");
  if (sp) {
    const t0 = performance.now();
    const hide = () => setTimeout(() => {
      sp.classList.add("out");
      setTimeout(() => sp.remove(), 800);
    }, Math.max(0, 1100 - (performance.now() - t0)));
    Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1800))]).then(hide, hide);
  }
  gift.addEventListener("click", () => {
    try {
      navigator.vibrate && navigator.vibrate([18, 50, 12]);
    } catch (e) {
    }
    if (!rm) setTimeout(() => burst($("#ami-fx1"), 60), 380);
  });
  root.addEventListener("pointerdown", (e) => {
    const b = e.target.closest && e.target.closest(".ami-btn,.ami-pick,.ami-step button");
    if (!b || rm) return;
    const r = b.getBoundingClientRect(), s = document.createElement("span");
    s.className = "rip";
    s.style.cssText = "left:" + (e.clientX - r.left) + "px;top:" + (e.clientY - r.top) + "px";
    b.appendChild(s);
    setTimeout(() => s.remove(), 650);
  }, { passive: true });
  if ("IntersectionObserver" in window && !rm) {
    const rvs = $$(".ami-sec .ami-eyebrow,.ami-sec .ami-h2,.ami-sec .ami-msg,.ami-map,.ami-venue-name,.ami-addr,.ami-row,.ami-host,.ami-choice,.ami-lbl,.ami-in,.ami-step,.ami-note,.ami-sign,.ami-count,.ami-swipehint,.ami-seeyou");
    const rio = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        rio.unobserve(e.target);
      }
    }), { threshold: 0.12 });
    rvs.forEach((el, i) => {
      el.classList.add("rv");
      el.style.setProperty("--i", i % 4);
      rio.observe(el);
    });
    root.classList.add("rv-on");
  }
  const secs = $$(".ami-sec");
  let pr = 0;
  const pp = () => {
    pr = 0;
    const h = window.innerHeight;
    secs.forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.bottom < -120 || r.top > h + 120) return;
      s.style.setProperty("--p", ((r.top + r.height / 2 - h / 2) / h).toFixed(3));
    });
  };
  if (!rm) {
    window.addEventListener("scroll", () => {
      if (!pr) pr = requestAnimationFrame(pp);
    }, { passive: true });
    pp();
  }
}
export {
  CFG,
  init
};
