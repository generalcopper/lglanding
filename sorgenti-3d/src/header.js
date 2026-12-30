import { headerState } from './header-state.js';

const header = document.getElementById('header');
if (header) {
  const body = document.body;
  const brands = document.getElementById('brands');
  const vacancy = document.querySelector('.vacancy');
  const update = headerState(scrollY, !brands && !vacancy);
  const bands = [...document.querySelectorAll('.band.light')];
  const small = matchMedia('(max-width:760px)');
  let pending = false;
  function paint() {
    pending = false;
    // Read before changing classes. Clamp elastic overscroll on iOS.
    const y = Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight));
    const brandArea = brands?.classList.contains('is-ring') ? document.getElementById('ringCanvas') : brands;
    const edge = brandArea ? Math.max(24, brandArea.getBoundingClientRect().bottom + scrollY - (small.matches ? 68 : 84)) : 24;
    const areas = bands.map(b => b.getBoundingClientRect()).map(b => [b.top, b.bottom]);
    if (vacancy?.classList.contains('is-white')) {
      const b = vacancy.getBoundingClientRect();
      areas.push([b.top, b.bottom]);
    }
    const pinned = body.classList.contains('menu-open') || !!header.querySelector(':focus-visible');
    const next = update(y, edge, areas, pinned);
    header.classList.toggle('scrolled', next.compact);
    header.classList.toggle('on-light', next.light);
    header.classList.toggle('hidden', next.hidden);
  }
  function schedule() {
    if (!pending) { pending = true; requestAnimationFrame(paint); }
  }
  for (const event of ['scroll', 'resize', 'pageshow', 'lg:vacancy-contrast']) {
    addEventListener(event, schedule, { passive: true });
  }
  header.addEventListener('focusin', schedule);
  header.addEventListener('focusout', schedule);
  new MutationObserver(schedule).observe(body, { attributes: true, attributeFilter: ['class'] });
  paint();
}
