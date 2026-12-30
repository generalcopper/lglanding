// Compila i moduli 3D in ../public/lg3d e aggiorna i loro nomi in index.html e lavora-con-noi.html.
import { build } from 'esbuild';
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const pub = '../public/', out = pub + 'lg3d/', pages = { 'src/home.js': 'index.html', 'src/lavora.js': 'lavora-con-noi.html' };
readdirSync(out).filter(f => f.endsWith('.js')).forEach(f => rmSync(out + f));
const { metafile } = await build({ entryPoints: [...Object.keys(pages), 'src/header.js'], loader: { '.bin': 'binary' }, bundle: true, splitting: true, minify: true, format: 'esm', target: 'es2020', outdir: out, entryNames: '[name]-[hash]', chunkNames: 'parte-[hash]', metafile: true });
for (const [path, o] of Object.entries(metafile.outputs)) {
  const page = pages[o.entryPoint]; if (!page) continue;
  const url = p => '/' + p.split('public/')[1], files = [path, ...o.imports.filter(i => i.kind === 'import-statement').map(i => i.path)].map(url);
  let html = readFileSync(pub + page, 'utf8').replace(/(<link rel="modulepreload" href="[^"]+">\n?)+/, files.map(f => `<link rel="modulepreload" href="${f}">\n`).join(''));
  html = html.replace(/<script type="module" src="\/lg3d\/[^"]+"/, `<script type="module" src="${files[0]}"`);
  writeFileSync(pub + page, html);
}

const bar = Object.keys(metafile.outputs).find(key => metafile.outputs[key].entryPoint === 'src/header.js');
const src = '/' + bar.split('public/')[1];
for (const page of [...Object.values(pages), 'privacy-policy.html', 'cookie-policy.html']) {
  let html = readFileSync(pub + page, 'utf8');
  if (!html.includes('src="/lg3d/header-')) throw Error('Missing header module: ' + page);
  html = html.replace(/src="\/lg3d\/header-[\w-]+\.js"/, 'src="' + src + '"');
  // One small variable font, available before either hero can paint.
  const data = readFileSync(pub + 'geist-latin.woff2').toString('base64');
  const face = "@font-face{font-family:'Geist';src:url('data:font/woff2;base64," + data + "') format('woff2');font-weight:400 600;font-display:block}";
  if (!html.includes("@font-face{font-family:'Geist';")) throw Error('Missing Geist face: ' + page);
  html = html.replace(/@font-face\{font-family:'Geist';[^}]+\}/, face);
  writeFileSync(pub + page, html);
}
