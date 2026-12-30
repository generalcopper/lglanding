// "Cosa facciamo": un solo movimento continuo fra i cinque contenuti.
(function () {
  'use strict';
  const stage = document.querySelector('.work-stage');
  if (!stage) return;
  const items = Array.from(document.querySelectorAll('.work-item'));
  const panels = Array.from(stage.querySelectorAll('.work-media'));
  const media = panels.map(el => el.querySelector('video'));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width:900px)');
  const clamp = t => Math.max(0, Math.min(1, t));
  const smooth = t => t * t * (3 - 2 * t);
  const playing = new Set(), states = [];
  let frame = 0, near = false, size = 1, line = 0, position = null, last = null, dirty = true;
  let sections = [];

  function measure() {
    // Use the same stable viewport reference as the 58svh mobile text rows.
    const rowHeight = mobile.matches && parseFloat(getComputedStyle(items[0]).minHeight);
    const h = rowHeight ? rowHeight / .58 : document.documentElement.clientHeight;
    size = panels[0].clientHeight || 1;
    const pin = stage.clientHeight;
    line = mobile.matches ? pin + Math.max(48, Math.min(172, (h - pin) * .38)) : h / 2;
    sections = items.map(el => {
      const r = el.getBoundingClientRect();
      return { top: r.top + scrollY, height: Math.max(1, r.height) };
    });
    dirty = false;
  }

  function cursor() {
    const y = scrollY + line;
    // One curve crosses the boundary between two texts. Hold each image
    // steady while reading, with no abrupt stop halfway through the turn.
    for (let i = 1; i < sections.length; i++) {
      const edge = sections[i].top;
      const half = .30 * Math.min(sections[i - 1].height, sections[i].height);
      if (y <= edge + half) return i - 1 + smooth(clamp(.5 + (y - edge) / (2 * half)));
    }
    return sections.length - 1;
  }
  function prepare(v) {
    if (!v || !v.dataset.src || motion.matches || document.hidden) return;
    v.preload = 'metadata';
    v.muted = true;
    v.src = v.dataset.src;
    delete v.dataset.src;
  }
  function playback(v, active) {
    if (!v || playing.has(v) === active) return;
    if (active) {
      prepare(v);
      playing.add(v);
      const play = v.play();
      if (play) play.catch(() => {}); // The poster stays visible if autoplay is unavailable.
    } else {
      playing.delete(v);
      v.pause();
    }
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = null;
    position = null;
    media.forEach(v => playback(v, false));
  }
  function draw(time) {
    frame = 0;
    if (!near || document.hidden) return;
    if (dirty) measure();
    const target = cursor();
    const elapsed = last == null ? 16.67 : Math.max(0, Math.min(48, time - last));
    if (motion.matches || position == null || Math.abs(target - position) > 1.15) position = target;
    else position += (target - position) * (1 - Math.exp(-elapsed / 54));
    if (Math.abs(position - target) < .0008) position = target;
    const current = motion.matches ? Math.round(position) : position;
    panels.forEach((el, i) => {
      const d = Math.max(-1, Math.min(1, i - current)), off = Math.abs(d);
      if (states[i] !== d) {
        states[i] = d;
        const alpha = 1 - smooth(clamp((off - .40) / .56));
        el.style.opacity = alpha.toFixed(3);
        el.style.visibility = alpha > 0 ? 'visible' : 'hidden';
        el.style.transform = d && !motion.matches
          ? 'translate3d(0,' + (d * 66).toFixed(3) + '%, ' + (-off * size * .20).toFixed(2) + 'px) rotateX(' + (-d * 38).toFixed(2) + 'deg) scale(' + (1 - off * .09).toFixed(4) + ')'
          : 'none';
      }
      playback(media[i], !motion.matches && off < .9);
    });
    if (!navigator.connection?.saveData) prepare(media[Math.round(current) + 1]);
    last = position === target ? null : time;
    if (last !== null) schedule();
  }
  function schedule() {
    if (near && !document.hidden && !frame) frame = requestAnimationFrame(draw);
  }
  function reset() {
    dirty = true;
    states.length = 0;
    schedule();
  }
  if (!('IntersectionObserver' in window) || !('ResizeObserver' in window)) {
    near = true;
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', reset);
    reset();
    return;
  }
  const observer = new IntersectionObserver(entries => {
    near = entries[entries.length - 1].isIntersecting;
    if (near) reset(); else stop();
  }, { rootMargin: '55% 0px' });
  observer.observe(document.querySelector('.work'));
  const sizes = new ResizeObserver(reset);
  sizes.observe(stage);
  items.forEach(el => sizes.observe(el));
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', reset, { passive: true });
  addEventListener('pageshow', reset);
  addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : reset());
  if (motion.addEventListener) motion.addEventListener('change', reset);
})();
