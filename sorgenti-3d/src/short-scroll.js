// A short adjustment on iOS can coast a few hundred pixels after lift-off.
// Keep direct native tracking, and end only a small, single-finger vertical drag
// without letting a flick carry it through the next part of the page.
export function shortScroll(view) {
  const mobile = view.matchMedia('(max-width:900px), (pointer:coarse) and (max-height:550px)');
  const limit = 36;
  const touchWebKit = view.CSS?.supports('-webkit-touch-callout', 'none');
  const passive = { passive: true };
  const root = view.document.documentElement;
  let start, frame = 0;
  function cancel() {
    start = null;
    if (frame) {
      view.cancelAnimationFrame(frame);
      frame = 0;
      root.classList.remove('end-short-scroll');
    }
  }
  function within(touch) {
    return touch && touch.identifier === start.id &&
      Math.abs(touch.clientY - start.y) <= limit && Math.abs(touch.clientX - start.x) <= limit;
  }
  view.addEventListener('touchstart', e => {
    cancel();
    if (!mobile.matches || e.touches.length !== 1 || view.visualViewport?.scale > 1 ||
        e.target.closest?.('input, textarea, select, [contenteditable], [role="dialog"], .mobile-nav, .lg-consent')) return;
    const t = e.touches[0];
    start = { id: t.identifier, x: t.clientX, y: t.clientY, top: view.scrollY, last: t.clientY };
  }, passive);
  view.addEventListener('touchmove', e => {
    if (!start) return;
    if (e.touches.length !== 1 || !within(e.touches[0])) return cancel();
    start.step = start.last - e.touches[0].clientY;
    start.last = e.touches[0].clientY;
    start.time = e.timeStamp;
  }, passive);
  view.addEventListener('touchcancel', cancel, passive);
  view.addEventListener('pagehide', cancel);
  view.document.addEventListener('visibilitychange', cancel);
  view.addEventListener('touchend', e => {
    const t = e.changedTouches[0];
    if (!start || e.touches.length || !within(t)) return cancel();
    const { x, y, top, time, step } = start;
    cancel();
    const at = view.scrollY, moved = at - top, dy = y - t.clientY;
    if (!mobile.matches || view.visualViewport?.scale > 1 ||
        Math.abs(dy) <= Math.abs(t.clientX - x) || dy * moved <= 0 || Math.abs(moved) > limit) return;
    // Leave rubber-banding and pull-to-refresh to the browser.
    const bottom = root.scrollHeight - view.innerHeight;
    if (at <= 0 || at >= bottom || top < 0 || top > bottom) return;
    // If the last touchmove and lift arrive together, Safari's scrollY can
    // still describe the previous frame. Use the actual, bounded finger travel
    // for a quick flick. A held drag stays exactly where it came to rest.
    const quick = touchWebKit && e.timeStamp - time < 14 && step * dy > 0 && Math.abs(step) >= 2;
    const target = quick && Math.abs(moved) < Math.abs(dy) ? top + dy : at;
    if (target <= 0 || target >= bottom) return;
    view.scrollTo({ top: target, behavior: 'instant' });

    // Chromium can start coasting on the compositor after touchend. Only if
    // motion continues, stop it for two paints without moving the page back.
    // Avoid changing the width on devices with non-overlay scrollbars.
    let checked = false;
    function settle() {
      frame = 0;
      const current = view.scrollY;
      if (current === at && !checked) {
        checked = true;
        frame = view.requestAnimationFrame(settle);
        return;
      }
      if ((current - at) * dy <= 0 || current <= 0 || current >= bottom ||
          root.clientWidth !== view.innerWidth || !mobile.matches || view.document.hidden) return;
      root.classList.add('end-short-scroll');
      frame = view.requestAnimationFrame(() => { frame = view.requestAnimationFrame(cancel); });
    }
    frame = view.requestAnimationFrame(settle);
  }, passive);
}
