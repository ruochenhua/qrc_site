import * as T from 'three';
import { circuit, fields, lake, origin } from './geography';
import { Shapes, pi } from './shapes';

// Two articulated wings, dark wingtips and a forked tail. Keep one shared
// copy of each rigid shape; only the joints and flight paths change.
export function flock(material: T.Material) {
  const body = new Shapes(),
    wing = new Shapes();
  body.ball('#fff9e6', 0, 0, 0, 0.14, 0.14, 0.48, true);
  body.ball('#fffdf2', 0, 0.086, -0.38, 0.139, 0.129, 0.175, true);
  body.tri('#f1ad43', [-0.062, 0.083, -0.49], [0, 0.045, -0.69], [0.062, 0.083, -0.49]);
  for (const side of [-1, 1]) {
    body.tri('#dde0dd', [0, 0, 0.19], [side * 0.26, 0.064, 0.79], [0, 0.04, 0.59]);
  }
  wing.quad('#fbf8ef', [0, 0, -0.18], [0.68, 0.19, -0.24], [0.69, 0.19, 0.14], [0, 0, 0.21]);
  wing.quad('#ccd6df', [0.68, 0.19, -0.24], [1.17, 0.04, 0.028], [1.16, 0.03, 0.23], [0.69, 0.19, 0.14]);
  wing.tri('#384759', [1.17, 0.04, 0.028], [1.62, -0.12, 0.45], [1.16, 0.03, 0.23]);
  const trunk: T.Mesh = body.mesh(),
    feather: T.Mesh = wing.mesh();
  trunk.material = feather.material = material;
  const group = new T.Group();
  const birds = Array.from({ length: 9 }, (_, i) => {
    const bird = trunk.clone(),
      left = feather.clone(),
      right = feather.clone();
    left.scale.x = -1;
    bird.add(left, right);
    bird.scale.setScalar(0.64 + 0.12 * (i % 4));
    group.add(bird);
    return { bird, left, right };
  });
  function update(s: number, seconds: number, trackX: (s: number) => number) {
    const lap = Math.floor((s + origin) / circuit);
    // A flock over the cliffs and another crossing low over the lake.
    const coast = s - lap * circuit < fields;
    const centre = lap * circuit + (coast ? 132 : lake + 332);
    group.visible = Math.abs(centre - s) < 277;
    if (!group.visible) return;
    const phase = seconds * 0.139 + lap * 3.7;
    const x = trackX(centre) + (coast ? -42 : 0) + 31 * Math.sin(phase);
    const z = s - centre + 40 * Math.cos(phase);
    const turn = Math.atan2(-31 * Math.cos(phase), 40 * Math.sin(phase));
    for (const [i, { bird, left, right }] of birds.entries()) {
      const t = seconds + i * 1.85;
      const along = Math.floor((i + 1) / 2) * 4.4;
      const side = (i % 2 ? 1 : -1) * along;
      bird.position.set(
        x + side * Math.cos(turn) + along * Math.sin(turn),
        (coast ? 11.7 : 7.1) + Math.sin(t * 0.8) * 1.7 + 0.37 * i,
        z + along * Math.cos(turn) - side * Math.sin(turn) + 1.2 * Math.cos(t * 0.52),
      );
      bird.rotation.set(
        0.08 * Math.sin(t),
        turn + 0.091 * Math.sin(t * 0.56),
        -0.17 + 0.14 * Math.cos(t * 0.85),
        'YXZ',
      );
      const glide = T.MathUtils.smoothstep(Math.sin(t * 1.12), -0.25, 0.64);
      left.rotation.z = -(right.rotation.z = 0.1 + glide * 0.55 * Math.sin(4 * pi * t));
    }
  }
  return { group, update };
}
