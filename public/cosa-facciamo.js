// "Cosa facciamo": contenuti in pagina su mobile, rotazione a lato del testo su desktop.
(function () {
  'use strict';
  const stage = document.querySelector('.work-stage');
  if (!stage) return;
  const items = Array.from(document.querySelectorAll('.work-item'));
  const panels = Array.from(stage.querySelectorAll('.work-media'));
  const media = panels.map(el => el.querySelector('video'));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width:900px), (pointer:coarse) and (max-height:550px)');
  const playButton = document.getElementById('workPlay');
  const clamp = t => Math.max(0, Math.min(1, t));
  const smooth = t => t * t * (3 - 2 * t);
  const states = [];
  let frame = 0, near = false, size = 1, line = 0, dirty = true;
  let sections = [];

  function measure() {
    size = panels[0].clientHeight || 1;
    line = document.documentElement.clientHeight / 2;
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
    if (mobile.matches || !near || document.hidden) return;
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

  // Let the browser scroll the illustrated articles. Only playback depends
  // on visibility. A toolbar resize never changes the active illustration.
  const ratios = new Map();
  let observer, sizes;
  function playInline() {
    let best = -1, ratio = 0;
    if (!motion.matches && !document.hidden) {
      media.forEach((v, i) => {
        const visible = ratios.get(v) || 0;
        if (visible >= .12 && visible > ratio) { best = i; ratio = visible; }
      });
    }
    if (playButton && best >= 0) playButton.style.gridRow = (best * 2 + 1) + ' / span 1';
    media.forEach((v, i) => playback(v, i === best, i === best));
  }
  function layout() {
    stop();
    near = false;
    ratios.clear();
    observer?.disconnect();
    sizes?.disconnect();
    removeEventListener('scroll', schedule);
    removeEventListener('resize', reset);
    stage.classList.toggle('is-inline', mobile.matches);
    if (mobile.matches) {
      panels.forEach(el => {
        el.style.removeProperty('visibility');
        el.style.removeProperty('transform');
      });
      if (!('IntersectionObserver' in window)) return;
      observer = new IntersectionObserver((entries, current) => {
        if (current !== observer) return;
        for (const entry of entries) ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
        playInline();
      }, { threshold: [0, .12, .5, .85] });
      media.forEach(v => { if (v) observer.observe(v); });
      return;
    }
    playButton?.style.removeProperty('grid-row');
    near = true;
    if ('IntersectionObserver' in window && 'ResizeObserver' in window) {
      near = false;
      observer = new IntersectionObserver((entries, current) => {
        if (current !== observer) return;
        near = entries[entries.length - 1].isIntersecting;
        if (near) reset(); else stop();
      }, { rootMargin: '55% 0px' });
      observer.observe(document.querySelector('.work'));
      sizes = new ResizeObserver(reset);
      sizes.observe(stage);
      items.forEach(el => sizes.observe(el));
    }
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', reset, { passive: true });
    reset();
  }
  function resume() { if (mobile.matches) playInline(); else reset(); }
  addEventListener('pageshow', resume);
  addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : resume());
  if (motion.addEventListener) motion.addEventListener('change', resume);
  if (mobile.addEventListener) mobile.addEventListener('change', layout);
  else mobile.addListener(layout);
  layout();
})();
