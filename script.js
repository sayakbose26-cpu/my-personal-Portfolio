"use strict";
const $ = (s) => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const GH = "https://github.com/sayakbose26-cpu";

/* ---------- Content data ---------- */
const skills = {
  "Programming": ["Python"],
  "Machine Learning": ["Scikit-learn", "Supervised Learning", "Unsupervised Learning", "Regression", "Classification", "Clustering"],
  "Deep Learning & Neural Networks": ["PyTorch", "TensorFlow", "Keras", "Artificial Neural Networks", "Deep Learning Fundamentals"],
  "Data Science": ["Pandas", "NumPy", "Matplotlib", "Data Preprocessing", "Exploratory Data Analysis"],
  "Web & Database": ["HTML", "CSS", "Basic JavaScript", "MySQL"],
  "Development Tools": ["VS Code", "Jupyter Notebook", "Git", "GitHub"]
};
const mono = (t) => {
  const w = t.split(/[\s-]+/);
  return (w.length > 1 ? w[0][0] + w[1][0] : t.slice(0, 2)).toUpperCase();
};

const svg = (inner) => `<svg viewBox="0 0 200 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#39ff88"/><stop offset="1" stop-color="#b8ffd6"/></linearGradient></defs>${inner}</svg>`;
const visuals = {
  face: svg(`<circle cx="100" cy="60" r="44" stroke="url(#pg)" stroke-width="3"/><path d="M82 50h2M116 50h2M80 74q20 18 40 0" stroke="url(#pg)" stroke-width="4"/><path d="M36 30V14h18M164 30V14h-18M36 90v16h18M164 90v16h-18" stroke="#b8ffd6" stroke-width="2"/>`),
  quake: svg(`<path d="M15 62h40l10-22 14 52 18-80 18 96 14-62 10 28 8-12h38" stroke="url(#pg)" stroke-width="3"/>`),
  film: svg(`<rect x="45" y="28" width="110" height="70" rx="8" stroke="url(#pg)" stroke-width="3"/><path d="M65 28v70M135 28v70" stroke="#b8ffd6" stroke-width="2"/><path d="M90 48l25 15-25 15z" stroke="url(#pg)" stroke-width="3"/>`),
  mail: svg(`<rect x="40" y="30" width="120" height="70" rx="10" stroke="url(#pg)" stroke-width="3"/><path d="M42 36l58 40 58-40" stroke="url(#pg)" stroke-width="3"/><circle cx="160" cy="30" r="14" stroke="#b8ffd6" stroke-width="2"/><path d="M153 23l14 14M167 23l-14 14" stroke="#b8ffd6" stroke-width="2"/>`),
  drop: svg(`<path d="M100 12C82 40 62 58 62 76a38 34 0 0 0 76 0c0-18-20-36-38-64z" stroke="url(#pg)" stroke-width="3"/><path d="M28 78h44l9-18 14 34 11-26 7 10h59" stroke="#b8ffd6" stroke-width="3"/>`),
  leaf: svg(`<path d="M100 105C45 95 40 45 100 15c60 30 55 80 0 90z" stroke="url(#pg)" stroke-width="3"/><path d="M100 105V35M100 60l-22-14M100 75l24-16" stroke="url(#pg)" stroke-width="2"/>`),
  bars: svg(`<path d="M30 100h140" stroke="#777" stroke-width="2"/><g fill="url(#pg)"><rect x="42" y="64" width="20" height="36" rx="4"/><rect x="76" y="48" width="20" height="52" rx="4"/><rect x="110" y="32" width="20" height="68" rx="4"/><rect x="144" y="18" width="20" height="82" rx="4"/></g>`)
};

const projects = [
  { t: "Facial Expression Recognition", v: "face", r: "FER2013-Facial-Expression-Recognition", d: "Classifies six facial expressions with MobileNetV2 in PyTorch, trained on FER2013, with real-time webcam prediction.", tech: ["Python", "PyTorch", "MobileNetV2", "FER2013"] },
  { t: "Earthquake Alert Prediction", v: "quake", r: "earth_quick_prediction_model", d: "Predicts the earthquake alert level from earthquake-related measurements.", tech: ["Python", "Machine Learning"] },
  { t: "Movie Genre Classification", v: "film", r: "Movie-Genre-Classification-CODSOFT_task-01-", d: "Predicts movie genres from text descriptions and movie metadata.", tech: ["Python", "TF-IDF", "Scikit-learn", "LightGBM"] },
  { t: "SMS Spam Detection", v: "mail", r: "SMS_Spam_Detection_CODSOFT_TASK03", d: "Classifies SMS messages as spam or ham (genuine) using natural language processing.", tech: ["Python", "NLP", "TF-IDF", "Multinomial Naive Bayes"] },
  { t: "Diabetes Prediction", v: "drop", r: "Diabetes-Prediction_ML_model", d: "Predicts whether a person is likely to have diabetes from medical and health-related features.", tech: ["Python", "Pandas", "Scikit-learn", "Classification"] },
  { t: "Student Marks Prediction", v: "bars", r: "student_marks_prediction_ML_model", d: "Predicts student marks from academic and personal factors.", tech: ["Python", "Pandas", "Scikit-learn"] }
];
const journey = [
  ["Python Programming", "Core language for everything that follows."],
  ["Data Analysis and Preprocessing", "Cleaning, exploring and preparing datasets."],
  ["Supervised Machine Learning", "Regression and classification models."],
  ["Unsupervised Machine Learning", "Clustering and finding structure in data."],
  ["Neural Networks", "How layers, weights and activations learn."],
  ["Deep Learning", "Training deeper models on images and more."],
  ["Exploring PyTorch, TensorFlow and Keras", "Ongoing. Experimenting and learning every week."]
];

/* ---------- Render ---------- */
$("#skillGrid").innerHTML = Object.entries(skills).map(([cat, items]) =>
  `<article class="card"><h3>${cat}</h3><ul class="chips">${items.map((i) => `<li><b>${mono(i)}</b>${i}</li>`).join("")}</ul></article>`).join("");
$("#projectGrid").innerHTML = projects.map((p) =>
  `<article class="card proj"><div class="vis">${visuals[p.v]}</div><div class="body"><h3>${p.t}</h3><p>${p.d}</p><ul class="badges">${p.tech.map((x) => `<li>${x}</li>`).join("")}</ul><a class="btn ghost" href="${GH}/${p.r}" target="_blank" rel="noopener">View on GitHub</a></div></article>`).join("");
$("#leafArt").innerHTML = visuals.leaf;
$("#timeline").innerHTML = journey.map(([h, p], i) =>
  `<li class="reveal${i === journey.length - 1 ? " now" : ""}"><h3>${h}</h3><p>${p}</p></li>`).join("");
$("#year").textContent = new Date().getFullYear();

/* ---------- Nav ---------- */
const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 30), { passive: true });
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
menu.addEventListener("click", (e) => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal,.card").forEach((el) => io.observe(el));

/* ---------- Hero illustration ---------- */
(function () {
  const ns = "http://www.w3.org/2000/svg", pts = [];
  [3, 5, 5, 3].forEach((n, l) => { for (let i = 0; i < n; i++) pts.push({ l, x: 70 + l * 87, y: 200 + (i - (n - 1) / 2) * 56 }); });
  const lines = $("#art-lines"), nodes = $("#art-nodes");
  pts.forEach((a) => pts.forEach((b) => {
    if (b.l === a.l + 1) { const e = document.createElementNS(ns, "line"); e.setAttribute("x1", a.x); e.setAttribute("y1", a.y); e.setAttribute("x2", b.x); e.setAttribute("y2", b.y); lines.appendChild(e); }
  }));
  pts.forEach((p, i) => {
    const c = document.createElementNS(ns, "circle");
    c.setAttribute("cx", p.x); c.setAttribute("cy", p.y); c.setAttribute("r", 9);
    c.setAttribute("fill", ["#39ff88", "#0fae63", "#b8ffd6", "#ffb547"][p.l]);
    if (!reduce) c.innerHTML = `<animate attributeName="opacity" values="1;.35;1" dur="${2 + (i % 4) * 0.6}s" repeatCount="indefinite"/>`;
    nodes.appendChild(c);
  });
})();

/* ---------- Canvas helper ---------- */
function fit(cv) {
  const dpr = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect();
  cv.width = r.width * dpr; cv.height = r.height * dpr;
  const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: r.width, h: r.height };
}
/* Runs one animation loop, paused while the tab is hidden */
function loop(draw) {
  const tick = () => { if (!document.hidden) draw(); requestAnimationFrame(tick); };
  tick();
}

/* ---------- Background: storm, ruined skyline, embers ---------- */
(function () {
  const cv = $("#bg"); let s, E = [], city = [], bolts = [], wait = 30;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function init() {
    s = fit(cv); city = []; bolts = [];
    [[0.5, "rgba(62,130,100,.28)"], [0.38, "rgba(24,78,56,.6)"], [0.26, "#03100a"]].forEach(([tall, color], layer) => {
      for (let x = -20; x < s.w; ) {
        const w = rnd(28, 80), h = rnd(s.h * tall * 0.35, s.h * tall);
        city.push({ x, w, h, color, layer, spire: Math.random() < 0.35, a: rnd(0, 35), b: rnd(0, 35), lit: Array.from({ length: 5 }, () => [rnd(6, w - 8), rnd(30, h)]) });
        x += w + rnd(2, 30);
      }
    });
    E = Array.from({ length: Math.min(110, Math.floor(s.w / 11)) }, () => ({ x: rnd(0, s.w), y: rnd(0, s.h), v: rnd(0.2, 0.9), r: rnd(0.6, 2.4) }));
  }
  function strike(x = rnd(0, s.w), y = 0, end = s.h * rnd(0.5, 0.8)) {
    const p = [[x, y]];
    while (y < end) { x += rnd(-38, 38); y += rnd(16, 42); p.push([x, y]); }
    return { p, life: 1 };
  }
  /* a main bolt plus a few side branches */
  function storm() {
    const main = strike(); bolts.push(main);
    for (let i = 0; i < 3; i++) {
      const [x, y] = main.p[Math.floor(rnd(1, main.p.length - 1))];
      bolts.push({ ...strike(x, y, y + rnd(60, 160)), thin: true });
    }
  }
  function draw() {
    const { ctx, w, h } = s; ctx.clearRect(0, 0, w, h);
    if (!reduce && --wait < 0) { storm(); wait = rnd(30, 70); }
    if (bolts.length) { ctx.fillStyle = `rgba(57,255,136,${bolts[0].life * 0.035})`; ctx.fillRect(0, 0, w, h); }
    ctx.shadowColor = "#00ff6a"; ctx.lineJoin = "round";
    for (const b of bolts) {
      ctx.beginPath(); b.p.forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.shadowBlur = 30; ctx.lineWidth = b.thin ? 2.5 : 6; ctx.strokeStyle = `rgba(30,255,110,${b.life})`; ctx.stroke();
      ctx.lineWidth = b.thin ? 0.8 : 2; ctx.strokeStyle = `rgba(215,255,228,${b.life})`; ctx.stroke();
      b.life -= 0.035;
    }
    bolts = bolts.filter((b) => b.life > 0);
    ctx.shadowBlur = 0; ctx.lineWidth = 1;
    for (const b of city) {
      const top = h - b.h;
      ctx.fillStyle = b.color; ctx.beginPath();
      ctx.moveTo(b.x, h); ctx.lineTo(b.x, top + b.a); ctx.lineTo(b.x + b.w * 0.35, top);
      ctx.lineTo(b.x + b.w * 0.55, top + 22); ctx.lineTo(b.x + b.w, top + b.b); ctx.lineTo(b.x + b.w, h); ctx.fill();
      if (b.spire) ctx.fillRect(b.x + b.w * 0.35, top - 45, 3, 48);
      if (b.layer === 2) {
        ctx.fillStyle = "rgba(57,255,136,.55)";
        b.lit.forEach(([x, y]) => ctx.fillRect(b.x + x, top + y, 3, 6));
      }
    }
    for (let i = 0; i < 14; i++) {
      const x = ((i * 0.618) % 1) * w, y = h * (0.12 + ((i * 0.377) % 1) * 0.5) + (reduce ? 0 : Math.sin(Date.now() / 1400 + i) * 9), r = 6 + (i % 4) * 4;
      ctx.fillStyle = "rgba(57,200,120,.3)"; ctx.beginPath();
      ctx.moveTo(x, y - r * 1.8); ctx.lineTo(x + r * 0.7, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.5, y - r * 0.2); ctx.fill();
    }
    E.forEach((e, i) => {
      e.y -= e.v; e.x += Math.sin((e.y + i * 40) / 50) * 0.3;
      if (e.y < -5) { e.y = h + 5; e.x = rnd(0, w); }
      ctx.fillStyle = i % 4 ? "rgba(57,255,136,.75)" : "rgba(255,170,60,.8)";
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, 7); ctx.fill();
    });
  }
  addEventListener("resize", () => { init(); if (reduce) draw(); });
  init();
  if (reduce) draw(); else loop(draw);
})();

/* ---------- Interactive neural network ---------- */
(function () {
  const cv = $("#net"); let s, nodes, edges, sig = [];
  const sizes = [4, 6, 6, 3], cols = ["#39ff88", "#0fae63", "#b8ffd6", "#ffb547"];
  function build() {
    s = fit(cv); nodes = []; edges = []; sig = [];
    sizes.forEach((n, l) => { for (let i = 0; i < n; i++) nodes.push({ l, x: (s.w * (l + 0.5)) / sizes.length, y: (s.h * (i + 1)) / (n + 1), glow: 0 }); });
    nodes.forEach((a) => nodes.forEach((b) => { if (b.l === a.l + 1) edges.push([a, b]); }));
  }
  function fire(from) {
    const start = from || nodes[Math.floor(Math.random() * sizes[0])];
    start.glow = 1;
    edges.filter((e) => e[0] === start).forEach((e) => sig.push({ e, t: 0 }));
  }
  function draw() {
    const { ctx, w, h } = s; ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(15,174,99,.28)";
    edges.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); });
    const next = [];
    sig.forEach((g) => {
      g.t += 0.018;
      const [a, b] = g.e, x = a.x + (b.x - a.x) * g.t, y = a.y + (b.y - a.y) * g.t;
      ctx.fillStyle = "#fff"; ctx.shadowColor = "#b8ffd6"; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
      if (g.t < 1) return next.push(g);
      b.glow = 1;
      if (b.l < sizes.length - 1 && Math.random() < 0.6) edges.filter((e) => e[0] === b).forEach((e) => Math.random() < 0.6 && next.push({ e, t: 0 }));
    });
    sig = next;
    nodes.forEach((n) => {
      n.glow *= 0.96;
      ctx.shadowColor = cols[n.l]; ctx.shadowBlur = 8 + n.glow * 24;
      ctx.fillStyle = cols[n.l]; ctx.globalAlpha = 0.65 + n.glow * 0.35;
      ctx.beginPath(); ctx.arc(n.x, n.y, 9 + n.glow * 4, 0, 7); ctx.fill();
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    });
  }
  function pointerFire(e) {
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const n = nodes.find((n) => Math.hypot(n.x - x, n.y - y) < 28);
    if (n && n.glow < 0.5) fire(n);
  }
  cv.addEventListener("pointermove", pointerFire);
  cv.addEventListener("pointerdown", (e) => { pointerFire(e); fire(); });
  addEventListener("resize", build);
  build(); loop(draw);
  if (!reduce) setInterval(() => { if (!document.hidden) fire(); }, 1400);
})();

/* ---------- Contact form (opens the email app) ---------- */
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target, status = $("#status");
  if (!f.checkValidity()) { status.textContent = "Please fill in your name, a valid email and a message."; f.reportValidity(); return; }
  const who = f.elements.name.value;
  const body = `${f.msg.value}\n\nFrom: ${who} (${f.email.value})`;
  location.href = `mailto:sayakbose26@gmail.com?subject=${encodeURIComponent("Portfolio message from " + who)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Your email app should open with the message ready to send.";
});

/* ---------- Jumping robot ---------- */
(function () {
  const bot = $(".bot");
  let jumping = false;
  function jump() {
    if (jumping) return;
    jumping = true;
    bot.animate([{ translate: "0 0" }, { translate: "0 -180px", offset: 0.45 }, { translate: "0 0", offset: 0.85 }, { translate: "0 -18px", offset: 0.93 }, { translate: "0 0" }],
      { duration: 900, easing: "ease-in-out" }).onfinish = () => { jumping = false; };
  }
  bot.addEventListener("click", jump);
  bot.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); jump(); } });
})();

/* ---------- Typing roles ---------- */
(function () {
  const el = $("#role"), roles = ["Machine Learning Engineer", "Deep Learning Enthusiast", "Neural Network Explorer"];
  if (reduce) return;
  let i = 0, n = roles[0].length, dir = -1;
  function step() {
    n += dir;
    el.textContent = roles[i].slice(0, n);
    let delay = dir > 0 ? 80 : 40;
    if (dir > 0 && n === roles[i].length) { dir = -1; delay = 1600; }
    else if (dir < 0 && n === 0) { dir = 1; i = (i + 1) % roles.length; }
    setTimeout(step, delay);
  }
  setTimeout(step, 1600);
})();
