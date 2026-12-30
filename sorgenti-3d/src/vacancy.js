// Apertura di "Lavora con noi": i blocchi LG attraversati dalla linea di luce e, al centro, la posizione aperta su fondo bianco.
// Scorrendo, la camera va verso il blocco bianco finché diventa il fondo della sezione successiva.
import {
  CanvasTexture, Group, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, MeshStandardMaterial, NoToneMapping, PerspectiveCamera, PlaneGeometry, PointLight,
  Raycaster, Scene, SRGBColorSpace, Texture, Vector2, Vector3, WebGLRenderer
} from 'three';
import { vacancyLoop } from './vacancy-loop.js';
import { RADIUS, ROUTES, SIZE, artwork, shape } from './brands.js';
import { LEAN, bodyGeometry, clamp, colorTexture, faceGeometry, fill, loadImage, smooth, studio } from './slab.js';

const { W, H } = SIZE, STEP = Math.PI / 8, FORWARD = .72;
// Nessun prodotto in scena: solo i colori e il monogramma LG.
const TONES = {
  coral: { base: '#F28C68', deep: '#C9502B', tint: '#d9623b' },
  navy: { base: '#24394c', deep: '#0f1a26', tint: '#1b2d3e' },
  ink: { base: '#1c1f25', deep: '#08090b', tint: '#1a1d23' }
};
const ROW = [[-3, 'coral'], [-2, 'ink'], [-1, 'navy'], [0, null], [1, 'coral'], [2, 'ink'], [3, 'navy']];

function poster(lines, note) {
  const c = document.createElement('canvas'); c.width = 1000; c.height = 1280; const x = c.getContext('2d');
  x.fillStyle = '#0b0c0e'; x.textBaseline = 'alphabetic';
  x.letterSpacing = '-9px'; x.font = "500 178px Geist, system-ui, sans-serif"; lines.forEach((l, i) => x.fillText(l, 84, 260 + i * 176));
  x.letterSpacing = '-1.4px'; x.font = "400 54px Geist, system-ui, sans-serif"; note.forEach((l, i) => x.fillText(l, 90, 1280 - 150 + i * 68)); return c;
}

export async function createVacancy({ canvas, track, reduced, lines, note, onMove, onWhite, onPick, onReady }) {
  if (document.fonts) await Promise.all([document.fonts.load('500 178px Geist'), document.fonts.load('400 54px Geist')]).catch(() => {});
  const symbol = await loadImage('/monogramma-lg.webp');

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 1); renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping;
  const scene = new Scene(), camera = new PerspectiveCamera(32, 2, .02, 60), rig = new Group(), mirror = new Group(); scene.environment = studio(renderer); scene.add(rig, mirror); mirror.scale.y = -1; mirror.position.y = -H - .05;
  const lamp = new PointLight('#ffffff', 0, 9, 1.3); lamp.position.set(0, .1, -RADIUS + FORWARD + .9); scene.add(lamp);
  const face = faceGeometry(SIZE), body = bodyGeometry(SIZE), tex = image => { const t = colorTexture(new Texture(), renderer); t.minFilter = LinearMipmapLinearFilter; fill(t, image); return t; };
  const art = Object.fromEntries(Object.entries(TONES).map(([k, t]) => [k, { ...t, color: tex(artwork(t, symbol, .2)) }]));
  const words = new CanvasTexture(poster(lines, note)); colorTexture(words, renderer); words.minFilter = LinearMipmapLinearFilter;

  const slabs = ROW.map(([at, id]) => {
    const make = echo => {
      const g = new Group(), u = { uBend: { value: 1 / RADIUS }, uLean: { value: 0 }, uShade: { value: 1 }, uMirror: { value: echo ? 1 : 0 }, uPulse: { value: 1 } };
      const plane = (w, h, y, z, map, order) => { const p = new PlaneGeometry(w, h, 14, 1); p.translate(0, y, z); const m = new Mesh(p, shape(new MeshBasicMaterial({ map, transparent: true, depthWrite: false }), u)); m.renderOrder = order; g.add(m); return m; };
      if (!id) {
        u.uBend.value = .02;
        g.add(new Mesh(face, shape(new MeshBasicMaterial({ color: '#fff' }), u)), new Mesh(body, shape(new MeshStandardMaterial({ color: '#dfe3ea', emissive: '#c9ced8', emissiveIntensity: .75, roughness: .4 }), u)));
        const back = new Mesh(face, g.children[0].material); back.scale.set(1.025, 1.02, 1); back.position.z = -.012; g.add(back); // chiude la giuntura fra faccia e bordo
        if (!echo) g.words = plane(W, H, 0, .004, words, 2);
      } else {
        const b = art[id];
        g.add(new Mesh(face, shape(new MeshStandardMaterial({ color: '#000', emissive: '#ececec', emissiveMap: b.color, roughness: .24, envMapIntensity: .75 }), u)));
        g.add(new Mesh(body, shape(new MeshStandardMaterial({ color: b.tint, emissive: b.tint, emissiveIntensity: .2, roughness: .3, metalness: id === 'coral' ? .05 : .45, envMapIntensity: 1.2 }), u)));
        const line = new Mesh(ROUTES[at % 2 ? 'arch' : 'dip'], shape(new MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false }), u, true)); line.renderOrder = 1; g.add(line);
      }
      (echo ? mirror : rig).add(g); return { g, u };
    };
    return { at, id, parts: [make(false), make(true)] };
  });
  const hit = new Mesh(new PlaneGeometry(W, H), new MeshBasicMaterial({ visible: false })); hit.position.z = -RADIUS + FORWARD; scene.add(hit);

  let width = 0, height = 0, visible = true, now = progress(), life = reduced.matches || now > 0 ? 9 : 0, px = 0, tx = 0, walk = 0, white = null, turn = 0;
  const from = new Vector3(), aim = new Vector3();
  function resize() {
    width = canvas.clientWidth || 1; height = canvas.clientHeight || 1; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, width < 720 ? 2 : 1.75, Math.sqrt(4e6 / (width * height)))); renderer.setSize(width, height, false);
    // Stessa inquadratura dell'anello in home: blocchi in alto, titolo sotto.
    const aspect = width / height, tall = aspect < 1.05, share = tall ? clamp(H / (W / (aspect * .62)), .3, .5) : clamp(.5 + (aspect - 1.6) * .02, .47, .52), dist = tall ? RADIUS + .6 : RADIUS + 1.25;
    camera.fov = 2 * Math.atan(H / share / 2 / dist) * 180 / Math.PI; camera.aspect = aspect; from.set(0, tall ? -.5 : -.3, dist - RADIUS); aim.set(0, tall ? -.98 : -.52, -RADIUS); camera.updateProjectionMatrix(); draw();
  }
  function progress() { if (reduced.matches) return 0; const b = track.getBoundingClientRect(); return clamp(-b.top / Math.max(1, b.height - innerHeight * 1.5), 0, 1); } // l'ultima mezza finestra serve al testo che sale sul bianco
  function draw() {
    const go = Math.pow(now, 1.25), level = smooth(clamp(now * 1.7, 0, 1)), blank = smooth(clamp((now - .3) / .32, 0, 1)), light = smooth(clamp((life - 1) / .8, 0, 1));
    slabs.forEach(({ at, id, parts }) => {
      const e = 1 - smooth(clamp(life / 1.25 - Math.abs(at) * .16 - (id ? 0 : .28), 0, 1)), a = at * STEP + Math.sign(at) * .06 + (id ? turn : 0) + e * .5 * (id ? 1 : 0), r = RADIUS - (id ? 0 : FORWARD) + e * 3;
      parts.forEach(({ g, u }) => { g.visible = e < .995; g.position.set(Math.sin(a) * r, 0, -Math.cos(a) * r); g.rotation.y = -a; u.uLean.value = e * LEAN; u.uShade.value = (id ? 1 - .4 * smooth(clamp((Math.abs(at) - 1) / 1.6, 0, 1)) : (.1 + .9 * light) * (u.uMirror.value ? .4 : 1)) * (1 - e * .9); if (u.uPulse) u.uPulse.value = reduced.matches ? 1 : ((walk - at + 4) % 5) * 1.15; if (g.words) g.words.material.opacity = 1 - blank; });
    });
    lamp.intensity = 7 * light;
    const near = -RADIUS + FORWARD + .12; camera.position.set(px * .22 * (1 - level), from.y * (1 - level) + .0 * level, from.z + (near - from.z) * go);
    camera.lookAt(px * .22 * (1 - level), camera.position.y + (aim.y - from.y) * (1 - level), aim.z); renderer.render(scene, camera);
    onMove(now); canvas.style.visibility = now > .995 ? 'hidden' : ''; const w = now > .93; if (w !== white) { white = w; onWhite(w); }
  }
  const wake = vacancyLoop({
    initial: now, progress, reduced, canRun: () => visible && !document.hidden,
    paint(position, dt) {
      now = position;
      life = reduced.matches ? 9 : life + dt;
      walk = (walk + dt * .55) % 5;
      px += (tx - px) * (1 - Math.exp(-dt * 4));
      turn = -px * .03;
      draw();
    }
  });
  const ray = new Raycaster(), n = new Vector2(), over = e => { const b = canvas.getBoundingClientRect(); n.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); ray.setFromCamera(n, camera); return ray.intersectObject(hit).length > 0; };
  canvas.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || reduced.matches) return; tx = e.clientX / innerWidth * 2 - 1; canvas.style.cursor = over(e) ? 'pointer' : ''; wake(); });
  canvas.addEventListener('click', e => { if (over(e)) onPick(); });
  addEventListener('scroll', wake, { passive: true });
  addEventListener('pageshow', wake);
  reduced.addEventListener('change', wake);
  document.addEventListener('visibilitychange', wake);
  // Observe the section even when the canvas itself disappears at the end of the zoom.
  new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting;
    wake();
  }).observe(track);
  canvas.addEventListener('webglcontextlost', e => e.preventDefault());
  canvas.addEventListener('webglcontextrestored', wake);
  resize();
  if (renderer.compileAsync) await renderer.compileAsync(scene, camera);
  new ResizeObserver(() => { resize(); wake(); }).observe(canvas);
  onReady();
  wake();
}
