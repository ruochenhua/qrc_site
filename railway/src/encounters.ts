import { MathUtils } from 'three';
import { Shapes, random, pi, type Point } from './shapes';

export const circuit = 2048;
export const passingLane = -6.4;
type Position = (x: number, s: number, y: number) => Point;

// Pick landmarks in track coordinates, never from the order chunks load in.
export function itinerary(seed: number, lap: number) {
  const rand = random(seed ^ Math.imul(lap + 1, 0x9e3779b1));
  rand();
  const base = lap * circuit;
  const entrance = base + 672 + 32 * Math.floor(rand() * 3);
  const exit = entrance + (rand() < 0.5 ? 64 : 96);
  const meeting = base + 1152 + rand() * 64;
  // Alternate the setting of the station, and vary the view from the bridge.
  // Keep the two signature encounters on the first circuit.
  const coast = lap % 2 === 0;
  const station = base + (coast ? 192 : 1312) + 32 * Math.floor(rand() * 3);
  const stationName = coast ? '晴汐站' : '风穗站';
  const tunnelOpen = lap === 0 || rand() < 0.7;
  const crossing = lap === 0 || !tunnelOpen || rand() < 0.58;
  const lighthouse = lap === 0 ? 2 : 1 + Math.floor(rand() * 3);
  const secondBeacon = 9 + Math.floor(rand() * 3);
  const lake = base + 1600 + 32 * Math.floor(rand() * 8);
  const landmark = MathUtils.euclideanModulo(lap + seed, 3);
  const lakeSide = rand() < 0.5 ? -1 : 1;
  const windmills = Array.from({ length: 5 }, (_, i) => 30 + i * 3 + Math.floor(rand() * 3));
  return {
    entrance,
    exit,
    meeting,
    station,
    stationName,
    tunnelOpen,
    crossing,
    lighthouse,
    secondBeacon,
    lake,
    landmark,
    lakeSide,
    windmills,
  };
}
export function lane(s: number) {
  const u = MathUtils.euclideanModulo(s, circuit);
  return passingLane * MathUtils.smoothstep(u, 960, 1024) * (1 - MathUtils.smoothstep(u, 1344, 1408));
}

export function siding(m: Shapes, p: Position, start: number) {
  for (let s = start; s < start + 32; s += 2) {
    const x = lane(s),
      next = lane(s + 2);
    if (!x && !next) continue;
    const a = p(x, s, -0.17),
      b = p(next, s + 2, -0.17);
    m.beam('#826657', a, b, 3.72, 0.032);
    for (const sign of [-1, 1]) {
      const d = sign * 0.915;
      m.beam('#5d423a', p(x + d, s, -0.058), p(next + d, s + 2, -0.058), 0.14, 0.14);
      m.beam('#d2c7b4', p(x + d, s, 0.014), p(next + d, s + 2, 0.014), 0.135, 0.032);
    }
    for (let i = 0; i < 3; i++) {
      const k = s + (i * 2) / 3;
      if (lane(k) < -2.86)
        m.box('#69483d', ...p(lane(k), k, -0.14), 2.81, 0.12, 0.24, 0, Math.atan2(a[0] - b[0], 2));
    }
    const u = s % circuit;
    if (u === 1024 || u === 1344) {
      m.tube('#3c3a39', ...p(-9, s, 2.25), 0.115, 5.4);
      m.box('#263337', ...p(-9, s, 4.7), 0.83, 1.65, 0.49);
      for (const sign of [-1, 1]) {
        m.tube('#fbcb66', ...p(-9, s - sign * 0.255, 5), 0.25, 0.08, 'z');
        m.tube('#84ec97', ...p(-9, s - sign * 0.255, 4.4), 0.25, 0.08, 'z');
      }
    }
  }
}

// Build the vault along the same centreline samples as the rails. Rings meet
// exactly at chunk boundaries. The two portals have heavier dressed stone.
export function tunnel(m: Shapes, p: Position, start: number, entrance: number, exit: number) {
  const arch = (s: number, i: number, r: number) =>
    p(r * Math.cos((pi * i) / 20), s, 4.5 + r * Math.sin((pi * i) / 20));
  const stones = ['#645047', '#725950', '#876957', '#96745a'];
  const iron = '#3c383a',
    trim = '#be874e';
  for (let s = start; s < start + 32; s += 2) {
    const rib = s % 8 === 0;
    for (let i = 0; i < 20; i++) {
      m.quad(
        i % 2 ? '#4a4040' : '#534744',
        arch(s, i, 6),
        arch(s, i + 1, 6),
        arch(s + 2, i + 1, 6),
        arch(s + 2, i, 6),
      );
      if (rib) m.beam(iron, arch(s, i, 5.88), arch(s, i + 1, 5.88), 0.36, 0.46);
      if (i === 5 || i === 15) m.beam(trim, arch(s, i, 5.66), arch(s + 2, i, 5.66), 0.12);
    }
    for (const sign of [-1, 1]) {
      for (let row = 0; row < 6; row++) {
        const y = row * 0.85 - 0.6;
        m.quad(
          stones[(s / 2 + row) % 3],
          p(6 * sign, s, y),
          p(6 * sign, s + 2, y),
          p(6 * sign, s + 2, y + 0.85),
          p(6 * sign, s, y + 0.85),
        );
      }
      for (const y of [0.65, 1.03, 4.48])
        m.beam(iron, p(5.77 * sign, s, y), p(5.77 * sign, s + 2, y), 0.22);
      if (rib) {
        m.box(iron, ...p(5.86 * sign, s, 2), 0.46, 5, 0.5);
        for (const y of [0.5, 4.28]) m.box(trim, ...p(5.86 * sign, s, y), 0.56, 0.21, 0.7);
      }
      if (s % 8 === 4) {
        m.box(iron, ...p(5.66 * sign, s, 3.27), 0.9, 1.32, 0.38);
        m.tube('#fff3ab', ...p(5.18 * sign, s, 3.27), 0.268, 1.08);
        for (const y of [2.7, 3.84]) m.tube(trim, ...p(5.18 * sign, s, y), 0.37, 0.16);
      }
    }
  }
  // Staggered sandstone columns above and to each side of the bore.
  const rng = random(start * 7919);
  for (let row = 0; row < 3; row++) {
    const s = start + 10 + row * 6;
    for (let i = -4; i <= 4; i++) {
      const base = Math.abs(i) <= 1 ? 10.9 : -3;
      const top = 19 + rng() * 11 - Math.abs(i) * 1.24;
      m.tube(
        rng() > 0.5 ? '#ba6947' : '#a75a42',
        ...p(i * 10, s, (top + base) / 2),
        8.1,
        top - base,
        'y',
        0.8,
        8,
      );
    }
  }
  for (const end of [entrance, exit]) {
    if (end === entrance ? start !== end : start + 32 !== end) continue;
    const sign = end === entrance ? -1 : 1;
    for (const side of [-1, 1]) {
      m.box('#775447', ...p(side * 12, end, 5), 12, 12, 2);
      for (let row = 0; row < 9; row++) {
        m.box(
          stones[(row + 1) % 4],
          ...p(side * 12.7, end + sign * 1.05, 0.3 + row * 1.28),
          9.8,
          1.25,
          0.2,
        );
      }
      for (const pier of [8, 15]) {
        m.box('#674539', ...p(side * pier, end + sign * 1.29, 5.8), 1.19, 13.6, 0.84);
        for (const y of [0.5, 5, 10.75, 12.25])
          m.box(trim, ...p(side * pier, end + sign * 1.29, y), 1.53, 0.25, 1.08);
      }
      for (let i = 0; i < 7; i++)
        m.box(stones[i % 4], ...p(side * 6.69, end + sign, 0.35 + i * 0.65), 1.43, 0.635, 1.17);
      m.box(iron, ...p(side * 6.72, end + sign, 4.42), 1.75, 0.31, 1.35);
    }
    for (let i = 0; i < 20; i++) {
      const a = arch(end, i, 6),
        b = arch(end, i + 1, 6);
      m.quad('#775447', a, b, [b[0], 12, b[2]], [a[0], 12, a[2]]);
      m.beam(
        stones[i % 4],
        arch(end + sign * 0.7, i, 6.63),
        arch(end + sign * 0.7, i + 1, 6.63),
        1.36,
        1.55,
      );
      m.beam(trim, arch(end + sign * 1.53, i, 6.06), arch(end + sign * 1.53, i + 1, 6.06), 0.13);
    }
    m.box('#6d4941', ...p(0, end, 12.3), 34, 2.7, 3);
    m.box(iron, ...p(0, end, 13.8), 35, 0.48, 3.38);
    m.tube(trim, ...p(0, end + sign * 1.58, 12), 1.12, 0.37, 'z', 1, 24);
    m.tube(iron, ...p(0, end + sign * 1.8, 12), 0.91, 0.16, 'z', 1, 24);
    m.box('#ffda86', ...p(0, end + sign * 1.92, 12), 0.95, 0.95, 0.13, 0, 0, pi / 4);
  }
}
