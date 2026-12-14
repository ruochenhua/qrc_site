import * as T from 'three';
import { Shapes, pi } from './shapes';

const dark = '#102f35',
  gold = '#f3bb58',
  brass = '#b27634',
  iron = '#29313b',
  cream = '#ffe6a4',
  black = '#191f2a',
  wine = '#9d3831';

// 1 = iron or paint, 2 = brass, 3 = arched roof, 4 = coach body, 5 = coach brass.
const rollingStock = (c: string) => (c === gold || c === brass || c === '#ecce96' ? 2 : 1);
const roofColours = new Set(['#64777a', '#516368', '#374851', '#293941']);
const coachFinish = (c: string) => (roofColours.has(c) ? 3 : rollingStock(c) === 2 ? 5 : 4);

function chassis(m: Shapes, length: number) {
  m.box(black, 0, 0.85, 0, 2.48, 0.43, length);
  m.box(iron, 0, 1.06, 0, 2.84, 0.15, length + 0.08);
  m.box(brass, 0, 1.16, 0, 2.82, 0.05, length);
  for (const s of [-1, 1]) {
    m.box(wine, 0, 0.89, (s * length) / 2, 2.8, 0.29, 0.15);
    for (const t of [-1, 1]) {
      m.tube(black, t * 0.91, 0.85, s * (length / 2 + 0.18), 0.105, 0.38, 'z');
      m.tube(iron, t * 0.91, 0.85, s * (length / 2 + 0.36), 0.19, 0.1, 'z');
    }
    m.box(black, 0, 0.62, s * (length / 2 + 0.21), 0.3, 0.16, 0.56);
  }
}
function wheels(radius: number) {
  const m = new Shapes(rollingStock);
  for (const s of [-1, 1]) {
    m.tube(black, s * 0.91, 0, 0, radius, 0.27, 'x', 1, 24);
    m.tube('#94908a', s * 1.055, 0, 0, radius * 0.93, 0.03, 'x', 1, 24);
    m.tube(iron, s * 1.08, 0, 0, radius * 0.82, 0.04, 'x', 1, 24);
    for (let i = 0; i < 6; i++) m.box(wine, s * 1.12, 0, 0, 0.07, radius * 1.65, 0.067, (i * pi) / 6);
    m.tube(gold, s * 1.17, 0, 0, 0.14, 0.1, 'x');
  }
  return m.mesh();
}
// A continuous arched shell. The ribs sit on the same section curve as
// the sheet metal so the end trim follows the roof even at a grazing angle.
function coachRoof(m: Shapes) {
  const height = (x: number) => 4.015 - 0.164 * x * x;
  const shade = (x: number) =>
    x < -0.7 ? '#64777a' : x < 0.34 ? '#516368' : x < 1.08 ? '#374851' : '#293941';
  const steps = 28;
  for (let i = 0; i < steps; i++) {
    const a = -1.52 + (3.04 * i) / steps,
      b = -1.52 + (3.04 * (i + 1)) / steps;
    const y = height(a),
      h = height(b);
    m.patch(
      [a, y, -4.14],
      [a, y, 4.14],
      [b, h, 4.14],
      [b, h, -4.14],
      [shade(a), shade(a), shade(b), shade(b)],
    );
    for (const sign of [-1, 1]) {
      const z = 4.14 * sign;
      m.quad(dark, [a, y, z], [b, h, z], [b, 3.575, z], [a, 3.575, z]);
      m.quad(
        gold,
        [a, y + 0.02, z + sign * 0.016],
        [b, h + 0.02, z + sign * 0.016],
        [b, h - 0.049, z + sign * 0.016],
        [a, y - 0.049, z + sign * 0.016],
      );
    }
    for (const z of [-4.12, -2.1, 0, 2.1, 4.12]) {
      m.beam(Math.abs(z) > 4 ? brass : '#24363c', [a, y + 0.006, z], [b, h + 0.006, z], 0.044, 0.062);
    }
  }
  for (const sign of [-1, 1]) {
    m.box(dark, sign * 1.495, 3.6, 0, 0.073, 0.09, 8.28);
    m.tube(gold, sign * 1.52, 3.575, 0, 0.023, 8.29, 'z', 1, 10);
  }
  for (const z of [-3, -1, 1, 3]) {
    m.tube(iron, 0, 4.044, z, 0.238, 0.087, 'y', 0.78);
    m.tube('#243239', 0, 4.134, z, 0.148, 0.134);
    m.tube(brass, 0, 4.236, z, 0.24, 0.09, 'y', 0.45);
    m.tube(gold, 0, 4.201, z, 0.247, 0.022);
  }
}

function windowFrame(m: Shapes, s: number, z: number) {
  // Layered walnut and brass with a fanlight over a recessed pane.
  const arch = (colour: string, depth: number, r: number, bottom: number) => {
    const x = s * depth,
      mid = 2.997;
    m.quad(colour, [x, bottom, z - r], [x, mid, z - r], [x, mid, z + r], [x, bottom, z + r]);
    for (let j = 0; j < 12; j++) {
      const a = (j * pi) / 12,
        b = ((j + 1) * pi) / 12;
      m.tri(
        colour,
        [x, mid, z],
        [x, mid + r * Math.sin(a), z + r * Math.cos(a)],
        [x, mid + r * Math.sin(b), z + r * Math.cos(b)],
      );
    }
  };
  m.box(dark, s * 1.34, 2.77, z, 0.068, 1.34, 0.975);
  arch(gold, 1.382, 0.45, 2.14);
  arch('#784131', 1.396, 0.404, 2.185);
  m.illuminate(() => arch('#739ca6', 1.408, 0.358, 2.23));
  m.illuminate(() =>
    m.patch(
      [s * 1.42, 2.23, z - 0.355],
      [s * 1.42, 2.23, z + 0.355],
      [s * 1.42, 2.96, z + 0.355],
      [s * 1.42, 2.96, z - 0.355],
      ['#d18844', '#d18844', '#ffe5a1', '#ffe5a1'],
    ),
  );
  m.box(brass, s * 1.435, 2.978, z, 0.042, 0.048, 0.746);
  m.box('#895128', s * 1.44, 2.14, z, 0.135, 0.065, 0.956);
  m.box(gold, s * 1.45, 2.19, z, 0.127, 0.033, 0.903);
  for (const a of [-1, 1]) {
    const x = s * 1.439;
    m.beam(gold, [x, 2.995, z], [x, 3.25, z + a * 0.25], 0.024);
    m.tri(cream, [x, 2.955, z + a * 0.35], [x, 2.955, z + a * 0.172], [x, 2.45, z + a * 0.35]);
    m.box(brass, s * 1.346, 1.72, z + a * 0.475, 0.029, 0.54, 0.025);
  }
  m.box(gold, s * 1.37, 1.72, z, 0.03, 0.11, 0.11, pi / 4);
}

function carriage(jade: string) {
  const m = new Shapes(coachFinish);
  chassis(m, 8);
  m.box(jade, 0, 2.38, 0, 2.67, 2.45, 7.91);
  for (const y of [1.29, 1.38, 2.05, 3.49, 3.58]) m.box(gold, 0, y, 0, 2.72, 0.037, 7.99);
  for (const s of [-1, 1]) {
    for (let i = -3; i <= 3; i++) windowFrame(m, s, i * 1.08);
    for (const x of [-1.29, -0.55, 0.55, 1.29]) m.box(brass, x, 2.37, s * 3.97, 0.048, 2.35, 0.055);
    m.box(dark, 0, 2.32, s * 3.99, 1, 2.3, 0.065);
    m.box(brass, 0, 2.77, s * 4.04, 0.83, 1.23, 0.06);
    m.illuminate(() => m.box(cream, 0, 2.77, s * 4.08, 0.72, 1.12, 0.03));
    m.illuminate(() => m.box('#e69d54', 0, 2.56, s * 4.1, 0.7, 0.65, 0.02));
    m.box(brass, 0, 2.78, s * 4.12, 0.045, 1.13, 0.035);
    m.box(brass, 0, 2.92, s * 4.12, 0.75, 0.04, 0.035);
    for (const a of [-1, 1]) {
      // Cast handrail brackets, raised corner panels and lamp bezels.
      m.box(dark, a * 0.94, 2.668, s * 3.966, 0.586, 1.388, 0.042);
      for (const y of [2.14, 3.21]) {
        m.tube(brass, a * 0.76, y, s * 4.058, 0.057, 0.184, 'z', 1, 10);
        m.tube(gold, a * 0.76, y, s * 4.155, 0.048, 0.042, 'z', 1, 10);
      }
      m.tube(gold, a * 0.76, 2.675, s * 4.139, 0.031, 1.07, 'y', 1, 10);
      m.box(iron, a * 0.94, 1.453, s * 4.07, 0.46, 0.082, 0.31);
      for (let i = 0; i < 6; i++)
        m.tube(gold, a * 1.286, 1.46 + i * 0.38, s * 4.008, 0.034, 0.044, 'z', 1, 8);
      m.tube(iron, a * 0.94, 1.64, s * 4.04, 0.206, 0.22, 'z');
      m.tube(gold, a * 0.94, 1.64, s * 4.16, 0.173, 0.05, 'z');
      m.ball('#ff3821', a * 0.94, 1.64, s * 4.2, 0.15, 0.15, 0.09);
      m.illuminate(() => m.ball('#fff6b2', a * 0.94, 1.675, s * 4.28, 0.064, 0.064, 0.02));
      m.beam(gold, [a * 0.63, 3.31, s * 4.02], [a * 1.22, 2.78, s * 4.02], 0.036);
      for (let i = 0; i < 3; i++)
        m.box(
          gold,
          a * (0.29 - i * 0.038),
          1.79 - 0.086 * i,
          s * 4.07,
          0.35 - 0.075 * i,
          0.045,
          0.05,
          0,
          0,
          a * 0.22,
        );
      for (let i = 0; i < 3; i++) m.box(iron, a * 1.32, 0.46 + 0.23 * i, s * 3.52, 0.37, 0.08, 0.72);
    }
    m.box(brass, 0.392, 2.052, s * 4.073, 0.068, 0.206, 0.085);
    m.tube(gold, 0.318, 2.067, s * 4.13, 0.031, 0.204, 'x');
    m.box(brass, 0, 1.218, s * 4.097, 1.035, 0.064, 0.28);
    m.box(gold, 0, 1.72, s * 4.09, 0.235, 0.235, 0.065, 0, 0, pi / 4);
    m.box(jade, 0, 1.72, s * 4.13, 0.145, 0.145, 0.035, 0, 0, pi / 4);
  }
  coachRoof(m);
  return m.mesh();
}
function engine(jade: string) {
  const m = new Shapes(rollingStock);
  chassis(m, 8);
  m.tube(dark, 0, 2.12, -0.95, 1.03, 5.56, 'z', 1, 32);
  for (let i = -3; i <= 1; i++) m.tube(gold, 0, 2.12, i, 1.065, 0.083, 'z', 1, 32);
  m.tube(iron, 0, 2.12, -3.71, 1.055, 0.36, 'z');
  m.tube(brass, 0, 2.12, -3.92, 0.87, 0.09, 'z');
  m.tube(black, 0, 2.12, -4, 0.79, 0.12, 'z');
  m.tube(gold, 0, 2.12, -4.09, 0.28, 0.09, 'z');
  // Smokebox fasteners, headlamp, front steps and pipe collars.
  for (let i = 0; i < 16; i++) {
    const a = (2 * pi * i) / 16;
    m.tube(brass, Math.cos(a) * 0.703, 2.12 + 0.703 * Math.sin(a), -4.076, 0.042, 0.066, 'z', 1, 8);
  }
  m.tube(iron, 0, 3.207, -3.854, 0.248, 0.416, 'z', 1, 24);
  m.tube(gold, 0, 3.207, -4.08, 0.218, 0.072, 'z', 1, 24);
  m.illuminate(() => m.ball('#fff7ce', 0, 3.207, -4.12, 0.179, 0.179, 0.058));
  m.tube(iron, 0, 3.58, -2.83, 0.31, 1.55, 'y', 1.38);
  for (const y of [3.27, 4.06, 4.29]) m.tube(brass, 0, y, -2.83, 0.49, 0.13);
  m.tube(black, 0, 4.42, -2.83, 0.53, 0.15);
  m.box(jade, 0, 2.35, 2.73, 2.68, 2.49, 2.49);
  m.box(iron, 0, 3.73, 2.73, 3, 0.26, 2.95);
  m.box(gold, 0, 3.59, 2.73, 2.92, 0.055, 2.94);
  for (const s of [-1, 1]) {
    m.box(brass, s * 1.35, 2.82, 2.75, 0.06, 1.25, 1.83);
    m.box('#487380', s * 1.39, 2.82, 2.75, 0.045, 1.09, 1.68);
    m.box(gold, s * 1.43, 2.82, 2.75, 0.035, 1.09, 0.065);
    for (const y of [1.83, 2.62]) m.tube(brass, s * 1.03, y, -1, 0.065, 5.28, 'z');
    m.box(iron, s * 1.377, 1.296, -1.2, 0.294, 0.132, 5.17);
    for (const z of [-3, -2, -1, 0, 1]) {
      m.tube(gold, s * 1.03, 2.62, z, 0.096, 0.091, 'z');
      m.tube(brass, s * 1.03, 1.83, z, 0.102, 0.11, 'z');
    }
    m.tube(gold, s * 1.354, 1.978, 1.659, 0.037, 1.562);
    for (const y of [0.502, 0.774, 1.046]) m.box(iron, s * 1.334, y, 3.52, 0.372, 0.073, 0.8);
    m.tube(gold, 0, 3.16, s * 0.86, 0.37, 0.59);
    m.ball(brass, 0, 3.45, s * 0.86, 0.37, 0.27, 0.37);
    m.tube(iron, s * 1.12, 0.87, -3.18, 0.29, 1.3, 'z');
  }
  return m.mesh();
}

export const paints = { jade: '#11524b', wine: '#8b3044', blue: '#214a80' };
export type Paint = keyof typeof paints;

export function train(livery: string = paints.jade) {
  const coach = carriage(livery);
  const small = wheels(0.47),
    large = wheels(0.79);
  return [coach, coach.clone(), engine(livery)].map((body, i) => {
    const group = new T.Group();
    group.add(body);
    const axles = (i === 2 ? [-2.95, -1.43, 0.28, 2.02] : [-3.08, -1.99, 1.99, 3.08]).map((z) => {
      const big = i === 2 && z > -2;
      const axle = (big ? large : small).clone();
      axle.position.set(0, big ? 0.82 : 0.5, z);
      group.add(axle);
      return axle;
    });
    const rods = new Shapes(rollingStock);
    if (i === 2) for (const s of [-1, 1]) rods.box('#ecce96', s * 1.25, 0.82, 0.3, 0.09, 0.13, 3.76);
    if (i === 2)
      for (const s of [-1, 1])
        for (const z of [-1.43, 0.28, 2.02]) {
          rods.tube(iron, s * 1.282, 0.82, z, 0.134, 0.136, 'x');
          rods.tube(gold, s * 1.356, 0.82, z, 0.079, 0.061, 'x', 1, 8);
        }
    const rod = rods.mesh();
    if (i === 2) group.add(rod);
    return {
      group,
      body,
      roll(distance: number) {
        for (const axle of axles) axle.rotation.x = -distance / (axle.position.y - 0.03);
        rod.position.set(0, 0.41 * Math.cos(-distance / 0.79), 0.41 * Math.sin(-distance / 0.79));
      },
    };
  });
}

// Only swap the stationary body meshes. Wheels, animation and shadow layers stay intact.
export function repaint(cars: ReturnType<typeof train>, paint: Paint) {
  const colour = paints[paint];
  const coach = carriage(colour).geometry;
  const cab = engine(colour).geometry;
  cars[0].body.geometry.dispose();
  cars[2].body.geometry.dispose();
  cars[0].body.geometry = cars[1].body.geometry = coach;
  cars[2].body.geometry = cab;
}
