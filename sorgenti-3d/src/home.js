import { createRing } from './ring.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const number = new Intl.NumberFormat('it-IT', { useGrouping: 'always' });

function ring() {
  const section = document.getElementById('brands');
  if (!section || !section.classList.contains('is-ring')) return;
  const stage = section.querySelector('.brand-stage'), canvas = document.getElementById('ringCanvas');
  const cards = [...section.querySelectorAll('.brand-track .card')];
  const prev = section.querySelector('.brand-nav-prev'), next = section.querySelector('.brand-nav-next');
  const fallback = () => { window.lgRingFallback(); canvas.remove(); cards.forEach(c => { c.removeAttribute('aria-hidden'); c.removeAttribute('tabindex'); }); if (window.lgStartRail) window.lgStartRail(); };
  let api;
  const wanted = Math.max(0, cards.findIndex(c => '#' + c.id === location.hash));
  function show(index) {
    cards.forEach((c, i) => {
      const on = i === index; c.classList.toggle('is-current', on);
      c.setAttribute('aria-hidden', String(!on)); c.tabIndex = on ? 0 : -1;
    });
  }
  show(wanted);
  try {
    api = createRing({ section, stage, canvas, cards, reduced, onChange: show, onFail: fallback, onReady() { section.dataset.ready = ''; } });
  } catch (error) { fallback(); return; }
  if (wanted) api.toBrand(wanted, true);
  prev.disabled = next.disabled = false;
  prev.addEventListener('click', () => api.step(-1)); next.addEventListener('click', () => api.step(1));
  stage.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); api.step(e.key === 'ArrowLeft' ? -1 : 1);
    if (document.activeElement !== stage) stage.focus({ preventScroll: true });
  });
  window.lgBrandRail = { goToCard(card, instant) { const i = cards.indexOf(card); if (i < 0) return; api.toBrand(i, instant); scrollTo({ top: 0, behavior: instant || reduced.matches ? 'instant' : 'smooth' }); } };
}


// Le altre scene si scaricano solo quando servono.
function soon(element, margin, load) {
  const io = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; io.disconnect(); load(); }, { rootMargin: margin }); io.observe(element);
}
if (document.documentElement.classList.contains('has-ring')) {
  // Prima il testo sullo schermo, poi il 3D.
  requestAnimationFrame(() => setTimeout(ring, 0));

  const section = document.getElementById('numeri'), out = section.querySelector('[data-count]');
  soon(section, '110% 0px', async () => {
    const facts = section.querySelector('.day-facts');
    let previous;
    const done = n => {
      out.textContent = number.format(n);
      const t = Math.max(0, Math.min(1, (n - 840) / 160));
      const reveal = (t * t * (3 - 2 * t)).toFixed(3);
      if (reveal !== previous) {
        facts.style.setProperty('--reveal', reveal);
        previous = reveal;
      }
      section.classList.toggle('is-complete', n === 1000);
    };
    try { const { createParcels } = await import('./parcels.js'); createParcels({ canvas: document.getElementById('parcelCanvas'), track: section, reduced, onCount: done }); section.classList.add('is-live'); }
    catch (error) { section.classList.remove('is-live'); done(1000); }
  });
}
