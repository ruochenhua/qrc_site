import * as T from 'three';
import { fittings } from './cabinFittings';
import type { finishes } from './cabinLight';
import { pi } from './shapes';

export type Decor = {
  lamp: 'green' | 'amber';
  trim: 'lacquer' | 'walnut';
  clock: 'round' | 'square';
};
export const original: Decor = { lamp: 'green', trim: 'lacquer', clock: 'round' };
type Materials = ReturnType<typeof finishes>;
const gold = '#ffcf77',
  brass = '#ce853e',
  dark = '#60351f';

export function lampShades(lamp: T.Group, { metal, enamel, luminous }: Materials) {
  const green = new T.Group(),
    amber = new T.Group();
  lamp.add(green, amber);
  const x = -0.177;
  for (const mount of [green, amber]) {
    mount.position.set(x, 0.254, 0);
    const f = fittings(mount);
    if (mount === green) {
      f.add(
        enamel,
        '#185b42',
        new T.SphereGeometry(0.107, 48, 18, 0, 2 * pi, 0, pi / 2).scale(1, 0.83, 1),
        [0, 0, 0],
      );
      f.cylinder(metal, gold, [0, 0, 0], 0.11, 0.007);
      f.cylinder(metal, brass, [0, 0.014, 0], 0.1065, 0.003);
      f.cylinder(metal, gold, [0, 0.079, 0], 0.055, 0.007, 'y', 0.043);
    } else {
      // Twelve leaded panes with two coloured bands and a flared brass rim.
      const profile = [
        [0.122, 0],
        [0.119, 0.014],
        [0.111, 0.024],
        [0.057, 0.074],
        [0.037, 0.086],
      ];
      for (let i = 0; i < 12; i++) {
        const a = (i * pi) / 6;
        for (let k = 1; k < profile.length; k++) {
          const [r, h] = profile[k - 1],
            [r2, h2] = profile[k];
          const glass = new T.CylinderGeometry(r2, r, h2 - h, 1, 1, true, a, pi / 6);
          const colour =
            k === 1
              ? '#be5622'
              : k === 2
                ? '#ffae42'
                : k === 3
                  ? i % 2
                    ? '#ffe497'
                    : '#ffcf71'
                  : '#df8025';
          f.add(luminous, colour, glass, [0, (h + h2) / 2, 0]);
          f.rod(
            metal,
            dark,
            [r * Math.sin(a), h, r * Math.cos(a)],
            [r2 * Math.sin(a), h2, r2 * Math.cos(a)],
            0.0024,
          );
        }
        f.add(enamel, '#086164', new T.OctahedronGeometry(0.011).scale(1, 1.3, 0.6).rotateY(a), [
          0.116 * Math.sin(a),
          0.021,
          0.116 * Math.cos(a),
        ]);
      }
      for (const [r, h] of profile)
        f.add(
          metal,
          h === 0 ? gold : dark,
          new T.TorusGeometry(r, h === 0 ? 0.004 : 0.0016, 6, 12).rotateX(pi / 2),
          [0, h, 0],
        );
      f.cylinder(metal, brass, [0, 0.085, 0], 0.041, 0.012, 'y', 0.031);
    }
    f.finish();
  }
  return { green, amber };
}

export function clockCases(panel: T.Group, { metal, wood, enamel }: Materials) {
  const round = new T.Group(),
    square = new T.Group();
  panel.add(round, square);
  for (const mount of [round, square]) {
    mount.position.y = 0.397;
    const f = fittings(mount);
    if (mount === round) {
      f.cylinder(wood, '#913f20', [0, 0, 0.043], 0.162, 0.045, 'z');
      f.cylinder(metal, brass, [0, 0, 0.066], 0.153, 0.024, 'z');
      f.add(metal, gold, new T.TorusGeometry(0.143, 0.007, 10, 64), [0, 0, 0.078]);
      for (let i = 0; i < 12; i++) {
        const a = (i * pi) / 6;
        f.cylinder(metal, dark, [0.155 * Math.sin(a), 0.155 * Math.cos(a), 0.068], 0.003, 0.006, 'z');
      }
    } else {
      f.box(wood, '#763921', [0, 0, 0.046], [0.35, 0.315, 0.044], 0.015);
      f.box(metal, brass, [0, 0, 0.067], [0.335, 0.303, 0.016], 0.009);
      f.box(enamel, '#163848', [0, 0, 0.077], [0.32, 0.289, 0.009], 0.006);
      for (const sign of [-1, 1]) {
        f.box(metal, gold, [0, 0.15 * sign, 0.08], [0.361, 0.009, 0.016], 0.003);
        for (const side of [-1, 1]) {
          const x = 0.132 * side,
            y = 0.116 * sign;
          f.add(metal, gold, new T.BoxGeometry(0.021, 0.021, 0.005).rotateZ(pi / 4), [x, y, 0.084]);
          f.cylinder(enamel, '#89412c', [x, y, 0.089], 0.006, 0.006, 'z');
        }
      }
    }
    f.finish();
  }
  return { round, square };
}
