/* ------------------------------------------------------------------
   SOUND. Every project has a material, and every material a small sound.
   The sounds are made by code. To use a real recording instead, put the
   file in a folder called "sounds" and write in projects.js:
   sound: "sounds/brick.mp3"
   ------------------------------------------------------------------ */
const Sound = (() => {
  const VOLUME = .8;
  let ctx = null, out = null, noise = null, on = false, last = 0;
  const files = {};
  try { on = localStorage.getItem("sound") === "1" } catch (e) {}

  const setup = c => {
    ctx = c; out = c.createGain(); out.gain.value = VOLUME;
    const soft = c.createDynamicsCompressor(); soft.threshold.value = -5; soft.ratio.value = 6; soft.attack.value = .002;
    out.connect(soft).connect(c.destination);
    noise = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  };
  const env = (g, t, peak, a, len) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0004, t + a + len) };
  /* a ringing part of a material: one tone that dies away */
  const tone = (t, f, len, peak, type = "sine", to = f, a = .001) => {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type;
    o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + a + len);
    env(g, t, peak, a, len); o.connect(g).connect(out); o.start(t); o.stop(t + a + len + .02);
  };
  /* the touch itself: a short piece of filtered noise */
  const rub = (t, kind, f, q, len, peak, a = .001) => {
    const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; b.type = kind; b.frequency.value = f; b.Q.value = q; env(g, t, peak, a, len);
    s.connect(b).connect(g).connect(out); s.start(t, Math.random() * .7, a + len + .02);
  };
  const MATERIALS = {
    metal:  (t, p, v) => { [[1, 1.5, .2], [2.76, 1, .13], [5.4, .55, .08], [8.93, .25, .05]].forEach(([r, l, g]) => tone(t, 410 * p * r, l, g * v)); rub(t, "highpass", 4000, .7, .02, .16 * v) },
    brick:  (t, p, v) => { tone(t, 390 * p, .07, .42 * v); tone(t, 905 * p, .045, .26 * v); tone(t, 1720 * p, .03, .14 * v); rub(t, "bandpass", 2300 * p, 1.2, .035, .5 * v) },
    wall:   (t, p, v) => [0, .055, .1].forEach((d, i) => MATERIALS.brick(t + d, p * [1, 1.12, .9][i], v * [.9, .6, .45][i])),
    wood:   (t, p, v) => { tone(t, 520 * p, .09, .42 * v); tone(t, 1310 * p, .045, .2 * v); rub(t, "bandpass", 1500, 2, .02, .35 * v) },
    paper:  (t, p, v) => { rub(t, "highpass", 2600 * p, .8, .05, .3 * v, .012); rub(t + .045, "bandpass", 4800 * p, .9, .07, .38 * v, .006) },
    cloth:  (t, p, v) => rub(t, "bandpass", 620 * p, .6, .15, .85 * v, .03),
    press:  (t, p, v) => { tone(t, 120 * p, .13, .6 * v, "sine", 62); rub(t, "bandpass", 900, .8, .05, .5 * v); rub(t + .1, "highpass", 3200, .7, .05, .13 * v, .01) },
    stamp:  (t, p, v) => { tone(t, 165 * p, .1, .55 * v, "sine", 80); rub(t, "bandpass", 1500, 1, .04, .5 * v) },
    bird:   (t, p, v) => { tone(t, 3300 * p, .06, .13 * v, "sine", 4300 * p, .008); tone(t + .1, 3900 * p, .08, .12 * v, "sine", 2900 * p, .008) },
    voice:  (t, p, v) => [[0, 730, 1090], [.11, 300, 2200]].forEach(([d, f1, f2]) => { [f1, f2].forEach((f, i) => { const o = ctx.createOscillator(), b = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = "sawtooth"; o.frequency.value = 135 * p; b.type = "bandpass"; b.frequency.value = f; b.Q.value = 9; env(g, t + d, (i ? .5 : .9) * v, .015, .1); o.connect(b).connect(g).connect(out); o.start(t + d); o.stop(t + d + .15) }) }),
    breath: (t, p, v) => { rub(t, "bandpass", 1100 * p, .7, .22, .4 * v, .12) },
    seeds:  (t, p, v) => { rub(t, "bandpass", 1900 * p, .5, .12, .22 * v, .05); for (let i = 0; i < 6; i++) tone(t + .04 + i * .022 + Math.random() * .015, 2300 + Math.random() * 2600, .025, .06 * v) },
    dots:   (t, p, v) => [0, 2, 4, 7].forEach((s, i) => tone(t + i * .035, 700 * p * 2 ** (s / 12), .04, .16 * v, "triangle")),
    screen: (t, p, v) => { tone(t, 880 * p, .16, .16 * v, "triangle"); tone(t + .05, 1320 * p, .2, .1 * v) },
    crowd:  (t, p, v) => [0, .035, .06, .1].forEach((d, i) => { rub(t + d, "bandpass", [1100, 1500, 950, 1300][i] * p, 1.4, .045, .5 * v); tone(t + d, [210, 250, 190, 230][i], .035, .14 * v) })
  };
  /* balance, so no material is louder than the others */
  const LEVEL = { metal: 1.14, brick: 4.44, wall: 1.67, wood: 4.0, paper: 3.4, cloth: 3.64, press: 2.11, stamp: 3.08, bird: 2.73, voice: 2.86, breath: 1.6, seeds: 3.0, dots: 4.0, screen: 2.73, crowd: 3.33, string: 1.54 };
  /* the threads: a plucked string, one note for each word */
  const NOTES = [196, 220, 246.94, 293.66, 329.63, 392, 440];
  const string = (t, f, v) => [1, 2, 3, 4, 5].forEach(h => tone(t, f * h * (1 + h * h * .0004), .95 / h, .3 * v / h));

  const ready = () => {
    if (!on) return false;
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return false; setup(new C()) }
    if (ctx.state === "suspended") ctx.resume();
    return ctx.state === "running";
  };
  const file = (src, v) => {
    if (files[src]) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = files[src]; g.gain.value = v; s.connect(g).connect(out); s.start(); return }
    if (files[src] === undefined) { files[src] = null; fetch(src).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).then(b => { files[src] = b; file(src, v) }).catch(() => {}) }
  };
  const play = (what, v = 1) => {
    if (!what || !ready()) return;
    const gap = ctx.currentTime - last; if (gap < .028) return;   // fast movement becomes a rattle, not a wall of noise
    last = ctx.currentTime; if (gap < .12) v *= .6;
    if (what.includes(".")) file(what, v); else if (MATERIALS[what]) MATERIALS[what](ctx.currentTime + .002, .95 + Math.random() * .1, v * LEVEL[what]);
  };
  return {
    play, MATERIALS, LEVEL, setup, string,
    pluck: (i, v = 1) => { if (ready()) string(ctx.currentTime + .002, NOTES[i % 7], Math.min(1, v) * LEVEL.string) },
    get on() { return on },
    set on(x) { on = x; try { localStorage.setItem("sound", x ? "1" : "0") } catch (e) {} if (x && !ready() && ctx) ctx.resume().then(() => Sound.play("wood")) }
  };
})();
