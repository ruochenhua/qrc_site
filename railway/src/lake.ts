import * as T from 'three';
import { Shapes, pi } from './shapes';

const stone = '#dfbd8b',
  marble = '#fff0c7',
  moss = '#89aa48',
  gold = '#f3b34c',
  blue = '#175d6c';
function islet(m: Shapes, x: number, z: number, r: number) {
  m.ball('#9adecc', x, -8.96, z, r * 1.09, 0.12, r * 0.96, true);
  m.ball('#6f7171', x, -9.8, z, r, 5.3, r * 0.9, true);
  m.tube(moss, x, -6.39, z, r * 0.81, 1.88, 'y', 0.94, 10);
}

export function observatory() {
  const m = new Shapes(),
    rings = new Shapes();
  islet(m, 0, 0, 17);
  m.tube('#816358', 0, -4.68, 0, 11.2, 2.4, 'y', 0.9, 16);
  m.tube(marble, 0, -3.28, 0, 10.2, 0.53);
  m.tube(stone, 0, 1.36, 0, 6.6, 10, 'y', 0.89, 16);
  m.tube(blue, 0, 1.8, 0, 6.24, 4.36);
  for (let i = 0; i < 16; i++) {
    const a = (pi * i) / 8,
      x = Math.cos(a) * 6.27,
      z = Math.sin(a) * 6.27;
    m.tube(marble, x, 1.36, z, 0.39, 9.8);
    for (const y of [-0.14, 4.88]) m.tube(gold, x, y, z, 0.59, 0.63);
  }
  for (const y of [-2.9, 5.6, 6.66]) m.tube(gold, 0, y, 0, 7.8, 0.45, 'y', 1, 24);
  m.tube(blue, 0, 6.11, 0, 7.45, 1.03, 'y', 1, 24);
  m.ball(blue, 0, 6.56, 0, 6.86, 4.28, 6.86);
  m.tube(gold, 0, 11.3, 0, 1.16, 3.88, 'y', 0.69);
  m.ball(gold, 0, 13.3, 0, 1.49);
  // Gilded armillary sphere with three inclined orbits.
  rings.ball('#ffe686', 0, 0, 0, 1.83);
  for (const tilt of [-0.9, 0.49, 1.58]) {
    const point = (i: number): [number, number, number] => {
      const a = (i * pi) / 24;
      return [6.2 * Math.cos(a), 6.2 * Math.sin(a) * Math.cos(tilt), 6.2 * Math.sin(a) * Math.sin(tilt)];
    };
    for (let i = 0; i < 48; i++) rings.beam(gold, point(i), point(i + 1), 0.19);
    rings.ball(tilt < 0 ? '#ef784c' : '#36b7c9', ...point(tilt * 13), 0.72);
  }
  return { base: m.mesh(), rings: rings.mesh() };
}
export function ruins() {
  const m = new Shapes();
  for (let k = -2; k <= 2; k++) {
    const z = k * 12;
    islet(m, 0, z, 5.9);
    const top = k === 2 ? 1.9 : k === -2 ? 5.7 : 9.42;
    m.tube(stone, 0, (top - 6) / 2, z, 1.84, top + 6, 'y', 0.8, 10);
    for (const y of [-3, top - 0.5, top]) m.box(marble, 0, y, z, 3.94, 0.56, 4.1);
    m.box(moss, 0, top + 0.36, z, 4, 0.3, 4.16);
    if (k < -1 || k > 0) continue;
    const arc = (i: number, r: number, x: number): [number, number, number] => [
      x,
      9.4 + Math.sin((i * pi) / 16) * r,
      z + 6 + Math.cos((i * pi) / 16) * r,
    ];
    for (let i = 0; i < 16; i++) {
      for (const a of [-1.6, 1.6]) {
        m.quad(
          i % 2 ? marble : stone,
          arc(i, 4.47, a),
          arc(i, 6.1, a),
          arc(i + 1, 6.1, a),
          arc(i + 1, 4.47, a),
        );
        if (i % 3 === 0) {
          const [, y, z0] = arc(i, 6.1, a);
          const count = 3 + ((7 * i + k + 1) % 6);
          for (let j = 0; j < count; j++)
            m.ball(
              j % 2 ? moss : '#698e44',
              a * 1.04,
              y + 0.1 - j * 0.42,
              z0 + 0.18 * Math.sin(j * 3),
              0.26,
              0.47,
              0.48 - j * 0.038,
              true,
            );
        }
      }
      for (const r of [4.47, 6.1])
        m.quad(
          r > 5 ? moss : '#987655',
          arc(i, r, 1.6),
          arc(i, r, -1.6),
          arc(i + 1, r, -1.6),
          arc(i + 1, r, 1.6),
        );
    }
  }
  return m.mesh();
}

function sailboat(color: string, material: T.Material) {
  const m = new Shapes();
  m.ball('#96efe0', 0, 0.066, 0, 1.92, 0.082, 5.42);
  m.ball('#196974', 0, 0.12, 0, 1.64, 0.114, 4.83);
  m.ball('#704537', 0, 0.57, 0, 1.41, 1.22, 4.8);
  m.ball('#ede1b0', 0, 1.07, 0, 1.46, 0.41, 4.5);
  m.tube('#794432', 0, 6, 0, 0.095, 10.71);
  m.box('#8b3f26', 0, 1.44, -1.65, 1.5, 0.39, 1.7);
  for (const sign of [-1, 1]) {
    m.beam('#70412c', [0, sign < 0 ? 10.92 : 8.65, 0], [0, 1.2, sign * 4.54], 0.041);
    for (let j = -2; j <= 2; j++) m.tube(gold, sign * 1.31, 0.91, j * 0.92, 0.106, 0.13, 'x', 1, 8);
  }
  // The panels follow a convex billow, tapering at the masthead.
  for (const sign of [-1, 1]) {
    const at = (v: number, u: number): [number, number, number] => [
      0.83 * Math.sin(pi * u) * (1 - v),
      1.91 + v * (sign < 0 ? 8.99 : 6.65) + u * 0.43,
      sign * (0.16 + 3.94 * u * (1 - v)),
    ];
    for (let j = 0; j < 8; j++)
      for (let i = 0; i < 5; i++) {
        const a = j / 8,
          b = (j + 1) / 8,
          c = i / 5,
          d = (i + 1) / 5;
        m.quad(
          j === 1 || j === 6 ? color : i < 2 ? '#fff7d4' : '#f1d8a1',
          at(a, c),
          at(b, c),
          at(b, d),
          at(a, d),
        );
      }
  }
  m.tri(color, [0, 11.3, 0], [0, 10.38, 0], [0.34, 10.92, -2.37]);
  const mesh: T.Mesh = m.mesh();
  mesh.material = material;
  return mesh;
}

export function flotilla(material: T.Material) {
  const group = new T.Group();
  const boats = ['#b63629', '#0a7b91', '#dc7824'].map((color) => sailboat(color, material));
  group.add(...boats);
  function update(s: number, seconds: number, centre: number, side: number) {
    group.visible = Math.abs(centre - s) < 314;
    if (!group.visible) return;
    for (const [i, boat] of boats.entries()) {
      const a = seconds * 0.047 + i * 2.16;
      boat.position.set(
        side * (59 + 13 * Math.cos(a) + i * 9),
        -9 + 0.13 * Math.sin(seconds * 1.7 + i),
        s - centre + 33 * Math.sin(a) + i * 14,
      );
      boat.rotation.set(
        0.035 * Math.sin(seconds + i),
        Math.atan2(-side * 13 * Math.sin(a), 33 * Math.cos(a)),
        0.087 * Math.sin(seconds * 1.14 + i),
      );
      boat.scale.setScalar(1.12 + i * 0.19);
    }
  }
  return { group, update };
}
