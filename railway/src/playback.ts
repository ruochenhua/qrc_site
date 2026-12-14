// Rendering can skip display refreshes, but the journey uses the full elapsed
// interval between accepted frames. Keep the target cadence on e.g. 144 Hz.
export function frameGate() {
  const interval = 1000 / 30;
  let next = 0;
  return (now: number, limited: boolean) => {
    if (!limited) {
      next = 0;
      return true;
    }
    if (now + 0.5 < next) return false;
    if (!next || now - next >= interval) next = now;
    next += interval;
    return true;
  };
}

export function renderScale(width: number, height: number, density: number, economy: boolean) {
  const budget = economy ? 1280000 : 3000000;
  return Math.min(density, economy ? 1 : 1.6, Math.sqrt(budget / Math.max(1, width * height)));
}
