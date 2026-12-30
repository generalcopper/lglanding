// Keep the original direction thresholds independent of changes in contrast.
export function headerState(initialY, legal) {
  let hidden = false, compact = false, light = false, last = initialY, up = 0, down = 0;
  return function sample(y, edge, bands, pinned) {
    const delta = y - last;
    last = y;
    compact = y > (compact ? Math.max(12, edge - 12) : edge);
    light = bands.some(([top, bottom]) => top <= (light ? 42 : 26) && bottom > (light ? 26 : 42));
    if (pinned || y <= 6 || (edge > 24 && y < edge)) {
      hidden = false;
      up = down = 0;
    } else if (delta > 0) {
      down += delta; up = 0;
      if (y > 120 && (legal || down > 80)) hidden = true;
    } else if (delta < 0) {
      up -= delta; down = 0;
      if (legal || up > 6) hidden = false;
    }
    return { hidden, compact, light };
  };
}
