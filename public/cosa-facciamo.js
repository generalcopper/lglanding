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
  const states = [];
  let frame = 0, near = false, size = 1, line = 0, dirty = true;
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
    // The reel rests while reading and follows the scroll directly through each turn.
    for (let i = 1; i < sections.length; i++) {
      const edge = sections[i].top;
      const half = .22 * Math.min(sections[i - 1].height, sections[i].height);
      if (y <= edge + half) return i - 1 + smooth(clamp(.5 + (y - edge) / (2 * half)));
    }
    return sections.length - 1;
  }
  function prepare(v) {
    if (!v || !v.dataset.src || motion.matches || document.hidden) return;
    v.preload = 'metadata';
    v.muted = v.defaultMuted = v.playsInline = true;
    v.setAttribute('webkit-playsinline', '');
    v.src = v.dataset.src;
    delete v.dataset.src;
  }
  function playback(v, active, primary = false) {
    if (!v) return;
    if (active) prepare(v);
    if (window.lgSetWorkVideo) window.lgSetWorkVideo(v, active, primary);
    else if (!active && !v.paused) v.pause();
    else if (active && v.paused) v.play()?.catch(() => {});
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    media.forEach(v => playback(v, false));
  }
  function draw() {
    frame = 0;
    if (!near || document.hidden) return;
    if (dirty) measure();
    const at = cursor();
    const current = motion.matches ? Math.round(at) : at;
    // The original 78-degree drum. Adjacent faces meet edge to edge, with
    // a small white gap. No transparency, scaling, or motion after scrolling.
    const radius = (size / (2 * Math.tan(39 * Math.PI / 180)) + 4).toFixed(2);
    panels.forEach((el, i) => {
      const d = Math.max(-1, Math.min(1, i - current)), off = Math.abs(d);
      if (states[i] !== d) {
        states[i] = d;
        el.style.visibility = off < 1 ? 'visible' : 'hidden';
        el.style.transform = d && off < 1
          ? 'translateZ(-' + radius + 'px) rotateX(' + (-d * 78).toFixed(3) + 'deg) translateZ(' + radius + 'px)'
          : 'none';
      }
      playback(media[i], !motion.matches && off < .84, i === Math.round(current));
    });
    if (!navigator.connection?.saveData && (current > 0 || sections[0].top - scrollY < innerHeight)) {
      prepare(media[Math.round(current) + 1]);
    }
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
