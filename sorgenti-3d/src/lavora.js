import { createVacancy } from './vacancy.js';

const root = document.documentElement, reduced = matchMedia('(prefers-reduced-motion: reduce)'), hero = document.querySelector('.vacancy');
if (hero && root.classList.contains('has-ring')) requestAnimationFrame(() => setTimeout(() => {
  let last;
  createVacancy({
    canvas: document.getElementById('vacancyCanvas'), track: hero, reduced, lines: hero.dataset.lines.split('|'), note: hero.dataset.note.split('|'),
    onMove: p => {
      const value = p.toFixed(3);
      if (value === last) return;
      last = value;
      hero.style.setProperty('--p', value);
      hero.classList.toggle('is-moving', p > .36);
    },
    onWhite: on => { hero.classList.toggle('is-white', on); dispatchEvent(new Event('lg:vacancy-contrast')); },
    onPick: () => hero.querySelector('a[href="#posizione"]').click(),
    onReady: () => hero.classList.add('is-live')
  }).catch(() => root.classList.remove('has-ring'));
}, 0));
