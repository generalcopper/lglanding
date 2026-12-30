// Anello di blocchi 3D: le card dei marchi LG Trading.
// I blocchi sono volumi veri (spessore, smusso, luce), curvati sulla parete interna di un cilindro.
import {
  BoxGeometry, BufferGeometry, CanvasTexture, Color, Float32BufferAttribute, Group, LinearFilter, LinearMipmapLinearFilter, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, NoToneMapping, PerspectiveCamera, PlaneGeometry, Raycaster, Scene, SRGBColorSpace,
  Texture, Vector2, VideoTexture, WebGLRenderer
} from 'three';
import { surfaceRatio, qualityStep } from './resolution.js';
import { BRANDS, FLOOR, RADIUS, ROUTES, SIZE, artwork, shape } from './brands.js';
import { LEAN, clamp, smooth, mod, loadImage, colorTexture, fill, faceGeometry, bodyGeometry, fitSurface, studio } from './slab.js';

const { W, H } = SIZE;
const SLOTS = 16, STEP = Math.PI * 2 / SLOTS;
const AUTO = 5200;

function rackGeometries() {
  // Uno scaffale vero: montanti, tre ripiani e pacchi. Quello bianco è l'articolo da prelevare.
  const rack = [], parcels = [], pick = [], levels = [-1.18, -.56, .06], bay = .84, depth = .4;
  const box = (list, x, y, z, w, h, d, tone) => {
    const g = new BoxGeometry(w, h, d, Math.max(1, Math.round(w / .2)), 1, 1).toNonIndexed(); g.translate(x, y + h / 2, z + d / 2);
    const n = g.attributes.position.count, c = new Float32Array(n * 3), k = new Color(tone); for (let i = 0; i < n; i++) k.toArray(c, i * 3);
    g.setAttribute('color', new Float32BufferAttribute(c, 3)); list.push(g);
  };
  levels.forEach(y => box(rack, 0, y - .045, .02, bay * 2, .045, depth, '#ffffff'));
  [-bay, 0, bay].forEach(x => { box(rack, x, -1.28, .03, .035, 1.86, .035, '#ffffff'); box(rack, x, -1.28, depth - .02, .035, 1.86, .035, '#ffffff'); });
  const K = ['#e0ad74', '#cf9860', '#ecbd86', '#d8a368'], rows = [
    [[-.68, .24, .34], [-.4, .26, .22], [-.17, .16, .4], [.2, .3, .3], [.52, .24, .42], [.72, .13, .24]],
    [[-.64, .32, .28], [-.33, .22, .4], [-.12, .15, .2], [.17, .2, .38], [.68, .22, .3]],
    [[-.7, .2, .3], [-.42, .28, .4], [-.15, .18, .26], [.19, .26, .24], [.47, .2, .36], [.71, .16, .2]]
  ];
  rows.forEach((row, r) => row.forEach(([x, w, h], i) => box(parcels, x, levels[r], .07, w, h, .3, K[(i + r) % 4])));
  box(pick, .43, levels[1], .12, .25, .3, .34, '#ffffff');
  const join = list => { const g = new BufferGeometry(); ['position', 'normal', 'uv', 'color'].forEach(n => { const a = []; list.forEach(b => a.push(...b.attributes[n].array)); g.setAttribute(n, new Float32BufferAttribute(a, n === 'uv' ? 2 : 3)); }); return g; };
  return { rack: join(rack), parcels: join(parcels), pick: join(pick) };
}


export function createRing({ section, stage, canvas, cards, reduced, onReady, onChange, onFail }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 1); renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping;
  const scene = new Scene(), camera = new PerspectiveCamera(32, 2, .1, 60), rig = new Group(), mirror = new Group();
  scene.environment = studio(); scene.add(rig, mirror); mirror.scale.y = -1; mirror.position.y = -H - .05;

  const store = rackGeometries(), face = faceGeometry(SIZE), body = bodyGeometry(SIZE), hitGeo = new PlaneGeometry(W, H);
  const tex = t => colorTexture(t, renderer);
  const sources = BRANDS.map(b => {
    const card = document.getElementById(b.id), video = card.querySelector('video');
    const cover = tex;   // i filmati delle card sono già nel formato del blocco
    const poster = cover(new Texture());
    const still = loadImage(video.getAttribute('poster')).then(image => fill(poster, image));
    const clip = cover(new VideoTexture(video)); clip.generateMipmaps = false; clip.minFilter = clip.magFilter = LinearFilter;
    const art = tex(new CanvasTexture(document.createElement('canvas')));
    const mark = tex(new Texture()), markColor = b.logoOnColor ? tex(new Texture()) : mark; mark.minFilter = markColor.minFilter = LinearMipmapLinearFilter;
    const objects = b.layers.map(() => tex(new Texture()));
    return { ...b, card, video, poster, still, clip, art, mark, markColor, objects, live: false, lastFrame: 0, lastVersion: -1, manual: false };
  });


  const slabs = [];
  for (let i = 0; i < SLOTS; i++) {
    const src = sources[i % 4], film = (i % 8) % 2 === ((i % 8) < 4 ? 0 : 1);   // video e colore si alternano
    const make = isMirror => {
      const u = { uBend: { value: 1 / RADIUS }, uLean: { value: 0 }, uShade: { value: 1 }, uMirror: { value: isMirror ? 1 : 0 }, uPulse: { value: 9 } };
      const front = shape(new MeshStandardMaterial({ color: '#000', emissive: film ? src.film || '#a9a9a9' : '#ececec', emissiveMap: film ? src.poster : src.art, roughness: .3, metalness: 0, envMapIntensity: film ? .55 : .7 }), u);
      const side = shape(new MeshStandardMaterial(film
        ? { color: '#1b1d22', roughness: .3, metalness: .55, envMapIntensity: 1.25 }
        : { color: src.tint, emissive: src.tint, emissiveIntensity: .2, roughness: .36, metalness: .05, envMapIntensity: 1.05 }), u);
      const line = shape(new MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false }), u, true);
      const mark = shape(new MeshBasicMaterial({ map: film ? src.mark : src.markColor, transparent: true, depthWrite: false }), u);
      const g = new Group(), logoMesh = new Mesh(new PlaneGeometry(1, 1, 14, 1), mark);
      g.add(new Mesh(face, front), new Mesh(body, side), logoMesh); logoMesh.renderOrder = 6;
      const kind = src.shelves && !film ? 'shelf' : film ? 'dip' : 'arch', lineMesh = new Mesh(ROUTES[kind], line); lineMesh.renderOrder = 1; g.add(lineMesh);
      const layers = film ? [] : src.layers.map((l, n) => {
        const o = new Mesh(new PlaneGeometry(1, 1, 12, 1), shape(new MeshBasicMaterial({ map: src.objects[n], transparent: true, depthWrite: false }), u)); o.renderOrder = 3 + n; o.visible = false; g.add(o); return o;
      });
      let pick = null;
      if (kind === 'shelf') {
        g.add(new Mesh(store.rack, shape(new MeshStandardMaterial({ color: '#2a1610', roughness: .45, metalness: .3, envMapIntensity: 1.3 }), u)));
        g.add(new Mesh(store.parcels, shape(new MeshStandardMaterial({ vertexColors: true, roughness: .8, envMapIntensity: 1.5 }), u)));
        pick = shape(new MeshStandardMaterial({ color: '#fff', emissive: '#fff', emissiveIntensity: .3, roughness: .35 }), u); g.add(new Mesh(store.pick, pick));
      }
      (isMirror ? mirror : rig).add(g);
      return { g, u, front, logoMesh, layers, pick };
    };
    const main = make(false), echo = make(true), hit = new Mesh(hitGeo, new MeshBasicMaterial({ visible: false }));
    hit.userData.slot = i; main.g.add(hit);
    slabs.push({ i, src, film, main, echo, hit });
  }

  const assets = sources.map(async s => {
    const [symbol, logo, ...things] = await Promise.all([s.symbol, s.logo, ...s.layers.map(l => l.src)].map(loadImage));
    fill(s.art, artwork(s, symbol));
    fill(s.mark, logo);
    if (s.logoOnColor) fill(s.markColor, await loadImage(s.logoOnColor));
    // Il piano del logo ha le proporzioni reali del marchio e sta sospeso davanti al blocco.
    things.forEach((img, n) => { fill(s.objects[n], img); });
    slabs.filter(b => b.src === s).forEach(b => [b.main, b.echo].forEach(m => {
      const w = W * s.logoWidth * (b.film ? 1 : .86), h = w * logo.height / logo.width;
      const g = new PlaneGeometry(w, h, 14, 1); g.translate(0, b.film ? 0 : .87, .13); m.logoMesh.geometry.dispose(); m.logoMesh.geometry = g;
      m.layers.forEach((o, n) => {
        const l = s.layers[n], q = new PlaneGeometry(l.h * things[n].width / things[n].height, l.h, 12, 1);
        q.translate(0, l.y === undefined ? FLOOR + l.h / 2 : l.y, l.z); o.geometry.dispose(); o.geometry = q; o.visible = true;
      });
    }));
  });
  Promise.all([...assets, ...sources.map(s => s.still)]).then(async () => {
    resize();
    if (renderer.compileAsync) await renderer.compileAsync(scene, camera);
    resize();
    ready = true;
    draw();
    onReady();
    wake();
  }).catch(onFail);

  /* ---------- stato ---------- */
  let pos = 4, vel = 0, target = 4, lean = 0, dragging = false, moved = 0, lastX = 0, lastT = 0, pxStep = 260;
  let ready = false, running = false, visible = true, raf = 0, prev = null, auto = 0, hover = false;
  let walk = 0, dpr = 1, ceiling = 1, slow = 0, frames = 0, width = 0, height = 0, current = -1, echoOn = true;

  function resize() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    if (w === width && h === height) return false;
    width = w; height = h;
    ceiling = dpr = surfaceRatio(w, h, window.devicePixelRatio);
    frames = slow = 0;
    fitSurface(renderer, w, h, dpr);
    const aspect = width / height, portrait = aspect < 1.05;
    // In verticale il blocco centrale occupa quasi tutta la larghezza; in orizzontale domina l'altezza.
    const tall = portrait ? clamp(H / (W / (aspect * .62)), .3, .74) : clamp(.565 + (aspect - 1.6) * .02, .53, .6);
    const dist = portrait ? RADIUS + .6 : RADIUS + 1.25;
    camera.fov = 2 * Math.atan(H / tall / 2 / dist) * 180 / Math.PI; camera.aspect = aspect;
    camera.position.set(0, portrait ? .22 : .3, dist - RADIUS); camera.lookAt(0, portrait ? -.02 : -.02, -RADIUS);
    camera.updateProjectionMatrix();
    pxStep = STEP * RADIUS / (H / tall) * height;
    return true;
  }

  function place(s, a) {
    const f = smooth(clamp(1 - Math.abs(a) / STEP, 0, 1)), k = 1 - f;
    const open = Math.sign(a) * .03 * smooth(clamp(Math.abs(a) / STEP, 0, 1));   // i vicini fanno spazio
    const ang = a + open, r = RADIUS - .82 * f;
    const shade = (1 - .38 * smooth(clamp((Math.abs(a) - STEP * .6) / 1.1, 0, 1)));
    [s.main, s.echo].forEach(m => {
      m.g.visible = Math.abs(a) < 1.62 && (m !== s.echo || echoOn);
      if (!m.g.visible) return;
      m.g.position.set(Math.sin(ang) * r, 0, -Math.cos(ang) * r); m.g.rotation.y = -ang;
      m.u.uBend.value = Math.max(.0008, k / RADIUS); m.u.uLean.value = lean; m.u.uShade.value = shade;
      const turn = reduced.matches ? 1 : mod(walk - s.i + 1, 8) ; m.u.uPulse.value = reduced.matches ? 1 : turn * 1.15;
      if (m.pick) m.pick.emissiveIntensity = reduced.matches ? .5 : .16 + .5 * Math.exp(-Math.max(0, turn * 1.15 - 1) * 1.1) * (turn * 1.15 >= .97 ? 1 : 0);
    });
    if (s.film && s.src.live !== s.filmLive) {
      s.filmLive = s.src.live; [s.main, s.echo].forEach(m => { m.front.emissiveMap = s.src.live ? s.src.clip : s.src.poster; m.front.needsUpdate = true; });
    }
  }

  // Si decodificano solo i filmati dei blocchi vicini: gli altri restano sull'ultimo fotogramma.
  function near() {
    // The video elements live in the caption list. Its visibility is unrelated
    // to which faces the camera actually sees.
    const limit = width && width < height ? 1.35 : 2.5;
    let changed = false;
    sources.forEach(src => {
      const on = slabs.some(s => s.film && s.src === src && Math.abs(mod(s.i - pos + SLOTS / 2, SLOTS) - SLOTS / 2) < limit);
      if (src.near !== on) {
        changed = true;
        src.near = on;
        src.card.classList.toggle('is-far', !on);
      }
    });
    const center = slabs[mod(Math.round(pos), SLOTS)];
    const film = center.film ? center.src.id : '';
    if (section.dataset.film !== film) { section.dataset.film = film; changed = true; }
    if (changed) window.lgRefreshBrandVideos?.();
  }

  function draw() {
    if (!ready) return;
    near();
    sources.forEach(s => {
      const v = s.video;
      if (!s.near || v.readyState < 2 || v.paused || !v.videoWidth) return;
      // Some mobile browsers advance the clock but do not deliver compositor
      // callbacks to a video used only as a texture. Keep that texture fresh.
      const callback = s.clip.version !== s.lastVersion;
      if (callback) s.manual = false;
      const elapsed = Math.abs(v.currentTime - s.lastFrame);
      if (!s.live || callback || elapsed >= (s.manual ? .032 : .10)) {
        if (!s.live || !callback) {
          s.clip.needsUpdate = true;
          s.manual = !callback;
        }
        s.lastFrame = v.currentTime;
        s.lastVersion = s.clip.version;
        s.live = true;
      }
    });
    slabs.forEach(s => { let d = mod(s.i - pos + SLOTS / 2, SLOTS) - SLOTS / 2; s.off = d; place(s, d * STEP); });
    renderer.render(scene, camera);
    const idx = mod(Math.round(pos), 4);
    if (idx !== current) { current = idx; onChange(idx); }
  }

  function tick(now) {
    raf = 0; if (!running) return;
    const dt = prev === null ? 1 / 60 : clamp((now - prev) / 1000, 0, .05); prev = now;
    if (!dragging) {
      // Molla smorzata: il blocco arriva pesante e si ferma senza rimbalzo.
      const acc = (target - pos) * 38 - vel * 11.5; vel += acc * dt; pos += vel * dt;
      if (Math.abs(target - pos) < .0004 && Math.abs(vel) < .002) { pos = target; vel = 0; }
    }
    walk += dt * .62;
    lean += (clamp(-vel * .11, -1, 1) * LEAN - lean) * (1 - Math.exp(-dt * 9));
    if (!dragging && !hover && !reduced.matches && !focusInside() && !document.body.classList.contains('menu-open')) {
      auto += dt * 1000; if (auto > AUTO) { auto = 0; target = Math.round(target) + 1; }
    } else auto = 0;
    // Evaluate a sustained sample and restore detail when the load falls.
    frames++; slow += dt;
    if (frames === 90) {
      const ms = slow / frames * 1000;
      frames = slow = 0;
      if (!window.lgFixedQuality) {
        const next = qualityStep(dpr, ceiling, ms);
        if (next !== dpr) {
          dpr = next;
          fitSurface(renderer, width, height, dpr);
        }
        if (ms > 39) echoOn = false;
        else if (ms < 28) echoOn = true;
      }
    }
    draw();
    if (reduced.matches && pos === target && vel === 0) { running = false; return; }
    raf = requestAnimationFrame(tick);
  }
  function wake() { if (!ready || !visible || document.hidden) return; if (!running) { running = true; prev = null; } if (!raf) raf = requestAnimationFrame(tick); }
  function sleep() { running = false; cancelAnimationFrame(raf); raf = 0; }
  function focusInside() { const a = document.activeElement; return section.contains(a) && a.matches(':focus-visible'); }
  function go(slot, instant) { target = slot; auto = 0; if (instant || reduced.matches) { pos = target; vel = 0; draw(); } wake(); }

  /* ---------- gesti ---------- */
  canvas.addEventListener('pointerdown', e => {
    if (e.button) return; dragging = true; moved = 0; lastX = e.clientX; lastT = e.timeStamp; vel = 0; canvas.setPointerCapture(e.pointerId); canvas.classList.add('is-dragging'); wake();
  });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) { hover = e.pointerType === 'mouse'; canvas.style.cursor = pick(e) === null ? '' : 'pointer'; return; }
    const dx = e.clientX - lastX, dt = Math.max(1, e.timeStamp - lastT) / 1000; moved += Math.abs(dx);
    pos -= dx / pxStep; vel = vel * .6 + (-dx / pxStep / dt) * .4; lastX = e.clientX; lastT = e.timeStamp; if (reduced.matches) draw();
  });
  const release = e => {
    if (!dragging) return; dragging = false; canvas.classList.remove('is-dragging');
    if (e.type === 'pointerup' && moved < 6) {
      const slot = pick(e); vel = 0; target = Math.round(pos);
      if (slot !== null) { const s = slabs[slot]; if (Math.abs(s.off) < .5) s.src.card.click(); else go(Math.round(pos + s.off)); }
    } else {
      if (e.timeStamp - lastT > 90) vel = 0;
      target = Math.round(pos + clamp(vel * .22, -2.2, 2.2));
    }
    wake();
  };
  canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('pointerleave', () => { hover = false; });
  let wheel = 0, wheelLock = 0;
  canvas.addEventListener('wheel', e => {
    const x = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0); if (!x) return;
    e.preventDefault(); if (e.timeStamp < wheelLock) return; wheel += x;
    if (Math.abs(wheel) > 50) { go(Math.round(target) + Math.sign(wheel)); wheel = 0; wheelLock = e.timeStamp + 420; }
  }, { passive: false });

  const ray = new Raycaster(), ndc = new Vector2();
  function pick(e) {
    const b = canvas.getBoundingClientRect(); ndc.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2);
    ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(slabs.filter(s => s.main.g.visible).map(s => s.hit), false)[0];
    return h ? h.object.userData.slot : null;
  }

  new IntersectionObserver(en => { visible = en[0].isIntersecting; visible ? wake() : sleep(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => document.hidden ? sleep() : wake());
  new ResizeObserver(() => { if (ready && resize()) draw(); }).observe(canvas);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); sleep(); });
  canvas.addEventListener('webglcontextrestored', wake);
  reduced.addEventListener('change', wake);

  const toBrand = (n, instant) => { const base = Math.round(target); let d = mod(n - base, 4); if (d > 2) d -= 4; go(base + d, instant); };
  return { step: d => go(Math.round(target) + d), toBrand };
}
