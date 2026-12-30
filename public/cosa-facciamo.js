// "Cosa facciamo": le immagini stanno su un tamburo che gira con lo scorrimento della pagina.
(function () {
  'use strict';
  var stage = document.querySelector('.work-stage');
  if (!stage) return;
  var items = Array.from(document.querySelectorAll('.work-item'));
  var media = Array.from(stage.querySelectorAll('.work-media'));
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var frame = 0, near = false, height = 1, shown = -1;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function cursor() {
    // Su telefono le immagini restano in alto: la linea di lettura sta sotto di loro.
    var line = innerWidth > 900 ? innerHeight * .5 : innerHeight * .62 + 40;
    for (var i = 0; i < items.length; i++) {
      var b = items[i].getBoundingClientRect();
      if (line < b.bottom || i === items.length - 1) {
        var t = clamp((line - b.top) / Math.max(1, b.height), 0, 1);
        // Ogni immagine resta ferma per gran parte del suo testo e gira nel passaggio.
        return i + (t < .22 ? -.5 * smooth((.22 - t) / .22) : t > .78 ? .5 * smooth((t - .78) / .22) : 0);
      }
    }
    return 0;
  }
  function video(el, on) {
    var v = el.querySelector('video');
    if (!v) return;
    if (on && !motion.matches && !document.hidden) {
      if (v.dataset.src) { v.src = v.dataset.src; v.removeAttribute('data-src'); v.muted = true; }
      if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    } else if (!v.paused) v.pause();
  }
  function render() {
    frame = 0;
    if (!near) return;
    var at = clamp(cursor(), 0, items.length - 1), radius = height * .78;
    media.forEach(function (el, i) {
      var d = clamp(i - at, -1, 1), off = Math.abs(d);
      if (motion.matches) { el.style.transform = 'none'; el.style.opacity = off < .5 ? 1 : 0; }
      else {
        el.style.transform = 'translate3d(0,0,' + (-radius).toFixed(1) + 'px) rotateX(' + (-d * 78).toFixed(2) + 'deg) translate3d(0,0,' + radius.toFixed(1) + 'px)';
        el.style.opacity = (1 - smooth(clamp((off - .12) / .62, 0, 1))).toFixed(3);
      }
      el.style.visibility = off > .9 ? 'hidden' : 'visible';
      el.style.zIndex = off < .5 ? 2 : 1;
      video(el, off < .62);
    });
    shown = Math.round(at);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(render); }
  function measure() { height = stage.clientHeight || 1; schedule(); }

  new IntersectionObserver(function (entries) {
    near = entries[0].isIntersecting;
    if (near) schedule(); else media.forEach(function (el) { video(el, false); });
  }, { rootMargin: '20% 0px' }).observe(document.querySelector('.work'));
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', measure, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  if (motion.addEventListener) motion.addEventListener('change', schedule);
  measure();
})();
