// Run only after changing the studio lights or the pinned Three.js version.
// Requires esbuild and Playwright with Chromium. The normal build uses studio.bin.
import { build } from 'esbuild';
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');

function capture(THREE) {
  const { Scene, Mesh, MeshBasicMaterial, Color, PlaneGeometry, BoxGeometry, BackSide, PMREMGenerator, WebGLRenderer } = THREE;
  const renderer = new WebGLRenderer();
  const s = new Scene();
  const panel = (w, h, x, y, z, i, c = '#ffffff') => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(i), side: 2 }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  s.add(new Mesh(new BoxGeometry(40, 40, 40), new MeshBasicMaterial({ color: '#07080b', side: BackSide })));
  panel(16, 3.2, 0, 11, 4, 9); panel(2.2, 14, -13, 3, 7, 7); panel(2.2, 14, 13, 3, 7, 7); panel(20, 5, 0, 6, 16, 1.6, '#cfe0ff');
  const generator = new PMREMGenerator(renderer);
  const target = generator.fromScene(s, .02);
  const gl = renderer.getContext(), bytes = [];
  if (target.width !== 256 || target.texture.mipmaps.length !== 6) throw Error('Check the new PMREM format');
  // Three r188 samples lod 5 * r * (2 - r). Even the most polished surface
  // (roughness .24) starts at lod 2.112. Keep all four levels it can sample.
  for (let face = 0; face < 6; face++) {
    for (let level = 2; level < 6; level++) {
      const n = 256 >> level, rgba = new Float32Array(4 * n * n);
      // Three flips X for an uploaded environment, unlike a render target.
      renderer.setRenderTarget(target, face < 2 ? 1 - face : face, level);
      gl.readPixels(0, 0, n, n, gl.RGBA, gl.FLOAT, rgba);
      if (gl.getError() !== gl.NO_ERROR) throw Error('Cannot read HDR lighting');
      for (let y = 0; y < n; y++) for (let x = n - 1; x >= 0; x--) {
        for (let c = 0; c < 3; c++) {
          const value = rgba[(y * n + x) * 4 + c];
          if (!Number.isFinite(value) || value > 10) throw Error('Lighting out of range');
          bytes.push(Math.round(255 * Math.cbrt(Math.max(0, value) / 10)));
        }
      }
    }
  }
  return bytes;
}

const code = await build({ stdin: { contents: "import * as T from 'three'; window.capture = () => (" + capture.toString() + ")(T);", resolveDir: process.cwd() }, bundle: true, write: false });
const browser = await chromium.launch({headless:true, args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
try {
  const page = await browser.newPage();
  await page.addScriptTag({ content: code.outputFiles[0].text });
  const result = await page.evaluate(() => window.capture());
  assert.equal(result.length, 97920);
  assert.ok(result.some(x => x > 220) && result.every(x => x > 0));
  writeFileSync('src/studio.bin', Uint8Array.from(result));
  console.log('Studio baked', result.length);
} finally { await browser.close(); }
