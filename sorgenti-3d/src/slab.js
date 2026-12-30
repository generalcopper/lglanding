// Il blocco LG: volume stondato, smusso, curvatura e luce. Lo usano l'anello, il ritratto e lo scaffale.
import {
  BufferGeometry, CompressedCubeTexture, DataUtils, Float32BufferAttribute, HalfFloatType, LinearMipmapLinearFilter, RGBAFormat, SRGBColorSpace, Vector2
} from 'three';
import radiance from './studio.bin';

export const LEAN = Math.tan(9.5 * Math.PI / 180);          // inclinazione del logo LG
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const smooth = t => t * t * (3 - 2 * t);
export const mod = (n, m) => ((n % m) + m) % m;
export const loadImage = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
export const colorTexture = (t, renderer) => { t.colorSpace = SRGBColorSpace; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); return t; };
// La memoria video di una texture ha dimensione fissa: si libera prima di cambiare immagine.
export const fill = (t, image) => { t.dispose(); t.image = image; t.needsUpdate = true; };

/* ---------- geometria: rettangolo stondato con smusso, suddiviso per poterlo curvare ---------- */
function halfWidth(y, w, h, r) {
  const e = Math.abs(y) - (h / 2 - r);
  return e <= 0 ? w / 2 : w / 2 - r + Math.sqrt(Math.max(0, r * r - e * e));
}
function outline({ W, H, CORNER }, inset, n = 14, m = 18) {
  const w = W - inset * 2, h = H - inset * 2, r = Math.max(0.01, CORNER - inset), pts = [];
  const arc = (cx, cy, a0) => { for (let i = 0; i <= n; i++) { const a = a0 + Math.PI / 2 * i / n; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a), Math.cos(a), Math.sin(a)]); } };
  const edge = (x0, x1, y, ny) => { for (let i = 1; i < m; i++) pts.push([x0 + (x1 - x0) * i / m, y, 0, ny]); };
  const X = w / 2 - r, Y = h / 2 - r;
  arc(X, Y, 0); edge(X, -X, h / 2, 1); arc(-X, Y, Math.PI / 2); arc(-X, -Y, Math.PI); edge(-X, X, -h / 2, -1); arc(X, -Y, Math.PI * 1.5);
  pts.push([w / 2, Y, 1, 0]);
  return pts;
}
export function faceGeometry({ W, H, CORNER, BEVEL }) {
  const cols = 22, rows = [], half = H / 2 - BEVEL, r = CORNER - BEVEL;
  for (let i = 0; i <= 12; i++) rows.push(-half + r * (1 - Math.cos(Math.PI / 2 * i / 12)));
  for (let i = 1; i < 5; i++) rows.push(-half + r + (half * 2 - r * 2) * i / 5);
  for (let i = 12; i >= 0; i--) rows.push(half - r * (1 - Math.cos(Math.PI / 2 * i / 12)));
  const pos = [], nor = [], uv = [], idx = [];
  rows.forEach(y => {
    const hw = halfWidth(y, W - BEVEL * 2, H - BEVEL * 2, r);
    for (let c = 0; c <= cols; c++) { const x = -hw + 2 * hw * c / cols; pos.push(x, y, 0); nor.push(0, 0, 1); uv.push(x / W + .5, y / H + .5); }
  });
  for (let a = 0; a < rows.length - 1; a++) for (let c = 0; c < cols; c++) {
    const i = a * (cols + 1) + c, j = i + cols + 1; idx.push(i, i + 1, j, i + 1, j + 1, j);
  }
  return build(pos, nor, uv, idx);
}
export function bodyGeometry(size) {
  const { T, BEVEL } = size;
  const rings = [], S = 6;
  for (let i = 0; i <= S; i++) { const a = Math.PI / 2 * i / S; rings.push([BEVEL * (1 - Math.sin(a)), -BEVEL * (1 - Math.cos(a)), Math.sin(a), Math.cos(a)]); }
  rings.push([0, -T, 1, 0]);
  const pos = [], nor = [], uv = [], idx = []; let n = 0;
  rings.forEach(([inset, z, out, front]) => {
    const o = outline(size, inset); n = o.length;
    o.forEach(([x, y, nx, ny], k) => { pos.push(x, y, z); nor.push(nx * out, ny * out, front); uv.push(k / (n - 1), -z / T); });
  });
  for (let a = 0; a < rings.length - 1; a++) for (let c = 0; c < n - 1; c++) {
    const i = a * n + c, j = i + n; idx.push(i, j, i + 1, i + 1, j, j + 1);
  }
  return build(pos, nor, uv, idx);
}
export function build(pos, nor, uv, idx) {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(idx); return g;
}

/* ---------- il percorso di prelievo: una linea che passa da un blocco all'altro ---------- */
export function route(points, r = .09) {
  const out = []; const P = points.map(([x, y]) => new Vector2(x, y));
  P.forEach((p, i) => {
    if (i === 0 || i === P.length - 1) { out.push(p); return; }
    const a = P[i - 1].clone().sub(p), b = P[i + 1].clone().sub(p), k = Math.min(r, a.length() / 2, b.length() / 2); a.setLength(k); b.setLength(k);
    for (let t = 0; t <= 8; t++) { const u = t / 8, v = 1 - u; out.push(new Vector2(p.x + a.x * v * v + b.x * u * u, p.y + a.y * v * v + b.y * u * u)); }
  });
  const dense = [out[0]];
  for (let i = 1; i < out.length; i++) { const n = Math.max(1, Math.ceil(out[i].distanceTo(out[i - 1]) / .08)), q = out[i - 1]; for (let k = 1; k <= n; k++) dense.push(q.clone().lerp(out[i], k / n)); }
  const total = dense.reduce((s, p, i) => i ? s + p.distanceTo(dense[i - 1]) : 0, 0), pos = [], nor = [], uv = [], idx = []; let d = 0;
  dense.forEach((p, i) => {
    if (i) d += p.distanceTo(dense[i - 1]);
    const t = dense[Math.min(i + 1, dense.length - 1)].clone().sub(dense[Math.max(i - 1, 0)]).normalize(), w = .0085;
    pos.push(p.x - t.y * w, p.y + t.x * w, .012, p.x + t.y * w, p.y - t.x * w, .012); nor.push(0, 0, 1, 0, 0, 1); uv.push(d / total, 0, d / total, 1);
    if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k, k - 1, k + 1); }
  });
  return build(pos, nor, uv, idx);
}
/* ---------- materiali: curvatura, inclinazione e dissolvenza del riflesso nello shader ---------- */
export function shape(material, u, { H, line = false }) {
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = 'uniform float uBend;uniform float uLean;varying float vLgY;varying float vLgU;\n' + shader.vertexShader
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        float lgA=position.x*uBend;float lgS=sin(lgA),lgC=cos(lgA);
        objectNormal=vec3(objectNormal.x*lgC-objectNormal.z*lgS,objectNormal.y,objectNormal.x*lgS+objectNormal.z*lgC);`)
      .replace('#include <begin_vertex>', `
        float lgB=position.x*uBend;float lgR=1./uBend;
        vec3 transformed=vec3((lgR-position.z)*sin(lgB)+(position.y+${(H / 2).toFixed(3)})*uLean,position.y,lgR-(lgR-position.z)*cos(lgB));
        vLgY=position.y;vLgU=uv.x;`);
    shader.fragmentShader = 'uniform float uShade;uniform float uMirror;uniform float uPulse;varying float vLgY;varying float vLgU;\n' + shader.fragmentShader
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
        float lgF=mix(1.,.42*pow(clamp((${(-H / 2 + 1.15).toFixed(3)}-vLgY)/1.15,0.,1.),1.7),uMirror);
        gl_FragColor.rgb*=uShade*lgF;${line ? `
        float lgP=uPulse-vLgU;float lgG=lgP>0.?exp(-lgP*3.4):0.;
        gl_FragColor.a*=(.34+.66*lgG)*mix(1.,.3,uMirror);` : ''}`);
  };
  material.customProgramCacheKey = () => 'lg-' + H + material.type + (line ? '-l' : '');
  return material;
}

// Static HDR lighting from bake-studio.mjs. Three r188 expects all six mip
// slots. The two sharpest levels are unreachable with our roughness >= .24.
export function studio() {
  const values = Uint16Array.from({ length: 256 }, (_, i) => DataUtils.toHalfFloat(10 * (i / 255) ** 3));
  const empty = new Uint16Array(256 * 256 * 4);
  let index = 0;
  const faces = Array.from({ length: 6 }, () => {
    const mipmaps = [256, 128, 64, 32, 16, 8].map(width => {
      const length = width * width * 4;
      const data = width > 64 ? empty.subarray(0, length) : new Uint16Array(length);
      if (width <= 64) for (let i = 0; i < length; i += 4) {
        data[i] = values[radiance[index++]];
        data[i + 1] = values[radiance[index++]];
        data[i + 2] = values[radiance[index++]];
        data[i + 3] = 0x3c00;
      }
      return { data, width, height: width };
    });
    return { width: 256, height: 256, mipmaps };
  });
  const map = new CompressedCubeTexture(faces, RGBAFormat, HalfFloatType);
  map.minFilter = LinearMipmapLinearFilter;
  map.isPMREMTexture = true;
  map.needsUpdate = true;
  return map;
}

// One buffer allocation per actual size change. Resizing clears WebGL.
export function fitSurface(renderer, w, h, ratio) {
  renderer.setDrawingBufferSize(w, h, ratio);
}
