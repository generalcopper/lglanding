const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const script = readFileSync(join(__dirname, '../public/brand-videos.js'), 'utf8');

class Events {
  constructor() { this.events = new Map(); }
  addEventListener(name, fn) {
    if (!this.events.has(name)) this.events.set(name, new Set());
    this.events.get(name).add(fn);
  }
  removeEventListener(name, fn) { this.events.get(name)?.delete(fn); }
  emit(name, props = {}) { this.events.get(name)?.forEach(fn => fn({ type: name, ...props })); }
}
function fixture({ reduced = false, hidden = false, observer = true } = {}) {
  const document = new Events(), window = new Events(), motion = new Events();
  let insideGesture = false, io;
  Object.assign(motion, { matches: reduced });
  Object.assign(window, { innerWidth: 390, innerHeight: 844, matchMedia: () => motion });
  document.hidden = hidden;
  class Video extends Events {
    constructor(left = 0) {
      super();
      this.attrs = new Map();
      this.classes = new Set();
      this.classList = { add: n => this.classes.add(n), remove: n => this.classes.delete(n) };
      this.paused = true; this.plays = 0; this.loads = 0; this.left = left; this.policyBlocked = false;
      this.sources = ['video/mp4', 'video/webm'].map(type => ({
        type, value: '/clip.' + type.split('/')[1],
        getAttribute() { return this.value; },
        removeAttribute() { this.value = null; }
      }));
    }
    hasAttribute(name) { return this.attrs.has(name); }
    getAttribute(name) { return this.attrs.get(name); }
    setAttribute(name, value) { this.attrs.set(name, value); }
    removeAttribute(name) { this.attrs.delete(name); }
    querySelectorAll() { return this.sources.filter(s => s.value !== null); }
    getBoundingClientRect() { return { left: this.left, right: this.left + 350, top: 100, bottom: 700, width: 350, height: 600 }; }
    closest() { return { getBoundingClientRect: () => ({ left: 0, right: 390, top: 0, bottom: 844 }) }; }
    load() { this.loads++; }
    pause() { this.paused = true; this.emit('pause'); }
    play() {
      this.plays++;
      assert.equal(this.muted, true);
      assert.equal(this.defaultMuted, true);
      assert.equal(this.playsInline, true);
      assert.equal(this.controls, false);
      assert.ok(this.sources.every(s => s.src));
      if (this.policyBlocked && !insideGesture) return Promise.reject({ name: 'NotAllowedError' });
      if (this.deferPlay) return new Promise((resolve, reject) => { this.resolvePlay = resolve; this.rejectPlay = reject; });
      this.paused = false;
      this.emit('playing');
      return Promise.resolve();
    }
  }
  const videos = [new Video(), new Video(500)];
  document.dispatchEvent = event => document.emit(event.type);
  document.querySelectorAll = () => videos;
  document.querySelector = () => null;
  if (observer) {
    window.IntersectionObserver = true;
    io = {
      observe() {}, unobserve() {},
      send(video, ratio) { this.callback([{ target: video, isIntersecting: ratio > 0, intersectionRatio: ratio }]); }
    };
  }
  const context = { window, document, Map, Event, setTimeout, clearTimeout, cancelAnimationFrame() {}, requestAnimationFrame: fn => { fn(); return 1; } };
  if (observer) context.IntersectionObserver = class {
    constructor(callback) { io.callback = callback; return io; }
  };
  function start() { runInNewContext(script, context); }
  function gesture() {
    insideGesture = true;
    document.emit('touchend');
    insideGesture = false;
  }
  return { window, document, motion, videos, io, Video, start, gesture };
}
const settle = async () => { await Promise.resolve(); await Promise.resolve(); };

test('loads and plays only the visible card, with inline muted playback', async () => {
  const f = fixture(); f.start(); await settle();
  assert.equal(f.videos[0].plays, 1);
  assert.equal(f.videos[0].loads, 1);
  assert.ok(f.videos[0].classes.has('is-playing'));
  assert.equal(f.videos[1].plays, 0);
  assert.equal(f.videos[1].loads, 0);
  f.document.emit('click'); await settle();
  assert.equal(f.videos[0].plays, 1, 'playing videos must not restart on every click');
});
test('rejected autoplay retries synchronously on a real gesture, without polling', async () => {
  const f = fixture(); f.videos[0].policyBlocked = true; f.start(); await settle();
  assert.equal(f.videos[0].plays, 1);
  assert.equal(f.videos[0].classes.has('is-playing'), false);
  f.videos[0].emit('canplay'); f.videos[0].emit('loadeddata'); await settle();
  assert.equal(f.videos[0].plays, 1);
  f.gesture(); await settle();
  assert.equal(f.videos[0].plays, 2);
  assert.equal(f.videos[0].paused, false, 'gesture activation must not be deferred');
  assert.ok(f.videos[0].classes.has('is-playing'));
});
test('pauses offscreen, hidden and cached pages and resumes on return', async () => {
  const f = fixture(); f.start(); await settle();
  f.videos[0].left = -500; f.io.send(f.videos[0], 0);
  assert.equal(f.videos[0].paused, true);
  assert.equal(f.videos[0].classes.has('is-playing'), false);
  f.videos[1].left = 0; f.io.send(f.videos[1], 1); await settle();
  assert.equal(f.videos[1].paused, false);
  f.document.hidden = true; f.document.emit('visibilitychange');
  assert.ok(f.videos.every(v => v.paused));
  f.document.hidden = false; f.document.emit('visibilitychange'); await settle();
  assert.equal(f.videos[1].paused, false);
  f.window.emit('pagehide');
  assert.ok(f.videos.every(v => v.paused));
  f.window.emit('pageshow'); await settle();
  assert.equal(f.videos[1].paused, false);
});
test('reduced motion and initial backgrounding do not download video', async () => {
  for (const options of [{ reduced: true }, { hidden: true }]) {
    const f = fixture(options); f.start(); f.gesture(); await settle();
    assert.ok(f.videos.every(v => v.loads === 0 && v.plays === 0));
    f.motion.matches = false; f.document.hidden = false; f.motion.emit('change'); await settle();
    assert.equal(f.videos[0].paused, false);
  }
});
test('late rejection from an offscreen attempt cannot block a newer gesture', async () => {
  const f = fixture(); f.videos[0].deferPlay = true; f.start();
  const rejectOld = f.videos[0].rejectPlay;
  f.videos[0].left = -500; f.io.send(f.videos[0], 0);
  f.videos[0].deferPlay = false; f.videos[0].left = 0; f.gesture();
  rejectOld({ name: 'NotAllowedError' }); await settle();
  assert.equal(f.videos[0].paused, false);
  assert.ok(f.videos[0].classes.has('is-playing'));
});
test('extra carousel cards join lifecycle tracking and detach cleanly', async () => {
  const f = fixture(); f.start(); await settle();
  const video = new f.Video();
  const card = { querySelector: () => video, classList: { add() {} } };
  f.window.lgObserveBrandCard(card, true); await settle();
  assert.equal(video.paused, false);
  f.window.lgObserveBrandCard(card, false);
  const calls = video.plays;
  f.gesture(); await settle();
  assert.equal(video.paused, true);
  assert.equal(video.plays, calls);
  assert.equal([...video.events.values()].reduce((n, listeners) => n + listeners.size, 0), 0);
});
test('cards use only native video previews with MP4 first and lazy sources', () => {
  const html = readFileSync(join(__dirname, '../public/index.html'), 'utf8');
  const videos = [...html.matchAll(/<video\b[^>]*\bclass="card-video"[^>]*>[\s\S]*?<\/video>/g)].map(m => m[0]);
  assert.equal(videos.length, 4);
  assert.doesNotMatch(html, /card-video-poster|\.card-video\.is-playing/);
  assert.doesNotMatch(html, /^\s*\.card-video\{[^}]*opacity/m);
  for (const video of videos) {
    assert.match(video, /poster="[^"]+\.webp"/);
    assert.match(video, /muted loop playsinline webkit-playsinline/);
    assert.match(video, /<source data-src="[^"]+\.mp4" type="video\/mp4">\s*<source data-src="[^"]+\.webm"/);
    assert.doesNotMatch(video, /\scontrols(?:\s|=|>)/);
  }
  assert.ok(html.indexOf('/brand-videos.js?') < html.indexOf('/brand-rail.js?'));
});

test('waits for the initial rail and hash position before choosing video sources', async () => {
  const f = fixture();
  f.document.readyState = 'interactive';
  f.start();
  assert.ok(f.videos.every(v => !v.loads && !v.plays));
  f.videos[0].left = -500;
  f.videos[1].left = 0;
  f.document.emit('DOMContentLoaded');
  await settle();
  assert.equal(f.videos[0].loads, 0);
  assert.equal(f.videos[1].loads, 1);
  assert.equal(f.videos[1].plays, 1);
});

test('signals the home once after all initially visible video frames, without touching posters', async () => {
  const f = fixture();
  const [active, side] = f.videos;
  side.left = 0;
  let ready = 0;
  f.document.addEventListener('lg:cards-ready', () => ready++);
  for (const video of [active, side]) {
    video.poster = '/original.webp';
    video.requestVideoFrameCallback = fn => { video.present = fn; return 1; };
  }
  f.start(); await settle();
  assert.equal(ready, 0, 'playing alone cannot dismiss the loader');
  active.present();
  assert.equal(ready, 0, 'the second visible card is still decoding');
  side.present();
  assert.equal(ready, 1);
  f.io.send(active, 0);
  f.io.send(active, 1); await settle();
  assert.equal(ready, 1);
  assert.equal(active.loads, 1);
  assert.equal(active.poster, '/original.webp');
});

test('blocked, failed or offscreen clips cannot keep the loader open', async () => {
  for (const mode of ['blocked', 'error', 'offscreen', 'reduced', 'hidden']) {
    const f = fixture({ reduced: mode === 'reduced', hidden: mode === 'hidden' });
    const video = f.videos[0];
    let ready = 0, cancelled = false;
    f.document.addEventListener('lg:cards-ready', () => ready++);
    video.policyBlocked = mode === 'blocked';
    video.requestVideoFrameCallback = () => 1;
    video.cancelVideoFrameCallback = () => { cancelled = true; };
    f.start(); await settle();
    if (mode === 'error') video.emit('error');
    if (mode === 'offscreen') f.io.send(video, 0);
    if (mode === 'error' || mode === 'offscreen') assert.ok(cancelled);
    assert.equal(ready, 1, mode);
  }
});

test('home opens without a blocking loader and uses a small LG logo', () => {
  const html = readFileSync(join(__dirname, '../public/index.html'), 'utf8');
  assert.doesNotMatch(html, /id="lg-loader"|role="progressbar"|lg-spin/);
  const headerLogo = html.match(/<header[^>]*>[\s\S]*?<img src="([^"]+)"/)[1];
  assert.equal(headerLogo, '/logo-lg-trading.webp');
  const bytes = readFileSync(join(__dirname, '../public', headerLogo));
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  assert.ok(bytes.length < 10000);
  assert.doesNotMatch(html + script, /--still|has-frame|brand-arrival|card-video-overlay::before/);
});

test('both 3D scenes preload the built module and retain their failure paths', () => {
  for (const page of ['index', 'lavora-con-noi']) {
    const html = readFileSync(join(__dirname, '../public', page + '.html'), 'utf8');
    const entry = html.match(/<script type="module" src="(\/lg3d\/[^"]+\.js)" onerror="([^"]+)"/);
    assert.ok(entry);
    assert.ok(html.includes('rel="modulepreload" href="' + entry[1] + '"'));
    assert.match(entry[2], page === 'index' ? /lgRingFallback/ : /remove\('has-ring'\)/);
    assert.match(html, /getContext\('webgl2'/);
    assert.ok(readFileSync(join(__dirname, '../public', entry[1])).length);
  }
  const html = readFileSync(join(__dirname, '../public/index.html'), 'utf8');
  assert.match(html, /window\.lgPrepareRail\(\)/);
  assert.match(html, /window\.lgRestoreClips\(\)/);
  assert.match(html, /window\.lgStartRail\(\)/);
  for (const id of ['bionee', 'ilovepaghe', 'cedoly', 'picking']) {
    const clip = join(__dirname, '../public/card-' + id);
    assert.equal(readFileSync(clip + '.mp4').toString('ascii', 4, 8), 'ftyp');
    assert.equal(readFileSync(clip + '.webp').toString('ascii', 8, 12), 'WEBP');
  }
});

test('each work section has media and keeps its videos lazy, silent and inline', () => {
  const html = readFileSync(join(__dirname, '../public/index.html'), 'utf8');
  assert.equal((html.match(/class="work-item"/g) || []).length, 5);
  assert.equal((html.match(/class="work-media"/g) || []).length, 5);
  const videos = html.split('id="cosa-facciamo"')[1].split('</section>')[0].match(/<video\b[^>]*>/g);
  assert.equal(videos.length, 3);
  for (const video of videos) {
    assert.match(video, /data-src="[^"]+\.mp4"/);
    assert.match(video, /muted loop playsinline/);
    assert.match(video, /preload="none"/);
    assert.doesNotMatch(video, /\ssrc=|\sautoplay/);
  }
});

test('both browser thumbnails use three fixed controls without tiling the toolbar on mobile', () => {
  const html = readFileSync(join(__dirname, '../public/index.html'), 'utf8');
  assert.equal((html.match(/class="site"/g) || []).length, 2);
  const rules = [...html.matchAll(/\.site::before\s*\{([^}]+)\}/g)].map(match => match[1]);
  const toolbar = rules.join('\n');
  assert.match(toolbar, /border-radius:\s*50%/);
  assert.doesNotMatch(toolbar, /background-size|gradient\(/);
  const shadows = [...toolbar.matchAll(/box-shadow:\s*([^;]+)/g)];
  assert.equal(shadows.length, 1);
  assert.equal(shadows[0][1].split(',').length, 2);
});

test('home uses a small PNG for the browser icon to avoid decoding the full source during startup', () => {
  const html = readFileSync(join(__dirname, '../public/index.html'), 'utf8');
  const icon = html.match(/<link rel="icon"[^>]*href="([^"]+)"/)[1];
  const bytes = readFileSync(join(__dirname, '../public', decodeURIComponent(icon)));
  assert.equal(bytes.toString('ascii', 1, 4), 'PNG');
  assert.ok(bytes.readUInt32BE(16) <= 256 && bytes.readUInt32BE(20) <= 256);
});

test('starts the selected clip before neighbours but never delays a gesture', async () => {
  for (const gesture of [false, true]) {
    const f = fixture();
    const [side, active] = f.videos;
    active.left = 0;
    f.document.querySelector = selector => selector === '.card.is-current .card-video' ? active : null;
    let present;
    active.requestVideoFrameCallback = fn => { present = fn; return 1; };
    f.start(); await settle();
    assert.equal(active.plays, 1);
    assert.equal(side.loads, 0);
    if (gesture) f.gesture();
    else present();
    assert.equal(side.plays, 1);
    assert.equal(active.plays, 1);
  }
});

test('careers zoom returns from white after scrolling to the offer, even on a delayed first frame', async () => {
  const { scrollLoop } = await import('../sorgenti-3d/src/vacancy-loop.js');
  const pending = [], reduced = { matches: false };
  let target = 1, position = 1, time = 0, visible = true;
  const wake = scrollLoop({
    initial: 1, progress: () => target, canRun: () => visible, reduced,
    request: callback => pending.push(callback),
    paint(value, dt) {
      assert.ok(dt >= 0 && dt <= .05);
      assert.ok(value >= 0 && value <= 1);
      position = value;
      wake(); // A header or visibility callback cannot start another loop mid-frame.
    }
  });
  const frame = timestamp => {
    assert.equal(pending.length, 1);
    pending.shift()(timestamp);
  };
  wake();
  frame(0);
  assert.equal(pending.length, 0);
  for (let i = 0; i < 5; i++) {
    target = 0;
    wake(); wake();
    frame(time);
    assert.ok(position < 1);
    frame(time - 1);
    for (let j = 0; j < 65; j++) frame(time += 17);
    assert.equal(position, 0);
    target = 1;
    for (let j = 0; j < 90 && pending.length; j++) frame(time += 17);
    assert.equal(position, 1);
    assert.equal(pending.length, 0);
  }
  visible = false;
  wake();
  assert.equal(pending.length, 0);
  visible = true;
  reduced.matches = true;
  target = 0;
  wake(); frame(time);
  assert.equal(position, 0);
  assert.equal(pending.length, 0);
});

test('both opening scenes paint with the exact local variable font from the first response', () => {
  const font = readFileSync(join(__dirname, '../public/geist-latin.woff2'));
  for (const page of ['index.html', 'lavora-con-noi.html']) {
    const html = readFileSync(join(__dirname, '../public', page), 'utf8');
    const head = html.split('</head>')[0];
    const face = head.match(/@font-face\s*{[^}]*font-family:'Geist';[^}]+}/)?.[0];
    const inline = face?.match(/data:font\/woff2;base64,([A-Za-z0-9+/=]+)/);
    assert.ok(inline, page);
    assert.deepEqual(Buffer.from(inline[1], 'base64'), font);
    assert.doesNotMatch(head, /\/geist-latin\.woff2/);
    assert.match(face, /font-weight:400 600/);
  }
});

test('studio lighting covers every mip level sampled by the card materials', () => {
  const src = join(__dirname, '../sorgenti-3d/src');
  const studio = readFileSync(join(src, 'studio.bin'));
  const samples = 6 * 3 * [64, 32, 16, 8].reduce((sum, size) => sum + size * size, 0);
  assert.equal(studio.length, samples);
  assert.ok(studio.some(value => value > 220) && studio.every(value => value > 0));
  for (const file of ['ring.js', 'vacancy.js']) {
    const shader = readFileSync(join(src, file), 'utf8');
    const values = [...shader.matchAll(/\broughness:\s*([\d.]+)/g)].map(m => Number(m[1]));
    assert.ok(values.length > 0);
    for (const r of values) assert.ok(5 * r * (2 - r) >= 2, 'Bake sharper mips for ' + file);
  }
});

test('header preserves the original reveal thresholds independently of colour changes', async () => {
  const { headerState } = await import('../sorgenti-3d/src/header-state.js');
  const sample = headerState(0, false);
  assert.equal(sample(160, 200, [], false).hidden, false);
  assert.equal(sample(240, 200, [], false).hidden, false);
  assert.equal(sample(241, 200, [], false).hidden, true);
  assert.equal(sample(235, 200, [[20, 800]], false).hidden, true);
  assert.deepEqual(sample(234, 200, [[34, 810]], false), { hidden: false, compact: true, light: true });
  assert.equal(sample(340, 200, [[34, 800]], true).hidden, false);
  assert.deepEqual(sample(0, 200, [], false), { hidden: false, compact: false, light: false });
  const policy = headerState(0, true);
  assert.equal(policy(150, 24, [], false).hidden, true);
  assert.equal(policy(149, 24, [], false).hidden, false);
});

test('parcels settle, wake on reverse and stay complete with reduced motion', async () => {
  const { scrollLoop } = await import('../sorgenti-3d/src/vacancy-loop.js');
  const pending = [], reduced = { matches: false };
  let target = 1, value;
  const wake = scrollLoop({
    initial: 1, progress: () => target, canRun: () => true, reduced, reducedPosition: 1,
    request: fn => pending.push(fn), paint: position => { value = position; }
  });
  wake(); wake();
  pending.shift()(0);
  assert.equal(value, 1);
  assert.equal(pending.length, 0);
  target = 0;
  wake(); pending.shift()(50);
  assert.ok(value < 1 && value > 0);
  const before = value;
  pending.shift()(49);
  assert.equal(value, before);
  reduced.matches = true;
  pending.shift()(90);
  assert.equal(value, 1);
  assert.equal(pending.length, 0);
});

test('all headers use the small logo, one script and the same font before layout', () => {
  const sources = new Set();
  for (const page of ['index', 'lavora-con-noi', 'privacy-policy', 'cookie-policy']) {
    const html = readFileSync(join(__dirname, '../public', page + '.html'), 'utf8');
    const header = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/)[0];
    assert.match(header, /src="\/logo-lg-trading\.webp"[^>]+width="320" height="257"/);
    const script = html.match(/src="(\/lg3d\/header-[\w-]+\.js)"/)[1];
    sources.add(script);
    assert.ok(readFileSync(join(__dirname, '../public', script)).length > 0);
    assert.match(html.split('</head>')[0], /font-family:'Geist';src:url\('data:font\/woff2;base64,/);
  }
  assert.equal(sources.size, 1);
});

test('a refused work clip gets a real-gesture retry, then pauses when its panel leaves', async () => {
  const f = fixture();
  const button = { hidden: true };
  f.document.querySelector = s => s === '#workPlay' ? button : null;
  f.start();
  const clip = new f.Video();
  clip.policyBlocked = true;
  f.window.lgSetWorkVideo(clip, true, true);
  await settle();
  assert.equal(clip.plays, 1);
  assert.equal(button.hidden, false);
  for (let i = 0; i < 10; i++) f.window.lgSetWorkVideo(clip, true, true);
  assert.equal(clip.plays, 1);
  f.gesture();
  await settle();
  assert.equal(clip.paused, false);
  assert.equal(button.hidden, true);
  f.window.lgSetWorkVideo(clip, false, false);
  f.gesture();
  assert.equal(clip.paused, true);
  assert.equal(clip.plays, 2);
});

test('unexpected media suspension recovers once, and leaving cancels recovery', async () => {
  const f = fixture();
  f.start();
  const clip = new f.Video();
  clip.currentTime = 0;
  f.window.lgSetWorkVideo(clip, true, true);
  await settle();
  clip.pause();
  await new Promise(resolve => setTimeout(resolve, 240));
  assert.equal(clip.plays, 2);
  assert.equal(clip.paused, false);
  clip.pause();
  await new Promise(resolve => setTimeout(resolve, 240));
  assert.equal(clip.plays, 2, 'Never fight a persistent policy in a retry loop');
  f.gesture();
  clip.currentTime = 1;
  clip.pause();
  f.window.lgSetWorkVideo(clip, false, false);
  await new Promise(resolve => setTimeout(resolve, 240));
  assert.equal(clip.plays, 3);
  assert.equal(clip.paused, true);
});

test('phone sharpness is stable at 30 Hz, with bounded and reversible GPU adaptation', async () => {
  const { surfaceRatio, qualityStep } = await import('../sorgenti-3d/src/resolution.js');
  const ceiling = surfaceRatio(390, 540, 3);
  assert.equal(ceiling, 3);
  let dpr = ceiling;
  for (let i = 0; i < 20; i++) dpr = qualityStep(dpr, ceiling, 1000 / 30);
  assert.equal(dpr, 3);
  for (let i = 0; i < 20; i++) dpr = qualityStep(dpr, ceiling, 47);
  assert.equal(dpr, 2);
  for (let i = 0; i < 20; i++) dpr = qualityStep(dpr, ceiling, 1000 / 60);
  assert.equal(dpr, 3);
  assert.ok(surfaceRatio(820, 1180, 3) ** 2 * 820 * 1180 <= 2800001);
});

test('both clip sizes stream with an MP4 index at the start and no audio track', () => {
  for (const id of ['bionee', 'ilovepaghe', 'cedoly', 'picking']) {
    for (const suffix of ['', '-hd']) {
      const file = 'card-' + id + suffix + '.mp4';
      const data = readFileSync(join(__dirname, '../public', file));
      const moov = data.indexOf('moov'), mdat = data.indexOf('mdat');
      assert.ok(moov > 0 && mdat > moov && mdat < 65536, file);
      const index = data.subarray(moov, mdat);
      assert.equal(index.includes('soun'), false);
      assert.ok(index.includes('avc1'));
    }
  }
});

test('mobile articles keep normal flow and play only the visible clip across direction and layout changes', () => {
  const window = new Events(), document = new Events(), motion = new Events(), mobile = new Events();
  mobile.matches = true;
  motion.matches = false;
  const clips = [null, ...[1, 2, 3].map(id => ({ id, dataset: {} })), null];
  const panels = clips.map(clip => ({
    querySelector: () => clip,
    style: { transform: 'rotateX(40deg)', visibility: 'hidden', removeProperty(key) { delete this[key]; } }
  }));
  const stage = { querySelectorAll: () => panels, classList: { toggle() {} } };
  const button = { style: { removeProperty() { delete this.gridRow; } } };
  document.querySelector = () => stage;
  document.querySelectorAll = () => panels;
  document.getElementById = () => button;
  const playing = new Set();
  window.lgSetWorkVideo = (v, active) => active ? playing.add(v) : playing.delete(v);
  const observers = [];
  class Observer {
    constructor(fn) { this.fn = fn; observers.push(this); }
    observe() {}
    disconnect() { this.disconnected = true; }
    send(ratios) {
      this.fn(ratios.map((ratio, i) => ({
        target: clips[i + 1], isIntersecting: ratio > 0, intersectionRatio: ratio
      })), this);
    }
  }
  window.IntersectionObserver = window.ResizeObserver = Observer;
  runInNewContext(readFileSync(join(__dirname, '../public/cosa-facciamo.js'), 'utf8'), {
    window, document, IntersectionObserver: Observer, ResizeObserver: Observer,
    matchMedia: query => query.includes('reduced-motion') ? motion : mobile,
    addEventListener: window.addEventListener.bind(window),
    removeEventListener: window.removeEventListener.bind(window)
  });
  assert.ok(panels.every(p => !p.style.transform && !p.style.visibility));
  assert.ok(!window.events.get('scroll')?.size);
  const io = observers[0];
  io.send([1, 0, 0]);
  assert.deepEqual([...playing], [clips[1]]);
  assert.equal(button.style.gridRow, '3 / span 1');
  io.send([0, .15, .95]);
  assert.deepEqual([...playing], [clips[3]]);
  assert.equal(button.style.gridRow, '7 / span 1');
  io.send([0, .9, .15]);
  assert.deepEqual([...playing], [clips[2]]);
  document.hidden = true; document.emit('visibilitychange');
  assert.equal(playing.size, 0);
  document.hidden = false; document.emit('visibilitychange');
  assert.deepEqual([...playing], [clips[2]]);
  motion.matches = true; motion.emit('change');
  assert.equal(playing.size, 0);
  motion.matches = false; motion.emit('change');
  mobile.matches = false; mobile.emit('change');
  assert.ok(io.disconnected);
  assert.equal(window.events.get('scroll').size, 1);
  assert.equal(playing.size, 0);
  mobile.matches = true; mobile.emit('change');
  assert.equal(window.events.get('scroll').size, 0);
  io.send([1, 0, 0]);
  assert.equal(playing.size, 0, 'callbacks from a previous layout must be ignored');
  observers.at(-1).send([1, 0, 0]);
  assert.deepEqual([...playing], [clips[1]]);
});

async function scrollFixture(webkit = false) {
  const { shortScroll } = await import('../sorgenti-3d/src/short-scroll.js');
  const stops = [], mobile = { matches: true }, frames = new Map(), classes = new Set();
  const document = Object.assign(new Events(), {
    documentElement: { scrollHeight: 2200, clientWidth: 402,
      classList: { add: c => classes.add(c), remove: c => classes.delete(c) } }
  });
  let id = 0;
  function paint() {
    const queue = [...frames.values()];
    frames.clear();
    queue.forEach(fn => fn());
  }
  const view = Object.assign(new Events(), {
    matchMedia: () => mobile, CSS: { supports: () => webkit },
    scrollY: 400, innerHeight: 700, innerWidth: 402, visualViewport: { scale: 1 },
    document,
    requestAnimationFrame(fn) { frames.set(++id, fn); return id; },
    cancelAnimationFrame(key) { frames.delete(key); },
    scrollTo: options => stops.push(options)
  });
  const point = (dy, dx = 0) => ({ identifier: 42, clientX: 180 + dx, clientY: 300 - dy });
  const begin = (target = {}) => view.emit('touchstart', { target, touches: [point(0)] });
  const end = (dy, dx = 0) => view.emit('touchend', { touches: [], changedTouches: [point(dy, dx)] });
  shortScroll(view);
  return { view, mobile, stops, begin, end, point, paint, frames, classes };
}

test('small vertical corrections finish at the exact native offset in both directions', async () => {
  const { view, stops, begin, end, point } = await scrollFixture();
  begin();
  view.scrollY = 416;
  view.emit('touchmove', { touches: [point(26, 2)] });
  assert.equal(stops.length, 0);
  end(26, 2);
  begin();
  view.scrollY = 405.5;
  end(-23);
  assert.deepEqual(stops, [{ top: 416, behavior: 'instant' }, { top: 405.5, behavior: 'instant' }]);
});

test('long, cancelled, horizontal, multi-touch and zoom gestures keep their native behaviour', async () => {
  const { view, mobile, stops, begin, end, point } = await scrollFixture();
  begin(); view.scrollY += 90; end(100);
  begin(); view.scrollY += 8; end(14, 29);
  begin(); view.emit('touchmove', { touches: [point(80)] }); view.scrollY += 10; end(20);
  begin(); view.emit('touchcancel'); view.scrollY += 10; end(20);
  begin(); view.emit('touchstart', { touches: [point(10), point(-5)] }); view.scrollY += 10; end(20);
  begin(); view.visualViewport.scale = 2; view.scrollY += 10; end(20);
  view.visualViewport.scale = 1;
  begin(); end(0);
  begin({ closest: () => true }); view.scrollY += 10; end(20);
  begin(); view.scrollY -= 10; end(20);
  view.scrollY = 5; begin(); view.scrollY = -8; end(-23);
  view.scrollY = 1490; begin(); view.scrollY = 1507; end(24);
  mobile.matches = false; view.scrollY = 100; begin(); view.scrollY += 10; end(20);
  assert.deepEqual(stops, []);
});

test('late momentum is interrupted for at most two paints and never rewinds the page', async () => {
  const { view, stops, begin, end, paint, frames, classes } = await scrollFixture();
  begin(); view.scrollY += 15; end(26);
  paint(); paint();
  assert.equal(classes.size, 0);
  assert.equal(frames.size, 0);
  begin(); view.scrollY += 15; end(26);
  paint();
  view.scrollY += 8; paint();
  assert.ok(classes.has('end-short-scroll'));
  paint(); paint();
  assert.equal(classes.size, 0);
  assert.equal(frames.size, 0);
  assert.equal(stops.length, 2);
  assert.equal(view.scrollY, 438);
  for (const reset of [begin, () => view.emit('pagehide'), () => view.document.emit('visibilitychange')]) {
    begin(); view.scrollY -= 13; end(-24); view.scrollY -= 9; paint();
    assert.equal(classes.size, 1);
    reset();
    assert.equal(classes.size, 0);
    assert.equal(frames.size, 0);
  }
  view.document.documentElement.clientWidth = 390;
  begin(); view.scrollY += 14; end(25); view.scrollY += 7; paint();
  assert.equal(classes.size, 0);
  assert.equal(frames.size, 0);
});

test('Safari uses the last short finger movement on a quick lift but leaves a held position alone', async () => {
  const { view, begin, point, stops } = await scrollFixture(true);
  for (const [dy, delay] of [[26, 1], [-26, 1], [26, 200]]) {
    begin();
    view.emit('touchmove', { touches: [point(dy * .7)], timeStamp: 84 });
    view.scrollY += Math.sign(dy) * 12;
    view.emit('touchmove', { touches: [point(dy)], timeStamp: 100 });
    view.emit('touchend', { touches: [], changedTouches: [point(dy)], timeStamp: 100 + delay });
    view.scrollY = stops.at(-1).top;
  }
  assert.deepEqual(stops.map(o => o.top), [426, 400, 412]);
});
