// Limit GPU memory by the actual area, without mistaking a phone capped at
// 30 Hz for a GPU falling behind. Never go below the native 1x density.
export function surfaceRatio(width, height, density) {
  const handheld = width <= 900;
  return Math.min(density || 1, handheld ? 3 : 1.75,
    Math.sqrt((handheld ? 2.8e6 : 4.2e6) / (width * height)));
}

export function qualityStep(ratio, ceiling, ms) {
  const floor = Math.min(ceiling, ceiling > 1.75 ? 2 : 1);
  if (ms > 39) return Math.max(floor, ratio - .25);
  if (ms < 35) return Math.min(ceiling, ratio + .25);
  return ratio;
}
