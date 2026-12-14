import { Shapes, pi, type Point } from './shapes';

// A common fractured outline keeps neighbouring strata joined at their seams.
export function sandstone(
  m: Shapes,
  [x, y, z]: Point,
  radius: number,
  h: number,
  colour: string,
  rng: () => number,
) {
  const sides = 8;
  const offset = rng() * pi;
  const slope = rng() * 0.13 - 0.065;
  const edge = Array.from({ length: sides }, (_, i) => {
    const a = offset + (i * 2 * pi) / sides,
      r = radius * (0.84 + rng() * 0.29);
    return { dx: r * Math.sin(a), dz: r * Math.cos(a), crack: (rng() - 0.5) * 1.6 };
  });
  const seam = 0.53 + rng() * 0.23;
  const layers: [number, number, string][] = [
    [0, 1.04, colour],
    [seam, 0.76, colour],
    [seam + 0.02, 0.8, '#844034'],
    [seam + 0.07, 0.81, '#d98957'],
    [0.91, 0.68, colour],
    [0.935, 0.72, '#8e4733'],
    [0.98, 0.74, '#d98a56'],
    [1, 0.63, '#f4ae6a'],
  ];
  let prev: Point[] = [];
  for (const [height, width, c] of layers) {
    const ring: Point[] = edge.map(({ dx, dz, crack }) => [
      x + dx * width + slope * h * height,
      y + h * height + crack + dx * slope,
      z + dz * width,
    ]);
    for (let i = 0; i < sides; i++) {
      const j = (i + 1) % sides;
      if (prev.length) {
        const sun = (edge[j].dz - edge[i].dz + 0.55 * (edge[j].dx - edge[i].dx)) / radius;
        const shade = sun < -0.45 ? '#713c3a' : sun < 0 ? '#9c533f' : c;
        m.quad(shade, prev[i], prev[j], ring[j], ring[i]);
      }
      if (height === 1) m.tri('#e69b5f', ring[i], ring[j], [x + slope * h, y + h, z]);
    }
    prev = ring;
  }
}

// Root and petal centres share one stem. Inclined petals read from either window.
export function blossom(
  m: Shapes,
  x: number,
  y: number,
  z: number,
  h: number,
  c: string,
  phase: number,
) {
  const top: Point = [x, y + h, z];
  m.tri('#61832f', [x - 0.029, y - 0.04, z - 0.019], [x + 0.029, y - 0.04, z + 0.019], top);
  m.bendLast(1);
  const size = 0.094 + 0.045 * Math.sin(phase) ** 2;
  for (let j = 0; j < 5; j++) {
    const a = phase + (j * 2 * pi) / 5;
    const tip = (t: number): Point => [
      x + size * Math.cos(t),
      y + h + size * (0.35 - 0.77 * Math.sin(t) + 0.25 * Math.cos(phase+t)),
      z + size * 0.73 * Math.sin(t),
    ];
    m.tri(c, top, tip(a - 0.47), tip(a + 0.47));
    m.bendLast(3);
  }
}

export function hay(m: Shapes, [x, y, z]: Point) {
  m.tube('#d59535', x, y + 0.66, z, 0.97, 1.7, 'z', 1, 12);
  for (const d of [-0.54, 0.54]) m.tube('#906035', x, y + 0.66, z, 0.99, 0.078, 'z', 1, 12);
  for (const d of [-1, 1]) {
    for (const [r, col] of [
      [0.83, '#f4c45e'],
      [0.59, '#dda342'],
      [0.47, '#f6cb69'],
      [0.18, '#ae6c31'],
    ] as const)
      m.tube(col, x, y + 0.66, z + d * (0.89 - 0.04 * r), r, 0.014, 'z', 1, 12);
  }
}

export function bridgePost(m: Shapes, [x, , z]: Point, sign: number, light: boolean) {
  const dx = x + sign * 0.08;
  m.box('#244453', dx, 0.18, z, 0.32, 1.84, 0.35);
  m.box('#cc8a47', dx, 0.92, z, 0.38, 0.105, 0.41);
  m.box('#f6cf82', dx, 0.64, z, 0.33, 0.06, 0.36);
  if (!light) return;
  m.tube('#233d46', dx, 1.16, z, 0.1, 0.53);
  m.tube('#b46c36', dx, 1.42, z, 0.215, 0.12, 'y', 0.88, 8);
  m.illuminate(() => m.tube('#ffe7a4', dx, 1.71, z, 0.145, 0.49, 'y', 1.23, 6));
  m.tube('#285562', dx, 2.05, z, 0.265, 0.21, 'y', 0.14, 6);
  m.ball('#f7bd57', dx, 2.19, z, 0.075, 0.106, 0.075, true);
  for (const d of [-1, 1]) m.box('#514036', dx, 1.72, z + d * 0.145, 0.035, 0.56, 0.038);
}
