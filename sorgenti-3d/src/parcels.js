// Mille pacchi, uno per ogni ordine di una giornata di picco.
// Lo scorrimento della pagina li porta dal disordine alle file pronte per la spedizione.
import {
  AmbientLight, CanvasTexture, Color, DirectionalLight, Fog, InstancedBufferAttribute, InstancedMesh, Matrix4,
  MeshStandardMaterial, PerspectiveCamera, Quaternion, Euler, Scene, SRGBColorSpace, Vector3, WebGLRenderer, NoToneMapping
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

import { clamp } from './slab.js';
import { scrollLoop } from './vacancy-loop.js';

export const COUNT = 1000;
const GAP = 1.28, AISLE = 1.15;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function random(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

export function cardboard(top) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), r = random(top ? 7 : 3);
  x.fillStyle = '#c99a66'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { x.fillStyle = r() > .5 ? 'rgba(255,235,205,.05)' : 'rgba(70,40,10,.05)'; x.fillRect(r() * 256, r() * 256, 1 + r() * 40, 1); }
  if (top) {
    x.fillStyle = 'rgba(60,34,10,.35)'; x.fillRect(0, 127, 256, 2);
    x.fillStyle = 'rgba(238,214,176,.62)'; x.fillRect(0, 108, 256, 40);
    x.fillStyle = '#f7f6f2'; x.fillRect(150, 166, 78, 58);
    x.fillStyle = '#1a1a1a'; for (let i = 0, p = 158; p < 220; i++) { const w = 1 + (i * 7 % 4); x.fillRect(p, 196, w, 20); p += w + 2; }
    x.fillRect(158, 174, 40, 4); x.fillRect(158, 182, 28, 4);
  } else { x.fillStyle = 'rgba(238,214,176,.55)'; x.fillRect(108, 0, 40, 60); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}

export function createParcels({ canvas, track, reduced, onCount }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 1); renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping;
  const scene = new Scene(), camera = new PerspectiveCamera(32, 2, .5, 160); scene.fog = new Fog(0x000000, 38, 82);
  scene.add(new AmbientLight('#dfe6ff', .5));
  const sun = new DirectionalLight('#fff3e2', 3.1); sun.position.set(-14, 22, 10); scene.add(sun);
  const back = new DirectionalLight('#86a8ff', 1.1); back.position.set(16, 6, -20); scene.add(back);

  const side = new MeshStandardMaterial({ map: cardboard(false), roughness: .82 }), top = new MeshStandardMaterial({ map: cardboard(true), roughness: .78 });
  const geo = new RoundedBoxGeometry(1, 1, 1, 1, .035);
  const mesh = new InstancedMesh(geo, [side, side, top, side, side, side], COUNT); mesh.frustumCulled = false;
  mesh.instanceColor = new InstancedBufferAttribute(new Float32Array(COUNT * 3), 3); scene.add(mesh);

  // Su schermi verticali le file si allungano verso il fondo, così i pacchi restano tutti visibili.
  const pin = track.querySelector('.day-pin');
  const sizes = [[1.05, .62, .82], [.86, .46, .66], [1.1, .88, .86], [.72, .72, .72], [1.0, .34, .74]];
  const r = random(42), items = [];
  for (let i = 0; i < COUNT; i++) {
    const s = new Vector3(...sizes[Math.floor(r() * sizes.length)]);
    const ang = r() * Math.PI * 2, rad = Math.sqrt(r());
    const start = new Vector3(Math.cos(ang) * rad * 34, 1 + Math.pow(r(), 1.6) * 21, Math.sin(ang) * rad * 22);
    const q0 = new Quaternion().setFromEuler(new Euler(r() * 6.28, r() * 6.28, r() * 6.28));
    const q1 = new Quaternion().setFromEuler(new Euler(0, r() > .5 ? 0 : Math.PI, 0));
    items.push({ s, start, end: new Vector3(), q0, q1, jitter: r() * .06, delay: 0, tone: .9 + r() * .2, spin: r() * 6.28 });
  }
  let upright, width, depth;
  function arrange(portrait) {
    if (upright === portrait) return;
    upright = portrait;
    const cols = upright ? 20 : 40, rows = COUNT / cols, bc = upright ? 5 : 10, br = upright ? 10 : 9;
    width = (cols - 1) * GAP + (cols / bc - 1) * AISLE;
    depth = (rows - 1) * GAP + Math.floor((rows - 1) / br) * AISLE;
    items.forEach((it, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      it.end.set(col * GAP + Math.floor(col / bc) * AISLE - width / 2, it.s.y / 2, row * GAP + Math.floor(row / br) * AISLE - depth / 2);
      it.delay = (1 - row / (rows - 1)) * .52 + (col / cols) * .12 + it.jitter;
    });
  }

  const m = new Matrix4(), p = new Vector3(), q = new Quaternion(), col = new Color();
  let width2 = 0, height2 = 0, ratio = 0, visible = false, last = -1, drift = 0, placed = -1;
  const A = { pos: new Vector3(-9, 9, 34), aim: new Vector3(2, 5, 0) }, Z = { pos: new Vector3(), aim: new Vector3(0, 0, 0), shift: 0, dist: 60 }, aim = new Vector3();
  function frame() {
    // Distanza e altezza finali si calcolano perché le mille scatole entrino tutte, sotto il testo.
    camera.fov = upright ? 34 : 28; camera.clearViewOffset(); camera.updateProjectionMatrix();
    const pitch = upright ? .82 : .74, v = new Vector3(); let lo = 20, hi = 260;
    const pose = d => { Z.pos.set(0, Math.sin(pitch) * d, Math.cos(pitch) * d); camera.position.copy(Z.pos); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(); };
    const at = (x, z) => v.set(x, 0, z).project(camera);
    for (let i = 0; i < 24; i++) {
      const d = (lo + hi) / 2; pose(d); const side = at(width / 2 + .8, depth / 2 + .8).x, low = v.y, top = at(0, -depth / 2 - .8).y;
      if (side > .95 || top - low > (upright ? 1.12 : 1)) lo = d; else hi = d;
    }
    pose(hi); Z.dist = hi; const low = at(0, depth / 2 + .8).y; Z.shift = Math.max(0, (low + .93) / 2);
  }
  function resize() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    const next = Math.min(window.devicePixelRatio || 1, 1.6, Math.sqrt(3.2e6 / (w * h)));
    if (width2 === w && height2 === h && ratio === next) return;
    width2 = w; height2 = h; ratio = next;
    renderer.setDrawingBufferSize(w, h, next);
    arrange(w < h);
    camera.aspect = w / h; frame(); last = -1;
  }
  function progress() {
    if (reduced.matches) return 1;
    const b = track.getBoundingClientRect(), view = pin.clientHeight;
    return clamp((-b.top + view * .28) / Math.max(1, (b.height - view) * .84), 0, 1);
  }
  function draw(P, dt) {
    if (P === 1 && last === P) return;
    last = P;
    drift += dt;
    let done = 0;
    for (let i = 0; i < COUNT; i++) {
      const it = items[i], t = clamp((P * 1.02 - it.delay) / .3, 0, 1), e = ease(t); if (t >= 1) done++;
      p.lerpVectors(it.start, it.end, e); p.y += Math.sin(Math.PI * e) * 1.6 + (1 - e) * Math.sin(drift * .6 + it.spin) * .35;
      q.slerpQuaternions(it.q0, it.q1, Math.min(1, e * 1.08)); m.compose(p, q, it.s); mesh.setMatrixAt(i, m);
      const l = (.34 + .66 * e) * it.tone; mesh.setColorAt(i, col.setRGB(l, l, l));
    }
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
    const e = P * P * (3 - 2 * P);
    camera.position.lerpVectors(A.pos, Z.pos, e); aim.lerpVectors(A.aim, Z.aim, e); camera.lookAt(aim);
    camera.setViewOffset(width2, height2, 0, -Z.shift * e * height2, width2, height2);
    scene.fog.near = 36 + e * Z.dist * .75; scene.fog.far = 78 + e * Z.dist * 1.5;
    renderer.render(scene, camera);
    if (done !== placed) { placed = done; onCount(done); }
  }
  resize();
  // On a phone, use the actual scroll position even through rapid reversals.
  // Never run the desktop easing loop and a touch redraw at the same time.
  const touchLayout = matchMedia('(max-width:900px), (pointer:coarse) and (max-height:550px)');
  const active = () => visible && !document.hidden;
  const animate = scrollLoop({
    initial: progress(), progress, reduced, reducedPosition: 1,
    canRun: () => !touchLayout.matches && active(), paint: draw
  });
  let pending = 0;
  function wake() {
    if (!active()) return;
    if (!touchLayout.matches) return animate();
    if (pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      if (!touchLayout.matches || !active()) return;
      const at = progress();
      if (at !== last) draw(at, 0);
    });
  }
  touchLayout.addEventListener('change', wake);
  new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting;
    wake();
  }, { rootMargin: '140px 0px' }).observe(track);
  new ResizeObserver(() => { resize(); wake(); }).observe(canvas);
  addEventListener('scroll', wake, { passive: true });
  addEventListener('pageshow', wake);
  reduced.addEventListener('change', wake);
  document.addEventListener('visibilitychange', wake);
  canvas.addEventListener('webglcontextlost', e => e.preventDefault());
  canvas.addEventListener('webglcontextrestored', () => { last = -1; wake(); });
}
