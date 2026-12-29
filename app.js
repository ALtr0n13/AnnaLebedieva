const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $("#main"), WORKS = PROJECTS.filter(p => !p.hidden);
const mode = SITE.home;   // "icon", "photo" or "slides", see projects.js

/* Icons: drawn on a 120 × 100 field, all in the accent colour */
const ICONS = {
  birdhouse: '<path d="M60 6L102 38H94V88H26V38H18Z"/><circle cx="60" cy="48" r="11" fill="var(--paper)"/><rect x="57" y="66" width="6" height="16" fill="var(--paper)"/>',
  nest: '<circle cx="30" cy="40" r="7"/><circle cx="52" cy="50" r="9"/><circle cx="78" cy="38" r="6"/><circle cx="100" cy="60" r="10"/><circle cx="64" cy="76" r="7"/><circle cx="22" cy="70" r="4"/>',
  protest: '<rect x="25" y="14" width="70" height="46"/><rect x="57" y="60" width="6" height="34"/>',
  neuron: '<path d="M60 50L20 18M60 50L104 22M60 50L16 80M60 50L100 86M60 50V94" stroke="var(--red)" stroke-width="6"/><circle cx="60" cy="50" r="18"/>',
  speech: '<rect x="14" y="42" width="9" height="16"/><rect x="31" y="30" width="9" height="40"/><rect x="48" y="12" width="9" height="76"/><rect x="65" y="34" width="9" height="32"/><rect x="82" y="22" width="9" height="56"/><rect x="99" y="44" width="9" height="12"/>',
  bricks: '<rect x="14" y="20" width="43" height="18"/><rect x="63" y="20" width="43" height="18"/><rect x="38" y="44" width="43" height="18"/><path d="M14 44H32V62H14ZM87 44H106V62H87Z"/><rect x="14" y="68" width="43" height="18"/><rect x="63" y="68" width="43" height="18"/>',
  dandelion: Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, x = 60 + 32 * Math.cos(a), y = 50 + 32 * Math.sin(a); return `<path d="M60 50L${x.toFixed(1)} ${y.toFixed(1)}" stroke="var(--red)" stroke-width="2"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7"/>` }).join(""),
  dots: ["0110", "1001", "1111", "1001", "1001"].map((r, y) => [...r].map((d, x) => `<circle cx="${33 + x * 18}" cy="${14 + y * 18}" r="${+d ? 7.6 : 2}"/>`).join("")).join(""),
  book: '<rect x="20" y="16" width="38" height="68"/><rect x="62" y="16" width="38" height="68"/>',
  breakout: '<path d="M18 16H76V38H54V84H18Z"/><rect x="72" y="50" width="34" height="30" transform="rotate(16 89 65)"/>',
  cast: '<path d="M52 8H68L100 68H20Z"/><rect x="57" y="68" width="6" height="28"/>',
  brick: '<rect x="12" y="26" width="96" height="48"/><path d="M24 40H84M24 50H96M24 60H70" stroke="var(--tile)" stroke-width="4"/>',
  willow: [30, 60, 90].map(x => [28, 72].map(y => `<ellipse cx="${x}" cy="${y}" rx="12" ry="19"/>`).join("")).join(""),
  quilt: '<path d="M57 47V8A42 42 0 0 0 18 47Z"/><path d="M63 47V8A42 42 0 0 1 102 47Z"/><path d="M57 53V92A42 42 0 0 1 18 53Z"/><circle cx="82" cy="72" r="17"/>',
  calendar: '<path d="M26 14H94V86H26Z"/><path d="M36 28H84M36 40H84M36 52H84M36 64H84M36 76H60" stroke="var(--tile)" stroke-width="5"/>',
  press: '<rect x="24" y="12" width="72" height="76"/><path d="M60 24L82 78H70L66 67H54L50 78H38ZM57 57H63L60 47Z" fill="var(--tile)" fill-rule="evenodd"/>'
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const img = (f, alt = "") => `<img src="img/${f}.webp" width="${SIZES[f][0]}" height="${SIZES[f][1]}" alt="${esc(alt)}" loading="lazy">`;
const icon = p => `<svg viewBox="0 0 120 100" fill="var(--red)" aria-hidden="true">${ICONS[p.icon]}</svg>`;
const art = p => mode === "photo" && p.images.length ? `<span class="art">${img(p.images[0][0])}</span>` : `<span class="art ic">${icon(p)}</span>`;
/* small copy of the first picture (img/small), fitted into a box of w × h */
const face = p => p.thumb || p.images.length && p.images[0][0];   // the picture of a project on the map
const peek = (p, w, h, shot) => { const f = shot || face(p), [x, y] = SIZES[f], s = Math.min(w / x, h / y); return `<img src="img/small/${f}.webp" width="${Math.round(x * s)}" height="${Math.round(y * s)}" alt="">` };
const url = p => "#/p/" + p.id;
const name = p => p.lang ? `<span lang="${p.lang}">${p.title}</span>` : p.title;
/* no word alone on the last line: the last two or three words stay together, also before a <br> */
const tie = (s, short = 12) => String(s).split("<br>").map(l => { const w = l.split(" "); let t = w.pop(); while (w.length > 1 && !/[<>]/.test(t + w[w.length - 1]) && (!t.includes("\u00a0") || t.length < short)) t = w.pop() + "\u00a0" + t; return [...w, t].join(" ") }).join("<br>");
const say = t => { $("#said").textContent = t };

/* ---- The list, in groups. Around a chosen word: only its projects, with the reason ---- */
const alone = p => p.group === p.title && WORKS.filter(q => q.group === p.group).length === 1;   // a project that is its own group, like WILLOW
/* the same as her Python: random.sample(word_list, length), here with 2 to 5 words */
const randomSlogan = () => { const bag = [...SLOGAN_WORDS], pick = Array.from({ length: 2 + Math.floor(Math.random() * 4) }, () => bag.splice(Math.floor(Math.random() * bag.length), 1)[0]);
  return NOT_TOGETHER.every(l => pick.some(w => l.includes(w))) ? randomSlogan() : pick.join(" ") };
const inGroup = (p, g) => p.group === g || !!(p.also || {})[g];   // a project can be in a second group, with the same link
const listHTML = (ps, held) => {
  const row = (p, g) => { const as = g && (p.also || {})[g]; return `<li><a href="${url(p)}" data-id="${p.id}"${as ? ` data-face="${as[1]}"` : ""}><span>${as ? as[0] : name(p)}</span>${held ? `<small>${tie(p.links[held])}</small>` : ""}</a></li>` };
  if (held) return `<ul class="names">${ps.map(p => row(p)).join("")}</ul>`;
  return `<ul class="names groups">${GROUPS.map(g => { const own = ps.filter(p => inGroup(p, g));
    if (alone(own[0])) return `<li><a class="solo" href="${url(own[0])}" data-id="${own[0].id}"><span>${name(own[0])}</span></a></li>`;
    const shut = CLOSED.includes(g);
    return `<li><button type="button" aria-expanded="${!shut}">${g}<sup>${own.length}</sup></button><ul${shut ? " hidden" : ""}>${own.map(p => row(p, g)).join("")}</ul></li>` }).join("")}</ul>`;
};
const wireGroups = root => $$(".groups button", root).forEach(b => {
  const ul = b.nextElementSibling;
  b.onclick = () => { ul.hidden = !ul.hidden; b.setAttribute("aria-expanded", !ul.hidden); Sound.play("wood", .8) };
});
/* on a phone the projects sound as they scroll past the middle */
const scrollSound = root => {
  if (!matchMedia("(hover:none)").matches || !("IntersectionObserver" in window)) return;
  let first = true;
  const eye = new IntersectionObserver(es => { if (!first) es.forEach(e => { if (e.isIntersecting) touchSound(e.target.dataset.id) }); first = false }, { rootMargin: "-45% 0px -54% 0px" });
  $$("a[data-id]", root).forEach(a => eye.observe(a));
};

/* ---- Videos: a still picture with a play button. Vimeo is only loaded when someone presses play ---- */
const wide = f => SIZES[f][0] / SIZES[f][1];
const film = ([f, c, id, time], full) => `<figure class="film${full ? " full" : ""}" style="aspect-ratio:${wide(f)}"><button type="button" data-v="${id}" aria-label="Play video, ${time}: ${esc(c)}">${img(f, c)}<span class="play-it"><i></i>${time}</span></button></figure>`;
/* auto: the reels on the home page play by themselves, without sound and in a loop. auto is the page they open: a click anywhere on the video goes there, like on the squares */
const playFilm = (b, auto) => {
  const id = b.dataset.v, fig = b.parentNode, link = "https://player.vimeo.com/video/" + id;   // the player also opens videos that are hidden on vimeo.com
  /* where another site may not be shown inside this one, there is a link instead */
  const no = e => { if (!/vimeo/.test(e.blockedURI)) return; removeEventListener("securitypolicyviolation", no); if (fig.isConnected && auto) return fig.replaceChildren(b.querySelector("img"), $("a", fig)); if (fig.isConnected) { fig.replaceChildren(b); b.outerHTML = `<a href="${link}" target="_blank" rel="noopener">${b.querySelector("img").outerHTML}<span class="play-it">Watch on Vimeo ↗</span></a>` } };
  addEventListener("securitypolicyviolation", no);
  if (auto) fig.style.background = `center/cover url("${b.querySelector("img").src}")`;   // the still picture stays until the video is there
  fig.innerHTML = `<iframe src="https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0${auto ? "&muted=1&loop=1&autopause=0" : ""}" title="${b.getAttribute("aria-label").replace("Play video", "Video").replace(/"/g, "&quot;")}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  if (auto) fig.insertAdjacentHTML("beforeend", `<a href="${auto}" aria-label="Open ${esc(fig.parentNode.dataset.name)}"></a>`); else fig.firstChild.focus();
};
const wireFilms = root => $$(".film button", root).forEach(b => b.onclick = () => playFilm(b));
/* reels start when you scroll to them. Who asked for less movement gets the play button */
const autoReels = root => {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const eye = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; eye.unobserve(e.target); const b = $(".film button", e.target); if (b) playFilm(b, e.target.dataset.to) }), { rootMargin: "200px 0px" });
  $$(".reel", root).forEach(r => eye.observe(r));
};
/* a project with reels shows them in the place of its squares: they play right there */
const reelsOf = p => (p.reels || []).map(([f, label]) => `<div class="reel" data-to="${url(p)}" data-name="${esc(p.full || p.title)}">${film(p.images.find(i => i[0] === f))}${label ? `<span class="t">${label}</span>` : ""}</div>`);

/* ---- The squares under the map: all the work, group by group. Around a chosen word: only its projects, with the reason ---- */
const slug = s => String(s).toLowerCase().replace(/\W+/g, "-").replace(/^-|-$/g, "") || "x";
const partId = (b, i) => /^[\x20-\x7e]+$/.test(b.title) ? slug(b.title) : "part-" + (i + 1);   // a title in another alphabet gets a number
const square = (p, [f, label, part, lang] = [], why) => `<a class="sq${why ? "" : p.wide ? " wide" : p.tall ? " tall" : ""}" href="${url(p)}${part && !why ? "/" + part : ""}" data-id="${p.id}"><span class="pic">${f ? `${p.wide && !why ? `<picture><source media="(max-width:760px)" srcset="img/sq/${f}.webp">` : ""}<img src="img/${p.uncut || p.wide && !why ? "" : "sq/"}${f}${p.tall && !why ? "_tall" : ""}.webp" width="640" height="${p.tall && !why ? 860 : 640}" alt="" loading="lazy">${p.wide && !why ? "</picture>" : ""}` : icon(p)}</span><span class="t"${lang ? ` lang="${lang}"` : ""}>${label || name(p)}</span>${why ? `<small>${tie(why)}</small>` : ""}</a>`;
const squaresOf = p => p.squares || [[face(p)]];
const worksHTML = held => {
  if (held) { const ps = WORKS.filter(p => p.links[held]); return `<div class="chosen"><h2>${WORDS[held].name}</h2><button type="button" class="all">← All projects</button></div>${ps.map(p => square(p, [squaresOf(p)[0][0]], p.links[held])).join("")}` }
  return GROUPS.map(g => {
    const own = WORKS.filter(p => inGroup(p, g)); if (!own.length) return "";
    const list = own.flatMap(p => { const as = p.group !== g && (p.also || {})[g]; return as ? [square(p, [as[1], as[0]])] : p.reels ? reelsOf(p) : squaresOf(p).map(s => square(p, s)) });
    return `<section class="group" id="g-${slug(g)}" style="--n:${own.some(p => p.wide) ? 4 : Math.min(4, list.length)}"><h2>${alone(own[0]) ? `<a href="${url(own[0])}">${own[0].full || g}</a>` : g}</h2>${list.join("")}</section>` }).join("");
};

/* ---- What you hear when you touch something ---- */
const touchSound = (id, v) => {
  const p = WORKS.find(q => q.id === id), w = Object.keys(WORDS).indexOf(id);
  if (p) Sound.play(p.sound, v); else if (w > -1) Sound.pluck(w, .45 * (v || 1));
};

/* ---- Connections: the list, and a map that hangs on springs ---- */
const MAP = [872, 593];   // the map is drawn for this size, and grows or shrinks as one piece
const SPRING = { home: 62, link: 72, also: 9, swing: 7.5, wind: .14 };   // swing: lower = bounces longer
let LAST = null;   // where everything was, so the map does not start again when you come back
function connections(first) {
  const K = Object.keys(WORDS), N = {}, EDGES = [];
  K.forEach((k, i) => N[k] = { id: k, word: true, hx: WORDS[k].x, hy: WORDS[k].y, mass: 2.2, soft: 1 - i * .05 });
  WORKS.forEach((p, i) => { N[p.id] = { id: p.id, hx: p.x, hy: p.y, mass: 1, soft: .8 + (i * 7 % 5) * .11 }; Object.keys(p.links).forEach((w, i) => EDGES.push({ a: p.id, b: w, c: i ? "also" : "main" })) });
  /* Projects that share three words: also dotted */
  WORKS.forEach((p, i) => WORKS.slice(i + 1).forEach(q => { const s = Object.keys(p.links).filter(w => q.links[w]); const onTheWay = s.some(w => { const d = (a, b, c, e) => Math.hypot(a - c, b - e), W = WORDS[w]; return d(p.x, p.y, W.x, W.y) + d(W.x, W.y, q.x, q.y) < d(p.x, p.y, q.x, q.y) * 1.04 });
    if (s.length > 2 && !onTheWay) EDGES.push({ a: p.id, b: q.id, c: "share" }) }));
  main.innerHTML = `<h1 class="sr">Projects and how they connect</h1><div class="home"><div class="stage"><div class="field"><svg aria-hidden="true">${EDGES.map(e => `<path class="${e.c}"/>`).join("")}</svg>
    ${K.map(k => `<button class="node word" type="button" aria-pressed="false" data-id="${k}">${WORDS[k].name}</button>`).join("")}
    ${WORKS.map(p => `<a class="node proj" draggable="false" href="${url(p)}" data-id="${p.id}"${p.about ? ` aria-description="${esc(p.about)}"` : ""}>${art(p)}<span class="t">${name(p)}</span></a>`).join("")}
    <div class="note" aria-hidden="true"></div></div></div><section class="works" aria-label="Projects"></section></div>`;
  const stage = $(".stage"), field = $(".field"), side = $(".works"), nodes = $$(".node", stage), all = Object.values(N);
  $$(".field>svg>path").forEach((el, i) => Object.assign(EDGES[i], { el, A: N[EDGES[i].a], B: N[EDGES[i].b], show: 0, mx: 0, my: 0, ux: 0, uy: 0 }));
  nodes.forEach(n => { N[n.dataset.id].el = n; $$("img", n).forEach(i => i.draggable = false) });
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches, touch = matchMedia("(hover:none)").matches;
  let held = WORDS[first] ? first : null, focus = null, mouse = null, drag = null, W = 0, H = 0, M = 1, raf = 0, before = 0;

  /* Where everything wants to be: its own place, or in a circle around the chosen word */
  /* On a small screen the places are close together: move them apart a little, so nothing overlaps when it comes to rest */
  const tidy = () => {
    const keep = n => { n.tx = Math.min(W - n.w, Math.max(n.w, n.tx)); n.ty = Math.min(H - n.h, Math.max(n.h, n.ty)) };
    all.forEach(keep);
    for (let round = 0, hit = true; hit && round < 400; round++) {
      hit = false;
      for (let i = 0; i < all.length; i++) for (let k = i + 1; k < all.length; k++) {
        const a = all[i], b = all[k], dx = a.tx - b.tx, dy = a.ty - b.ty, ox = a.w + b.w + 7 - Math.abs(dx), oy = a.h + b.h + 7 - Math.abs(dy);
        if (ox <= .5 || oy <= .5) continue; hit = true;
        if (ox < oy) { const s = Math.sign(dx || 1) * ox * .3; a.tx += s; b.tx -= s } else { const s = Math.sign(dy || 1) * oy * .3; a.ty += s; b.ty -= s }
        keep(a); keep(b);
      }
    }
  };
  let calm = 0;   // seconds since everything got a new place: first they fly there freely, then they start to push each other
  const aim = () => {
    const small = W < 460, bw = small ? W : Math.min(W, MAP[0] * M * 1.08), bh = small ? H : Math.min(H, MAP[1] * Math.max(M, .95));   // one close group in the middle; on a phone it fills the field
    all.forEach(n => { n.tx = W / 2 + (n.hx / 100 - .5) * bw; n.ty = H / 2 + (n.hy / 100 - .5) * bh; n.on = held ? 0 : 1 });
    if (held) {
      const c = N[held], ps = WORKS.filter(p => p.links[held]).map(p => [N[p.id], Math.atan2(p.y - c.hy, p.x - c.hx)]).sort((a, b) => a[1] - b[1]);
      c.tx = W / 2; c.ty = H / 2; c.on = 1;
      ps.forEach(([n], i) => { const a = ps[0][1] + i * 2 * Math.PI / ps.length; n.tx = W / 2 + (W / 2 - n.w - 6) * .82 * Math.cos(a); n.ty = H / 2 + (H / 2 - n.h - 6) * .82 * Math.sin(a); n.on = 1 });
    } else tidy();
    calm = 0;
  };
  const measure = () => {
    const w = field.clientWidth, h = field.clientHeight; if (!w || !h) return;
    field.classList.toggle("bare", w < 460 && !held);
    M = w < 460 ? .82 : Math.min(1.7, Math.max(.7, Math.min(w / MAP[0], h / 512))); field.style.setProperty("--m", M.toFixed(3));
    all.forEach(n => { n.w = n.el.offsetWidth / 2; n.h = n.el.offsetHeight / 2; const i = $(".art", n.el); n.up = i ? i.offsetHeight / 2 - n.h : 0;
      const t = i && !field.classList.contains("bare") ? $(".t", n.el).getBoundingClientRect().width / 2 : 0;
      n.bw = i ? Math.max(i.offsetWidth / 2, t) + 3 : n.w - 4; n.bh = i ? n.h + 2 : n.h * .78 });
    if (!W) all.forEach((n, i) => { const l = LAST && LAST[n.id]; n.x = l ? l[0] * w : w / 2 + Math.cos(i * 2.4) * 12; n.y = l ? l[1] * h : h / 2 + Math.sin(i * 2.4) * 12; n.vx = n.vy = 0; n.o = l ? l[2] : 0 });
    else if (w !== W || h !== H) all.forEach(n => { n.x *= w / W; n.y *= h / H });
    const fresh = !W; W = w; H = h; aim();
    if (fresh) EDGES.forEach(e => { e.mx = (e.A.x + e.B.x) / 2; e.my = (e.A.y + e.B.y) / 2 });
    wake();
  };

  /* The note: one sentence that comes out of a project or a word, and hangs on to it while you pull */
  const note = { el: $(".note", field), id: null, on: 0, o: 0, x: 0, y: 0, vx: 0, vy: 0, w: 0, h: 0, side: 0, wait: 0 };
  const tell = (id, wait, shot) => {   // shot: another picture, for a project that is in the list twice
    clearTimeout(note.wait); if (!id) { note.on = 0; return }
    note.wait = setTimeout(() => {
      const n = N[id], p = WORKS.find(q => q.id === id);
      if (note.id !== id || note.shot !== shot) {
        const bare = field.classList.contains("bare"), of = p ? [p] : WORKS.filter(q => q.links[id]).sort((a, b) => (Object.keys(b.links)[0] === id) - (Object.keys(a.links)[0] === id)), seen = of.filter(face);
        const pic = !seen.length ? "" : p ? peek(p, bare ? 195 : 273, bare ? 130 : 215, shot) : seen.slice(0, 3).map(q => peek(q, bare ? 78 : 94, 78)).join("");
        note.el.innerHTML = (pic && `<div class="peek">${pic}</div>`) + (p ? `<small>${esc(p.kind)}${p.year ? ", " + p.year : ""}</small>${p.about ? `<p>${tie(esc(p.about), 0)}</p>` : SITE.showGaps ? '<p><span class="gap">To add: one sentence</span></p>' : ""}`
          : `<small>${WORKS.filter(q => q.links[id]).length} projects</small>`);
        $$("img", note.el).forEach(i => i.onerror = () => { i.onerror = null; i.src = i.src.replace("img/small/", "img/") });   // no small copy yet: use the large one
        note.shot = shot; note.w = note.el.offsetWidth / 2; note.h = note.el.offsetHeight / 2; note.id = id; note.side = -1;
        const t = p && field.classList.contains("bare") && $(".t", n.el);   // on a phone the name hangs outside the icon
        n.nw = t ? Math.max(n.w, t.offsetWidth / 2) : n.w; n.nh = t ? t.offsetHeight : 0;
      }
      if (note.o < .05) { note.x = n.x; note.y = n.y; note.vx = note.vy = 0 }
      note.on = 1; wake();
    }, wait);
  };
  /* right, left, above or below: where it covers the least */
  const beside = (n, s) => {
    const gap = 10, x = n.x + [1, -1, 0, 0][s] * (n.nw + note.w + gap), y = n.y + [0, 0, -1, 1][s] * (n.h + note.h + gap) + (s === 3 ? n.nh : 0);
    return [Math.min(W - note.w, Math.max(note.w, x)), Math.min(H - note.h, Math.max(note.h, y))];
  };
  const covers = (n, s) => {
    const [x, y] = beside(n, s); let c = 0;
    all.forEach(m => { if (!m.on) return; const mw = m === n ? n.nw : m.w, mh = m === n ? n.nh : 0;   // its own name must stay readable too
      const a = Math.min(x + note.w, m.x + mw) - Math.max(x - note.w, m.x - mw), b = Math.min(y + note.h, m.y + m.h + mh) - Math.max(y - note.h, m.y - m.h);
      if (a > 0 && b > 0) c += a * b * (m === n ? 900 : m.el.classList.contains("on") ? 4 : 1) });
    return c + (touch && s === 3 ? 4000 : 0);   // not under your finger
  };
  const follow = dt => {
    const n = N[note.id]; if (!n) return false;
    if (note.on) {
      const c = [0, 1, 2, 3].map(s => covers(n, s)), best = c.indexOf(Math.min(...c));
      if (note.side < 0 || c[note.side] > c[best] + 2500) note.side = best;
    }
    const [tx, ty] = beside(n, Math.max(0, note.side));
    if (still) { note.x = tx; note.y = ty; note.o = note.on; note.vx = note.vy = 0 }
    else {
      if (note.on) for (let i = 0; i < 4; i++) { const d = dt / 4; note.vx += ((tx - note.x) * 190 - note.vx * 20) * d; note.vy += ((ty - note.y) * 190 - note.vy * 20) * d; note.x += note.vx * d; note.y += note.vy * d }
      note.o += (note.on - note.o) * Math.min(1, dt * (note.on ? 11 : 14));
    }
    /* what lies under the note steps back, so nothing is cut in half */
    let turning = false;
    all.forEach(m => {
      const under = note.on && m !== n && Math.abs(m.x - note.x) < m.w + note.w - 3 && Math.abs(m.y - note.y) < m.h + note.h - 3 ? 1 : 0, d = under - (m.hid || 0);
      m.hid = still || Math.abs(d) < .01 ? under : m.hid + d * Math.min(1, dt * 12) || 0; if (m.hid !== under) turning = true;
    });
    note.el.style.transform = `translate(${note.x.toFixed(1)}px,${note.y.toFixed(1)}px) translate(-50%,-50%) scale(${(.6 + .4 * note.o).toFixed(3)})`;
    note.el.style.opacity = note.o.toFixed(3); note.el.style.visibility = note.o < .02 ? "hidden" : "visible";
    return turning || Math.abs(note.on - note.o) > .004 || note.on && Math.abs(note.vx) + Math.abs(note.vy) > 4;
  };

  /* One small step of the springs */
  const step = dt => {
    all.forEach(n => { n.fx = (n.tx - n.x) * SPRING.home * n.soft; n.fy = (n.ty - n.y) * SPRING.home * n.soft });
    EDGES.forEach(e => {
      const { A, B } = e;
      if (e.c !== "share" && A.on && B.on) {   // linked things pull each other along
        const k = e.c === "main" ? SPRING.link : SPRING.also, dx = (A.tx - B.tx) - (A.x - B.x), dy = (A.ty - B.ty) - (A.y - B.y);
        A.fx += dx * k; A.fy += dy * k; B.fx -= dx * k / B.mass; B.fy -= dy * k / B.mass;
      }
      const cx = (A.x + B.x) / 2, cy = (A.y + A.up + B.y + B.up) / 2;   // the thread itself swings a little behind
      e.ux += ((cx - e.mx) * 420 - e.ux * 17) * dt; e.uy += ((cy - e.my) * 420 - e.uy * 17) * dt; e.mx += e.ux * dt; e.my += e.uy * dt;
    });
    calm += dt; const push = 70 * Math.min(1, Math.max(0, calm - .8) * 2);
    if (push) for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {   // nothing sits on top of anything else
      const a = all[i], b = all[j]; if (!a.on || !b.on) continue;
      const dx = a.x - b.x, dy = a.y - b.y, ox = a.w + b.w + 6 - Math.abs(dx), oy = a.h + b.h + 6 - Math.abs(dy);
      if (ox > 0 && oy > 0) { if (ox < oy) { const f = Math.sign(dx || 1) * ox * push; a.fx += f; b.fx -= f } else { const f = Math.sign(dy || 1) * oy * push; a.fy += f; b.fy -= f } }
    }
    all.forEach(n => {
      if (drag && drag.n === n) return;
      n.vx += (n.fx - n.vx * SPRING.swing) * dt; n.vy += (n.fy - n.vy * SPRING.swing) * dt; n.x += n.vx * dt; n.y += n.vy * dt;
      if (n.x < n.w) { n.x = n.w; n.vx *= -.45 } if (n.x > W - n.w) { n.x = W - n.w; n.vx *= -.45 }
      if (n.y < n.h) { n.y = n.h; n.vy *= -.45 } if (n.y > H - n.h) { n.y = H - n.h; n.vy *= -.45 }
    });
  };
  /* Dotted lines fade in when the mouse comes near them, and fade out behind it */
  const REACH = 210;
  const want = e => {
    if (e.c === "share" && held) return 0;   // around a chosen word only its own lines
    if (focus && (e.a === focus || e.b === focus)) return 1;
    if (e.c === "also" && held) return 1;
    if (!mouse || focus) return 0;
    const ax = e.A.x, ay = e.A.y, dx = e.B.x - ax, dy = e.B.y - ay, t = Math.min(1, Math.max(0, ((mouse[0] - ax) * dx + (mouse[1] - ay) * dy) / (dx * dx + dy * dy || 1)));
    return Math.min(1, 1.6 * Math.max(0, 1 - Math.hypot(mouse[0] - ax - t * dx, mouse[1] - ay - t * dy) / REACH));
  };
  /* Redaction: a word is worn like a photocopy, and gets clear when you come close */
  const CUTS = ["Redaction", "Redaction 20", "Redaction 35", "Redaction 50", "Redaction 70"];
  const read = n => {
    let c = 0;
    if (SITE.words !== "worn") { n.el.style.fontFamily = SITE.words === "clear" ? "Redaction, serif" : "var(--font)"; return }
    if (!touch && n.id !== held && n.id !== focus) {
      const d = mouse ? Math.hypot(mouse[0] - n.x, mouse[1] - n.y) : 999;
      c = d < 70 ? 0 : d < 120 ? 1 : d < 180 ? 2 : 3;
    }
    if (n.cut !== c) { n.cut = c; n.el.style.fontFamily = `"${CUTS[c]}", Redaction, serif` }
  };
  const draw = () => {
    K.forEach(k => read(N[k]));
    all.forEach(n => { n.el.style.transform = `translate(${n.x.toFixed(1)}px,${n.y.toFixed(1)}px) translate(-50%,-50%)`; n.el.style.opacity = (n.o * (1 - .94 * (n.hid || 0))).toFixed(3); n.el.style.visibility = n.o < .02 && !n.on ? "hidden" : "" });
    EDGES.forEach(e => {
      const x1 = e.A.x, y1 = e.A.y + e.A.up, x2 = e.B.x, y2 = e.B.y + e.B.up, qx = 2 * e.mx - (x1 + x2) / 2, qy = 2 * e.my - (y1 + y2) / 2;
      const at = (t, p, q, r) => (1 - t) * (1 - t) * p + 2 * t * (1 - t) * q + t * t * r;
      const inside = (n, t) => Math.abs(at(t, x1, qx, x2) - n.x) < n.bw && Math.abs(at(t, y1, qy, y2) - n.y) < n.bh;
      const edge = (n, from, to) => { let a = from, b = to; if (!inside(n, a)) return a; for (let i = 1; i <= 16; i++) { const t = from + (to - from) * i / 16; if (!inside(n, t)) { b = t; break } a = t } for (let i = 0; i < 5; i++) { const m = (a + b) / 2; inside(n, m) ? a = m : b = m } return b };
      const s = edge(e.A, 0, 1), u = edge(e.B, 1, 0), c = (p, q, r) => (1 - s) * (1 - u) * p + ((1 - s) * u + s * (1 - u)) * q + s * u * r;
      e.el.setAttribute("d", s >= u ? "" : `M${at(s, x1, qx, x2).toFixed(1)} ${at(s, y1, qy, y2).toFixed(1)}Q${c(x1, qx, x2).toFixed(1)} ${c(y1, qy, y2).toFixed(1)} ${at(u, x1, qx, x2).toFixed(1)} ${at(u, y1, qy, y2).toFixed(1)}`);
      e.el.style.opacity = (Math.min(e.A.o, e.B.o) * (e.c === "main" ? 1 : e.show)).toFixed(3);
    });
    LAST = Object.fromEntries(all.map(n => [n.id, [n.x / W, n.y / H, n.o]]));
  };
  const frame = now => {
    raf = 0; if (!stage.isConnected) return;
    const dt = Math.min(.032, (now - before) / 1000 || .016); before = now;
    if (still) { all.forEach(n => { if (!(drag && drag.n === n)) { n.x = n.tx; n.y = n.ty } n.vx = n.vy = 0; n.o = n.on }); EDGES.forEach(e => { e.mx = (e.A.x + e.B.x) / 2; e.my = (e.A.y + e.A.up + e.B.y + e.B.up) / 2; e.ux = e.uy = 0; e.show = want(e) }) }
    else for (let i = 0; i < 4; i++) step(dt / 4);
    let busy = !!drag;
    all.forEach(n => { n.o += (n.on - n.o) * Math.min(1, dt * 7); if (Math.abs(n.on - n.o) > .004 || Math.abs(n.vx) + Math.abs(n.vy) > 4) busy = true });
    EDGES.forEach(e => { const d = want(e) - e.show; e.show += d * Math.min(1, dt * 6); if (Math.abs(d) > .004 || Math.abs(e.ux) + Math.abs(e.uy) > 4) busy = true });
    if (follow(dt)) busy = true;
    draw(); if (busy) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && W) { before = performance.now(); raf = requestAnimationFrame(frame) } };

  /* Mouse and finger */
  const at = e => { const r = field.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] };
  stage.onpointermove = e => {
    const p = at(e), old = mouse;
    if (drag && drag.id === e.pointerId) {
      const n = drag.n, t = performance.now(), dt = Math.max(.008, (t - drag.t) / 1000), x = Math.min(W - n.w, Math.max(n.w, p[0] + drag.dx)), y = Math.min(H - n.h, Math.max(n.h, p[1] + drag.dy));
      if (!drag.moved && Math.hypot(p[0] - drag.x, p[1] - drag.y) < 6) return;
      if (!drag.moved) { drag.moved = true; n.el.setPointerCapture(e.pointerId); stage.classList.add("hold"); mark(n.id); touchSound(n.id, .8) }
      n.vx = n.vx * .5 + (x - n.x) / dt * .5; n.vy = n.vy * .5 + (y - n.y) / dt * .5; n.x = x; n.y = y; drag.t = t; mouse = p; return wake();
    }
    if (e.pointerType === "touch") return;
    mouse = p;
    if (old && !still) all.forEach(n => {   // things sway a little in the direction the mouse passes
      const d = Math.hypot(p[0] - n.x, p[1] - n.y); if (n.id === focus || d > 150) return;
      const f = SPRING.wind * (1 - d / 150) / n.mass; n.vx += Math.max(-60, Math.min(60, p[0] - old[0])) * f * 2; n.vy += Math.max(-60, Math.min(60, p[1] - old[1])) * f * 2;
    });
    wake();
  };
  let dropped = 0;
  const drop = e => {
    if (!drag || drag.id !== e.pointerId) return;
    const { n, moved, read: peek } = drag; drag = null; stage.classList.remove("hold");
    if (moved) { dropped = performance.now(); const v = Math.hypot(n.vx, n.vy), m = 1400; if (v > m) { n.vx *= m / v; n.vy *= m / v }
      /* let go: the thread it hangs on is plucked, harder when you pulled further */
      const w = n.word ? n.id : held || EDGES.find(x => x.a === n.id && x.c === "main").b; Sound.pluck(K.indexOf(w), .25 + Math.hypot(n.x - n.tx, n.y - n.ty) / 420);
      if (e.pointerType === "touch") { mouse = null; mark(null) } }
    else if (peek) { dropped = performance.now(); mark(null) }   // a finger that only wanted to read
    wake();
  };
  stage.onpointerup = stage.onpointercancel = drop;
  stage.onpointerleave = () => { if (!drag) { mouse = null; wake() } };
  stage.addEventListener("click", e => { if (performance.now() - dropped < 80) { e.preventDefault(); e.stopPropagation() } }, true);
  nodes.forEach(el => el.addEventListener("pointerdown", e => { if (e.button) return; const p = at(e), n = N[el.dataset.id]; drag = { n, id: e.pointerId, x: p[0], y: p[1], dx: n.x - p[0], dy: n.y - p[1], t: performance.now() };
    if (e.pointerType === "touch") { const d = drag; setTimeout(() => { if (drag === d && !d.moved) { d.read = true; mark(n.id); touchSound(n.id, .8) } }, 260) } }));
  stage.oncontextmenu = e => { if (touch && e.target.closest(".node")) e.preventDefault() };

  /* The squares, and choosing a word */
  const panel = () => {
    side.innerHTML = worksHTML(held); wireFilms(side); autoReels(side);
    const b = $(".all", side); if (b) b.onclick = () => { const w = held; choose(null); N[w].el.focus({ preventScroll: true }) };
  };
  const choose = k => {
    if (k) Sound.pluck(K.indexOf(k), .8);
    held = k; mark(null);
    K.forEach(w => N[w].el.setAttribute("aria-pressed", w === k));
    measure(); panel();
    say(k ? `${WORDS[k].name}: ${WORKS.filter(p => p.links[k]).length} projects` : "All projects");
    try { history.replaceState(null, "", k ? "#/w/" + k : "#/") } catch (e) {}
  };
  const mark = (id, shot) => {
    focus = id; tell(id, drag ? 0 : 130, shot);
    const near = new Set([id]); if (id) EDGES.forEach(e => { if (e.a === id) near.add(e.b); if (e.b === id) near.add(e.a) });
    stage.classList.toggle("pick", !!id);
    nodes.forEach(n => { n.classList.toggle("on", near.has(n.dataset.id)); n.classList.toggle("me", n.dataset.id === id) });
    EDGES.forEach(e => e.el.classList.toggle("on", e.a === id || e.b === id));
    $$("a", side).forEach(a => a.classList.toggle("me", a.dataset.id === id));
    wake();
  };
  function watch(n) {
    n.onpointerenter = e => { if (!drag && e.pointerType !== "touch") { mark(n.dataset.id, n.dataset.face); touchSound(n.dataset.id) } }; n.onpointerleave = () => { if (!drag) mark(null) };
    n.onfocus = () => { if (n.matches(":focus-visible")) mark(n.dataset.id, n.dataset.face) }; n.onblur = () => mark(null);
  }
  nodes.forEach(n => { watch(n); if (n.tagName === "BUTTON") n.onclick = () => choose(held === n.dataset.id ? null : n.dataset.id) });
  stage.onclick = e => { if (held && !e.target.closest(".node")) choose(null) };
  stage.onkeydown = e => { if (e.key !== "Escape") return; if (note.on) { tell(null); wake() } else if (held) choose(null) };
  if (held) N[held].el.setAttribute("aria-pressed", true);
  panel(); measure();
  new ResizeObserver(measure).observe(field);
  if (document.fonts) document.fonts.ready.then(measure);
}

/* ---- Slide show: one round through the projects, then it rests. Point at a title to see that project ---- */
const PER_PROJECT = 4, SECONDS = 3.2;
let ticking = 0;
function slides() {
  const all = WORKS.flatMap(p => p.images.length ? p.images.slice(0, PER_PROJECT).map(([f, c], i, a) => ({ p, f, c, n: i + 1, of: a.length })) : [{ p, n: 1, of: 1 }]);
  let at = 0, left = all.length, playing = !matchMedia("(prefers-reduced-motion:reduce)").matches, last = null;
  main.innerHTML = `<h1 class="sr">Projects</h1><div class="split"><section class="side" aria-label="Projects">${listHTML(WORKS)}</section>
    <section class="slides" aria-label="Slide show"><a class="screen" tabindex="-1"></a>
    <div class="under"><p><a class="ttl"></a> <span class="cap"></span></p><p class="ctl"><button type="button" data-d="-1" aria-label="Previous picture">←</button><span class="num"></span><button type="button" data-d="1" aria-label="Next picture">→</button><button type="button" class="play"></button></p></div></section></div>`;
  const root = $(".split"), side = $(".side"), screen = $(".screen"), play = $(".play");
  const word = () => play.textContent = playing ? "Pause" : "Play";
  const tick = () => { clearTimeout(ticking); if (playing) ticking = setTimeout(() => {
    if (!root.isConnected) return; if (document.hidden) return tick();
    if (--left < 1) { playing = false; return word() }   // after one round it stops, to save energy
    move(1);
  }, SECONDS * 1000) };
  const paint = quiet => {
    const s = all[at], old = $$(".screen > *");
    screen.insertAdjacentHTML("beforeend", s.f ? `<img src="img/${s.f}.webp" alt="${esc(s.c)}">` : `<span class="ico">${icon(s.p)}</span>`);
    const now = screen.lastElementChild; requestAnimationFrame(() => requestAnimationFrame(() => { now.classList.add("in"); old.forEach(o => { o.classList.remove("in"); setTimeout(() => o.remove(), 650) }) }));
    screen.setAttribute("aria-label", "Open " + s.p.title); $(".ttl").innerHTML = name(s.p); $(".ttl").href = screen.href = url(s.p); $(".cap").textContent = s.c || s.p.kind; $(".num").textContent = `${s.n} / ${s.of}`;
    if (s.p !== last) {
      $$("a[data-id]", side).forEach(a => a.classList.toggle("me", a.dataset.id === s.p.id));
      if (last && !quiet) touchSound(s.p.id, .8); last = s.p;
    }
    const next = all[(at + 1) % all.length]; if (next.f) new Image().src = `img/${next.f}.webp`;
    tick();
  };
  const move = d => { at = (at + d + all.length) % all.length; paint() };
  const to = id => { if (last.id === id) return; at = all.findIndex(s => s.p.id === id); paint(true) };
  $$(".ctl [data-d]").forEach(b => b.onclick = () => move(+b.dataset.d));
  play.onclick = () => { playing = !playing; left = all.length; word(); tick() };
  $$("a[data-id]", side).forEach(a => { a.onpointerenter = e => { if (e.pointerType !== "touch") { to(a.dataset.id); touchSound(a.dataset.id) } }; a.onfocus = () => { if (a.matches(":focus-visible")) to(a.dataset.id) } });
  root.onkeydown = e => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1) };
  wireGroups(side); scrollSound(side); word(); paint();
}

/* ---- One project ---- */
function project(id) {
  const p = WORKS.find(q => q.id === id); if (!p) return go();
  const i = WORKS.indexOf(p), prev = WORKS[(i + WORKS.length - 1) % WORKS.length], next = WORKS[(i + 1) % WORKS.length];
  /* pictures: the main one over the whole width, one more, then two next to each other. Nothing is cropped */
  const fig = ([f, c, id, time], full) => id ? film([f, c, id, time], full) : `<figure${full ? ' class="full"' : ""}><button type="button" aria-label="Enlarge: ${esc(c)}">${img(f, c)}</button></figure>`;
  const rows = (list, part) => { const pics = [], left = n => list.length - n, poster = x => x && !x[2] && wide(x[0]) < .8;
    for (let n = 0; n < list.length;) {
      /* exactly three posters after each other, or an odd number of pictures left: they share one row */
      if (n > 1 && (left(n) % 2 || !poster(list[n + 3])) && [0, 1, 2].every(i => poster(list[n + i]))) { pics.push(`<div class="trio">${list.slice(n, n + 3).map(x => fig(x)).join("")}</div>`); n += 3; continue }
      const r = wide(list[n][0]), two = n + 1 < list.length && !(n > 1 && r >= 1.5 && wide(list[n + 1][0]) < 1.2) && (n > 1 || r < (n ? 1.25 : 1) || part && n), row = list.slice(n, n + (two ? 2 : 1)); pics.push(row.map(x => fig(x, !two && r >= 1)).join("")); n += row.length }
    return pics };
  const pics = rows(p.images);
  /* a project that is a page of its own, like the nest map, runs right here. Its picture waits underneath until it is ready */
  if (p.embed) pics[0] = `<figure class="full live"><a href="${p.embed}" aria-label="Open the map">${img(...p.images[0])}</a><iframe src="${p.embed}" name="in-page" title="${esc(p.title)}: ${esc(p.kind)}"></iframe></figure>`;
  /* videos: a still picture first. Vimeo is only loaded when someone presses play */
  const films = (p.videos || []).map(([id, f, c, time]) => film([f, c, id, time], true));
  const slogan = `<div class="slogan"><label for="sl">Write your own slogan / test the font</label><textarea id="sl" rows="1" maxlength="60" spellcheck="false">better together</textarea><button type="button">Random slogan</button></div>`;
  const own = p.slogan ? slogan
    : p.tester ? `<div class="slogan ${p.tester.css}"><label for="sl">Type in ${p.tester.font}</label><textarea id="sl" rows="1" maxlength="60" spellcheck="false">${p.tester.text}</textarea>${p.tester.weight ? `<label class="wt">Weight <input type="range" min="1" max="100" value="${p.tester.weight}"></label>` : ""}</div>` : "";
  main.innerHTML = `<article class="page"><div class="top">${alone(p) ? `<h1 class="of">${p.full || name(p)}</h1>` : `<p class="of"><a href="#/g/${slug(p.group)}">${p.group}</a></p><h1>${name(p)}</h1>`}</div>
    <div class="cols"><div class="info"><div class="txt">${p.text.map(t => `<p>${tie(t)}</p>`).join("")}${p.action ? `<a class="go" href="${p.action[1]}"${/^http/.test(p.action[1]) ? ' target="_blank" rel="noopener"' : ""}>${p.action[0]}</a>` : ""}</div>
    ${p.year ? `<p class="yr">${p.year}</p>` : SITE.showGaps && p.gaps.includes("Year") ? '<p class="yr"><span class="gap">To add: Year</span></p>' : ""}</div>
    <div class="pics">${films.join("")}${films.length ? pics.join("") : pics.length ? pics[0] + own + pics.slice(1).join("") : `<div class="only">${icon(p)}</div>`}</div></div>
    ${(p.parts || []).map((b, i) => { const r = rows(b.images, true); return `<section class="cols part" id="part-${partId(b, i)}"><div class="info"><h2>${name(b)}</h2><div class="txt">${b.text.map(t => `<p>${tie(t)}</p>`).join("")}</div></div><div class="pics">${r[0]}${b.slogan ? slogan : ""}${r.slice(1).join("")}</div></section>` }).join("")}
    </article><nav class="more" aria-label="Other projects"><a href="${url(prev)}">← ${name(prev)}</a><a href="${url(next)}">${name(next)} →</a></nav>`;
  /* the text stays beside the pictures, when it fits on the screen */
  const infos = $$(".info"), stay = () => infos.forEach(i => i.classList.toggle("stay", i.offsetHeight < innerHeight - 40));
  stay(); if (document.fonts) document.fonts.ready.then(stay);
  const live = $(".live iframe"); if (live) {
    const off = () => { removeEventListener("message", ready); removeEventListener("securitypolicyviolation", shut) };
    const ready = e => { if (!live.isConnected) return off(); if (e.source !== live.contentWindow || e.data !== "nest-atlas") return; live.classList.add("in"); const a = $(".live a"); if (a) a.remove(); off() };
    const shut = e => { if (!live.isConnected) return off(); if (!/^(frame|child)-src/.test(e.effectiveDirective)) return; removeEventListener("securitypolicyviolation", shut); fetch(p.embed).then(r => r.ok ? r.text() : Promise.reject()).then(t => live.srcdoc = t).catch(() => {}) };
    addEventListener("message", ready); addEventListener("securitypolicyviolation", shut);
  }
  wireFilms(main);
  $$(".pics figure:not(.film) button").forEach(b => b.onclick = () => { const im = $("img", b), d = $("#box"); $("img", d).src = im.src; $("img", d).alt = im.alt; d.showModal() });
  const t = $("#sl"); if (t) {
    const fit = () => { t.style.height = "auto"; t.style.height = t.scrollHeight + "px" };
    t.oninput = () => { const c = t.value.replace(p.tester && p.tester.star ? /[^a-z*\s]/gi : /[^a-z\s]/gi, ""); if (c !== t.value) t.value = c; fit() };
    if (p.tester) { if (p.tester.weight) $(".wt input").oninput = e => { t.style.fontWeight = e.target.value; fit() } }
    else $(".slogan button").onclick = () => { t.value = randomSlogan(); fit() };
    fit(); document.fonts && document.fonts.load(p.tester ? `40px "${p.tester.font}"` : "40px PROTEST").then(fit);
  }
}
function about() {
  main.innerHTML = `<div class="about"><h1 class="sr">About</h1><div class="big">${SITE.statement.map(t => `<p>${tie(t)}</p>`).join("")}</div>
    <div class="cv">${CV.map(([title, rows]) => `<section><h2>${title}</h2><ul>${rows.map(([when, what]) => `<li><span>${when !== "?" ? when : SITE.showGaps ? '<span class="gap">To add: Year</span>' : ""}</span><span>${tie(what)}</span></li>`).join("")}</ul></section>`).join("")}
    <section><h2>Contact</h2><ul><li><span>Email</span><span><a href="mailto:${SITE.email}">${SITE.email}</a></span></li><li><span>Instagram</span><span><a href="https://www.instagram.com/${SITE.instagram}/" target="_blank" rel="noopener">@${SITE.instagram}</a></span></li></ul></section></div></div>`;
}

/* ---- Moving between pages ---- */
function go() {
  const h = location.hash.replace(/^#\/?/, ""), [a, b, c] = h.split("/");
  if (h === "main") return;
  const p = a === "p" && WORKS.find(q => q.id === b), v = p ? "p" : a === "about" ? a : "home", word = a === "w" && WORDS[b] ? b : null, cat = a === "g" && GROUPS.find(g => slug(g) === b) || null;
  const show = v === "home" && (mode === "slides" && !word ? "slides" : "map");
  clearTimeout(ticking);
  document.body.dataset.view = v;
  document.title = (p ? p.title + ", " : v === "about" ? "About, " : "") + "Anna Lebedieva";
  v === "about" ? $(".abt").setAttribute("aria-current", "page") : $(".abt").removeAttribute("aria-current");
  p ? project(b) : v === "about" ? about() : show === "slides" ? slides() : connections(word);
  return cat ? $("#g-" + b) : p && c ? $("#part-" + c) : null;   // the place on the page where the link goes
}
/* coming back to the home page with the back button: at the same place as before */
let homeAt = 0, clicked = false;
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
addEventListener("scroll", () => { if (document.body.dataset.view === "home") homeAt = scrollY }, { passive: true });
addEventListener("click", e => { const l = e.target.closest && e.target.closest('a[href^="#/"]'); if (!l) return; clicked = true; setTimeout(() => clicked = false, 400); if (l.classList.contains("name") && l.hash === (location.hash || "#/")) scrollTo(0, 0) });
const land = (place, y) => { if (place) place.scrollIntoView({ behavior: "instant" }); else scrollTo({ top: y, behavior: "instant" }) };
/* the list travels to its new place instead of jumping */
const glideTo = f => { if (document.startViewTransition && !matchMedia("(prefers-reduced-motion:reduce)").matches) { const t = document.startViewTransition(f); t.ready.catch(() => {}); t.finished.catch(() => {}) } else f() };
Sound.on = false;   // there is no sound button now, so the site is silent. The sounds are still in sound.js
$("#close").onclick = () => $("#box").close();
$("#box").onclick = e => { if (e.target.id === "box" || e.target.tagName === "IMG") $("#box").close() };
$(".skip").onclick = e => { e.preventDefault(); const w = $(".works a"); w ? w.focus() : main.focus() };
addEventListener("hashchange", () => { if (location.hash === "#main") return; const y = clicked ? 0 : homeAt; clicked = false; glideTo(() => { const place = go(); land(place, document.body.dataset.view === "home" ? y : 0); main.focus({ preventScroll: true }) }) });
land(go(), 0);
