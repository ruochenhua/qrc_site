import { Shapes, pi, random } from './shapes';

const gold = '#ffcc68',
  copper = '#d67638',
  cream = '#fff2ca',
  frame = '#663b32',
  ink = '#254559';
export function town(clock: boolean) {
  const b = new Shapes();
  const h = clock ? 23 : 10,
    r = clock ? 3.9 : 3;
  b.box(cream, 0, h / 2 - 3, 0, 2 * r, h + 6, 2 * r);
  for (const side of [-1, 1]) {
    for (const sign of [-1, 1]) b.box(frame, r * sign, h / 2, side * r, 0.39, h, 0.39);
    for (let y = 2; y < h - 3; y += 4) {
      if (side === 1) b.box(copper, 0, y - 1.7, 0, r * 2.16, 0.3, r * 2.16);
      for (const dx of [-1, 0, 1]) {
        b.illuminate(() => b.box(ink, dx * r * 0.61, y, side * r, 1.04, 2.38, 0.28));
        const u = dx * r * 0.61,
          v = side * (r + 0.18);
        b.illuminate(() => b.box(ink, r * side, y, u, 0.28, 2.38, 1.04));
        for (const [dy, w, c] of [
          [-1.19, 1.38, frame],
          [0.48, 1.11, copper],
          [1.19, 1.36, frame],
        ] as const) {
          b.box(c, u, y + dy, v, w, 0.12, 0.18);
          b.box(c, v, y + dy, u, 0.18, 0.12, w);
        }
      }
    }
    if (clock) {
      for (const [c, size, offset] of [
        [frame, 3, 0.1],
        [gold, 2.77, 0.27],
        [cream, 2.49, 0.4],
      ] as const) {
        b.tube(c, 0, h - 4, side * (r + offset), size, 0.2, 'z', 1, 32);
        b.tube(c, side * (r + offset), h - 4, 0, size, 0.2, 'x', 1, 32);
      }
      for (let i = 0; i < 12; i++) {
        const a = (i * pi) / 6,
          x = 2.15 * Math.sin(a),
          y = h - 4 + 2.15 * Math.cos(a);
        b.box(frame, x, y, side * (r + 0.56), 0.16, 0.42, 0.1, 0, 0, -a);
        b.box(frame, side * (r + 0.56), y, x, 0.1, 0.42, 0.16, a);
      }
      for (const a of [-0.8, 1.16]) {
        b.box(
          frame,
          Math.sin(a) * 0.87,
          h - 4 + Math.cos(a) * 0.87,
          side * (r + 0.62),
          0.14,
          1.94,
          0.1,
          0,
          0,
          -a,
        );
        b.box(
          frame,
          side * (r + 0.62),
          h - 4 + Math.cos(a) * 0.87,
          Math.sin(a) * 0.87,
          0.1,
          1.94,
          0.14,
          a,
        );
      }
    }
  }
  b.box(frame, 0, h, 0, 2 * r + 0.8, 0.7, 2 * r + 0.8);
  b.box(gold, 0, h + 0.45, 0, 2 * r + 0.6, 0.25, 2 * r + 0.6);
  b.ball(copper, 0, h + 0.42, 0, r * 1.03, r * 1.41, r * 1.03);
  for (let i = 0; i < 12; i++) {
    const a = (i * pi) / 6;
    for (let j = 0; j < 5; j++) {
      const f = (j * pi) / 10,
        g = f + pi / 10;
      b.beam(
        gold,
        [
          r * 1.04 * Math.cos(f) * Math.cos(a),
          h + 0.42 + r * 1.42 * Math.sin(f),
          r * 1.04 * Math.cos(f) * Math.sin(a),
        ],
        [
          r * 1.04 * Math.cos(g) * Math.cos(a),
          h + 0.42 + r * 1.42 * Math.sin(g),
          r * 1.04 * Math.cos(g) * Math.sin(a),
        ],
        0.1,
      );
    }
  }
  b.tube(frame, 0, h + r * 1.7, 0, r * 0.21, r);
  b.tube('#307377', 0, h + r * 2.6, 0, r * 0.38, r * 1.2, 'y', 0);
  b.ball(gold, 0, h + r * 3.2, 0, 0.36);
  return b.mesh();
}

export function tree(type: number) {
  const m = new Shapes(),
    rng = random(844 * type + 382);
  m.tube('#614531', 0, 2.1, 0, 0.38, 5.8, 'y', 0.51, 7);
  if (type === 0) {
    // Stagger the boughs so each layer has an irregular silhouette.
    const shades = ['#205d51', '#2e7550', '#40894d', '#6ba448', '#92ba45'];
    for (let i = 0; i < shades.length; i++) {
      const r = 2.14 - i * 0.34,
        y = 1.68 + i * 1.22;
      m.tube(shades[i], 0, y + 1.16, 0, r * 0.89, 2.68, 'y', 0.02, 10);
      for (let j = 0; j < 9; j++) {
        const angle = (j * 2 * pi) / 9 + i * 1.65;
        const end = r * (0.89 + rng() * 0.25);
        const b = y - rng() * 0.43;
        const x = end * Math.sin(angle),
          z = end * Math.cos(angle);
        const c = shades[Math.min(4, i + (j % 4 === 1 ? 1 : 0))];
        const dx = 0.32 * z,
          dz = -0.32 * x;
        m.tri(c, [0, y + 2.1, 0], [x * 0.66 + dx, y + 0.24, z * 0.66 + dz], [x, b, z]);
        m.tri(shades[i], [0, y + 2.1, 0], [x, b, z], [x * 0.66 - dx, y + 0.24, z * 0.66 - dz]);
      }
    }
  } else {
    // Forked limbs carry a darker skirt and small sunlit leaf clusters.
    const broad = type === 1;
    const leaves = broad
      ? ['#215748', '#398054', '#70a844', '#bdd951']
      : ['#446b45', '#699742', '#a7c740', '#e1dc62'];
    for (let i = 0; i < 15; i++) {
      const a = i * 2.4,
        r = (broad ? 2.6 : 2.14) * Math.sqrt(i / 15);
      const x = r * Math.sin(a),
        z = r * Math.cos(a);
      const y = 6.92 - r * (broad ? 0.85 : 1.09) + rng() * 1.1;
      if (i % 2 === 0) {
        const fork: [number, number, number] = [x * 0.65, y - 1.68, z * 0.65];
        m.beam('#563d32', [0, 1.86 + rng(), 0], fork, 0.24);
        m.beam('#80543a', fork, [x, y, z], 0.145);
      }
      const w = 1.31 + rng() * 0.67;
      m.ball(leaves[0], x, y - 0.83, z, w, 1.32, w * 0.91, true);
      m.ball(leaves[1], x - 0.18, y, z, w * 1.03, 1.24, w, true);
      m.ball(leaves[2], x - 0.38, y + 0.56, z + 0.14, w * 0.87, 0.96, w * 0.84, true);
      for (let j = 0; j < 5; j++) {
        const t = j * 1.26 + a;
        const u = x - 0.36 + w * 0.74 * Math.sin(t),
          v = z + w * 0.74 * Math.cos(t);
        const k = y + 0.51 + rng() * 0.64;
        const c = leaves[j % 3 === 0 ? 3 : 2];
        m.tri(c, [u - 0.47, k, v], [u + 0.41, k - 0.18, v + 0.15], [u, k + 0.33, v + 0.28]);
        m.tri(c, [u, k - 0.14, v - 0.56], [u + 0.2, k + 0.34, v], [u + 0.1, k, v + 0.35]);
      }
    }
  }
  return m.mesh();
}

export function lighthouse() {
  const b = new Shapes();
  // A rocky islet with a lantern gallery just above the coastal railway.
  b.ball('#555763', 0, -8, 0, 9, 5.3, 8, true);
  b.ball('#819763', 0, -4.88, 0, 6.5, 1.61, 6, true);
  b.tube('#725e53', 0, -3.12, 0, 3.6, 2.47, 'y', 0.87);
  for (let j = 0; j < 5; j++) {
    const radius = 2.8 - j * 0.238;
    b.tube(
      j % 2 === 1 ? '#c33829' : cream,
      0,
      -0.18 + j * 3.48,
      0,
      radius,
      3.49,
      'y',
      (radius - 0.238) / radius,
      24,
    );
    b.box(ink, 0, j * 3.48, radius - 0.089, 0.48, 1.05, 0.17);
  }
  for (let i = 0; i < 9; i++) {
    const a = (i * 2 * pi) / 9;
    b.ball(
      i % 2 ? '#656777' : '#848382',
      Math.cos(a) * 6.2,
      -7.8,
      Math.sin(a) * 6,
      2.4,
      2.1 + (i % 3),
      2,
      true,
    );
  }
  for (const y of [1.56, 5.04, 8.52, 12, 15.48])
    b.tube('#883e32', 0, y, 0, 2.75 - y * 0.068, 0.13, 'y', 1, 24);
  b.tube(ink, 0, 15.55, 0, 2.52, 0.46, 'y', 1, 24);
  b.illuminate(() => b.tube(gold, 0, 16.93, 0, 1.27, 2.45, 'y', 1, 20));
  b.tube('#c13722', 0, 18.91, 0, 1.94, 1.6, 'y', 0.06, 24);
  b.tube(frame, 0, 19.97, 0, 0.087, 1.69);
  for (let j = 0; j < 16; j++) {
    const a = (j * pi) / 8,
      c = Math.cos(a),
      d = Math.sin(a);
    b.box(ink, c * 2.27, 16.12, d * 2.27, 0.097, 0.95, 0.097);
    b.beam(
      ink,
      [c * 2.27, 16.58, d * 2.27],
      [Math.cos(a + pi / 8) * 2.27, 16.58, Math.sin(a + pi / 8) * 2.27],
      0.076,
    );
    if (j % 2 === 0) b.box(ink, c * 1.4, 16.93, d * 1.4, 0.13, 2.45, 0.13);
  }
  return b.mesh();
}

export function windmill() {
  const m = new Shapes(),
    rotor = new Shapes();
  m.tube('#f5deae', 0, 4.3, 0, 3.4, 15.3, 'y', 0.56, 16);
  m.tube(frame, 0, 11.93, 0, 2.52, 0.52);
  m.tube('#bb4932', 0, 13.91, 0, 2.68, 3.47, 'y', 0.05, 16);
  m.tube(frame, 0, 10, 1.4, 0.33, 3.06, 'z');
  for (const y of [2, 6, 9]) m.box(ink, 0, y, 2.86 - y * 0.088, 0.75, 1.35, 0.34);
  for (const y of [3.6, 7.42]) m.tube(copper, 0, y, 0, 3.15 - y * 0.09, 0.22);
  // Timber walk at the base, cleared by the projecting sail axle.
  m.tube(frame, 0, 3.54, 0, 2.91, 0.22, 'y', 1, 16);
  for (let i = 0; i < 16; i++) {
    const a = (i * pi) / 8,
      t = a + pi / 8;
    const x = 2.84 * Math.sin(a),
      z = 2.84 * Math.cos(a);

    m.box(frame, x, 4, z, 0.1, 1, 0.1);

    m.beam(cream, [x, 4.45, z], [2.84 * Math.sin(t), 4.45, 2.84 * Math.cos(t)], 0.11);
  }
  rotor.tube(copper, 0, 0, 0, 0.68, 0.75, 'z');
  for (let i = 0; i < 4; i++) {
    const a = (pi / 2) * i;
    const spar = (color: string, x: number, y: number, w: number, h: number, z: number) =>
      rotor.box(
        color,
        x * Math.cos(a) - y * Math.sin(a),
        x * Math.sin(a) + y * Math.cos(a),
        z,
        w,
        h,
        0.13,
        0,
        0,
        a,
      );
    spar(cream, 0.78, 5.38, 1.53, 6.18, 0);
    spar(frame, 0, 4.39, 0.19, 8.78, 0.11);
    spar(copper, 1.55, 5.35, 0.078, 6.26, 0.11);
    for (let j = 0; j < 6; j++) spar('#9d693f', 0.78, 2.44 + j * 1.16, 1.58, 0.075, 0.13);
  }
  return { tower: m.mesh(), sails: rotor.mesh() };
}

export function foundry() {
  const b = new Shapes();
  b.box('#98503b', 0, 2.9, 0, 10, 13.8, 9);
  b.box('#324550', 0, 10, 0, 10.7, 1.05, 9.58);
  for (const y of [1, 4, 7]) {
    b.box('#d28347', 0, y - 1.24, 0, 10.25, 0.33, 9.24);
    for (const sign of [-1, 1])
      for (let i = -2; i <= 2; i++) {
        const c = i % 2 === 0 ? ink : '#ffbd50';
        b.box(c, 5 * sign, y, i * 1.69, 0.24, 1.89, 1);
        b.box(c, i * 1.83, y, 4.5 * sign, 1, 1.89, 0.24);
      }
  }
  for (const side of [-1, 1]) {
    for (const y of [1.8, 4.8, 7.8]) {
      b.box('#ef9351', side * 5.14, y, 0, 0.13, 0.105, 9.1);
      b.box('#ef9351', 0, y, side * 4.64, 10, 0.105, 0.13);
    }
    for (const u of [-4.22, -0.84, 0.84, 4.22]) b.box('#583733', side * 5.08, 4.55, u, 0.34, 9.96, 0.23);
    for (const y of [10.66, 11.4]) b.box(copper, 0, y, side * 4.61, 10.6, 0.092, 0.085);
    for (let i = -4; i <= 4; i++) b.box(frame, i * 1.29, 10.96, side * 4.61, 0.08, 1, 0.09);
  }
  for (const x of [-2.55, 2.55]) {
    for (const side of [-1, 1]) {
      const d = Math.sign(x) * 4.19;
      b.tube(copper, d, 5, side * 4.62, 0.19, 10, 'y', 1, 8);
      b.box('#583731', x, 4.6, side * 4.61, 0.24, 9.5, 0.22);
    }
    const h = x < 0 ? 14 : 9;
    b.tube('#593942', x, 10 + h / 2, 0, 1.13, h, 'y', 0.65);
    for (const y of [10.52, 10 + h * 0.67, 9.87 + h]) b.tube(copper, x, y, 0, 1.18, 0.62);
  }
  return b.mesh();
}
