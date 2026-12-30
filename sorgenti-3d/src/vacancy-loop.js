// The first rAF timestamp can precede the scroll handler that requested it.
// Keep all deltas on the frame clock and hold the lock through paint().
// Both scroll scenes use this clock. When motion is off the vacancy
// stays on its opening frame and the parcels show the completed grid.
export function scrollLoop({ initial, progress, canRun, reduced, reducedPosition = 0, paint, request = requestAnimationFrame }) {
  let active = false, previous = null, position = initial;
  function tick(time) {
    if (!canRun()) { active = false; return; }
    const dt = previous === null ? 1 / 60 : Math.max(0, Math.min(.05, (time - previous) / 1000));
    previous = time;
    const target = Math.min(1, Math.max(0, progress()));
    position = reduced.matches ? reducedPosition : position + (target - position) * (1 - Math.exp(-dt * 9));
    if (Math.abs(target - position) < .0004) position = target;
    position = Math.min(1, Math.max(0, position));
    paint(position, dt);
    if (!reduced.matches && (target < 1 || position < 1)) request(tick);
    else active = false;
  }
  return function wake() {
    if (active || !canRun()) return;
    previous = null;
    active = true;
    request(tick);
  };
}
