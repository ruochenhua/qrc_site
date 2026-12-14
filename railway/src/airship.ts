import * as T from 'three';
import { fields } from './geography';
import { Shapes, pi, type Point } from './shapes';

const teal = '#125052',
  brass = '#c58a40',
  gold = '#f5c766',
  red = '#ac4830',
  dark = '#382d32';

// Longitude seams and contrasting panels share the same ellipsoidal profile.
function envelope(m: Shapes) {
  function skin(u: number, v: number, offset = 0): Point {
    const r = 3.38 * Math.cos(u) * (1 + 0.08 * Math.sin(u)) + offset;
    return [9.6 * Math.sin(u), r * Math.cos(v), r * Math.sin(v)];
  }
  const panels = 24,
    sections = 36;
  for (let i = 0; i < sections; i++) {
    const u = pi * (i / sections - 0.5),
      next = u + pi / sections;
    for (let j = 0; j < panels; j++) {
      const v = (2 * pi * j) / panels,
        end = v + (2 * pi) / panels;
      const light = Math.cos(v + pi / panels);
      let paint = light > 0.28 ? '#ffeabe' : light > -0.22 ? '#eed3a1' : '#c69a69';
      if (Math.abs(light) < 0.2) paint = teal;
      if (i < 6 || i >= 30) paint = red;
      if (i === 6 || i === 29) paint = gold;
      m.quad(paint, skin(u, v), skin(next, v), skin(next, end), skin(u, end));
      if (j % 2 === 0)
        m.quad(
          brass,
          skin(u, v, 0.015),
          skin(next, v, 0.015),
          skin(next, v + 0.017, 0.015),
          skin(u, v + 0.017, 0.015),
        );
      if ([8, 13, 18, 23, 28].includes(i)) {
        m.quad(
          brass,
          skin(u, v, 0.035),
          skin(u + 0.018, v, 0.035),
          skin(u + 0.018, end, 0.035),
          skin(u, end, 0.035),
        );
      }
    }
  }
}

export function airship(material: T.Material) {
  const hull = new Shapes();
  envelope(hull);
  hull.tube(brass, 9.52, 0, 0, 0.52, 0.7, 'x', 1, 24);
  hull.ball(gold, 9.91, 0, 0, 0.24);
  for (const side of [-1, 1]) {
    const z = side * 3.46;
    hull.tube(brass, 0, 0, z, 0.84, 0.09, 'z', 1, 32);
    hull.tube(teal, 0, 0, z + side * 0.068, 0.695, 0.07, 'z', 1, 32);
    for (const a of [0, pi / 2])
      hull.box(gold, 0, 0, z + side * 0.13, 0.24, 1.25, 0.06, 0, 0, a + pi / 4);
    for (const x of [-5.8, -2, 2, 5.8]) {
      hull.beam(dark, [x, -1.8, side * 1.97], [x * 0.57, -4.13, side * 0.82], 0.071);
    }
    for (let i = -3; i <= 3; i++) {
      hull.box(brass, i * 0.87, -4.51, side * 0.933, 0.69, 0.54, 0.075);
      hull.box('#ffefaf', i * 0.87, -4.5, side * 0.985, 0.56, 0.38, 0.05);
    }
    hull.tube(teal, -2.63, -4.805, side * 1.28, 0.43, 2.1, 'x', 0.88);
    for (const x of [-3.51, -1.93]) hull.tube(gold, x, -4.805, side * 1.28, 0.45, 0.1, 'x');
    for (const vertical of [true, false]) {
      const fin = (x: number, r: number): Point => (vertical ? [x, side * r, 0] : [x, 0, side * r]);
      hull.quad(red, fin(-5.8, 1.28), fin(-8.88, 4.26), fin(-10.38, 4.26), fin(-9.08, 0.21));
      hull.beam(gold, fin(-5.8, 1.28), fin(-8.88, 4.26), 0.12);
      hull.beam(brass, fin(-9.08, 0.21), fin(-10.38, 4.26), 0.13);
      hull.beam(gold, fin(-7.34, 2.77), fin(-9.9, 2.77), 0.14);
    }
  }
  hull.box(dark, 0, -4.58, 0, 6.52, 1.06, 1.82);
  hull.box(brass, 0, -4, 0, 7, 0.17, 2.04);
  hull.ball(teal, 0, -4.98, 0, 3.46, 0.73, 1.04);
  hull.tube(brass, -9.63, 0, 0, 0.31, 1.41, 'x');
  const blades = new Shapes();
  for (let i = 0; i < 3; i++) {
    const a = (2 * pi * i) / 3;
    blades.box('#925238', 0, Math.cos(a) * 0.98, Math.sin(a) * 0.98, 0.12, 1.96, 0.29, a);
    blades.box(gold, 0, Math.cos(a) * 1.81, Math.sin(a) * 1.81, 0.14, 0.28, 0.3, a);
  }
  blades.tube(gold, 0, 0, 0, 0.35, 0.62, 'x');
  const body = hull.mesh(),
    prop = blades.mesh();
  prop.position.x = -10.17;
  const group = new T.Group();
  group.add(body, prop);
  for (const part of group.children) if (part instanceof T.Mesh) part.material = material;
  // Two flights per circuit. Each has a fixed world-space crossing point.
  // The reset is beyond the distance at which the horizon shader fades out.
  function update(s: number, trackX: (d: number) => number, seconds: number) {
    const flight = Math.round((s - 120) / fields);
    const crossing = flight * fields + (flight % 2 === 0 ? 132 : 232);
    const elapsed = s - crossing;
    group.visible = Math.abs(elapsed) < 270;
    if (!group.visible) return;
    // Fly a shallow independent orbit around the waypoint. Changing playback
    // speed changes our encounter time, never the propeller or airship speed.
    const phase = seconds * 0.08 + flight * 1.37 - 0.64;
    const side = flight % 2 === 0 ? -1 : 1;
    group.position.set(
      trackX(crossing) + side * (14 + 51 * Math.sin(phase)),
      21 + 1.4 * Math.sin(seconds * 0.38),
      elapsed + 19 * Math.cos(phase),
    );
    group.rotation.y = Math.atan2(19 * Math.sin(phase), side * 51 * Math.cos(phase));
    group.rotation.z = 0.038 * Math.sin(seconds * 0.3);
    prop.rotation.x = seconds * 12.3;
  }
  return { group, update };
}
