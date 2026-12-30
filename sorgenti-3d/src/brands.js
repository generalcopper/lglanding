// Marchi, percorso di prelievo e grafica dei blocchi: comuni all'anello della home e alla pagina "Lavora con noi".
import { clamp, route, shape as shapeFor } from './slab.js';

export const SIZE = { W: 2, H: 2.56, T: .36, CORNER: .2, BEVEL: .045 };
const { W, H } = SIZE;
export const shape = (material, u, line) => shapeFor(material, u, { H, line });
export const RADIUS = 5.3;

// I quattro marchi, nell'ordine delle card in pagina. "tint" colora i fianchi del blocco.
export const FLOOR = -H / 2;
export const BRANDS = [
  { id: 'bionee', symbol: '/simbolo-bionee.webp', logo: '/bionee-logo-272h.webp', base: '#8CBF3F', deep: '#3F6F1C', tint: '#4f8423', logoWidth: 0.66,
    layers: [{ src: '/oggetto-bionee.webp', h: 1.9, z: .4 }] },
  { id: 'ilovepaghe', symbol: '/simbolo-ilovepaghe.webp', logo: '/ilovepaghe-logo-272h.webp', base: '#2A7BF0', deep: '#0F4DB4', tint: '#1a62d6', logoWidth: 0.74,
    layers: [{ src: '/oggetto-ilovepaghe-1.webp', h: 1.86, z: .3 }, { src: '/oggetto-ilovepaghe-2.webp', h: .7, z: .56, y: -.13 }] },
  { id: 'cedoly', symbol: '/simbolo-cedoly.webp', logo: '/cedoly-logo-272h.webp', film: '#6c6c6c', base: '#12706D', deep: '#083A40', tint: '#0d6b68', logoWidth: 0.68,
    layers: [{ src: '/oggetto-cedoly.webp', h: 1.84, z: .38 }] },
  { id: 'picking', symbol: '/simbolo-picking.webp', logo: '/picking-logo-272h.webp', base: '#F65A20', deep: '#C23803', tint: '#d8440c', logoWidth: 0.74, logoOnColor: '/picking-logo-su-arancio.webp', layers: [], shelves: true }
];


const EDGE = W / 2 - .02, LOW = -.66;
export const ROUTES = {
  arch: route([[-EDGE, LOW], [-.8, LOW], [-.8, .5], [.8, .5], [.8, LOW], [EDGE, LOW]]),
  dip: route([[-EDGE, LOW], [-.46, LOW], [-.46, -1.02], [.46, -1.02], [.46, LOW], [EDGE, LOW]]),
  shelf: route([[-EDGE, LOW], [-.93, LOW], [-.93, .62], [.43, .62], [.43, -.2]])
};
export function artwork(brand, img, strength = .13) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 984; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, c.height); g.addColorStop(0, brand.base); g.addColorStop(1, brand.deep);
  x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
  // Simbolo a tutta altezza, tono su tono: esce dai bordi come una stampa su cartone.
  const s = c.height * 1.12 / Math.max(img.height, img.width * .82), w = img.width * s, h = img.height * s;
  const t = document.createElement('canvas'); t.width = c.width; t.height = c.height; const y = t.getContext('2d');
  y.drawImage(img, (c.width - w) / 2 + c.width * .1, (c.height - h) / 2, w, h);
  y.globalCompositeOperation = 'source-in'; y.fillStyle = '#fff'; y.fillRect(0, 0, t.width, t.height);
  x.globalAlpha = strength; x.drawImage(t, 0, 0);
  return c;
}

