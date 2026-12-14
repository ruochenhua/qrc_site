import * as T from 'three';
import { fittings } from './cabinFittings';
import type { finishes } from './cabinLight';
import type { Charm } from './souvenirs';
import { pi } from './shapes';

type Finishes = ReturnType<typeof finishes>;
const brass = '#d48c35',
  gold = '#ffdc83',
  teal = '#117371',
  ruby = '#bb3827',
  ivory = '#fff4d4';

// The shelf provides a fixed pivot. Each miniature is a rigid pendulum with
// its own cord length, so none of the enamel parts stretch as it swings.
function pendant({ metal, enamel, matte }: Finishes, drop: number, id: Charm | 'compass') {
  const model = new T.Group();
  const { add, rod, cylinder, finish } = fittings(model);
  const y = -drop;
  const loop = (h: number, radius: number) =>
    add(metal, gold, new T.TorusGeometry(radius, 0.0028, 6, 20), [0, h, 0]);
  loop(0, 0.014);
  const cap = id === 'compass' ? 0.069 : 0.058;
  const cord = drop - cap;
  cylinder(matte, '#683324', [0, -cord / 2, 0], 0.003, cord);
  for (const h of [-0.024, y + cap + 0.012]) cylinder(metal, gold, [0, h, 0], 0.0052, 0.012);
  loop(y + cap, 0.009);
  if (id === 'compass') {
    cylinder(metal, brass, [0, y, 0], 0.058, 0.015, 'z');
    cylinder(enamel, '#10444b', [0, y, 0.009], 0.051, 0.005, 'z');
    add(metal, gold, new T.TorusGeometry(0.053, 0.004, 8, 40), [0, y, 0.012]);
    for (let i = 0; i < 16; i++) {
      const angle = (i * pi) / 8;
      if (i % 2) {
        cylinder(
          metal,
          gold,
          [0.043 * Math.sin(angle), y + 0.043 * Math.cos(angle), 0.013],
          0.0024,
          0.003,
          'z',
        );
      } else {
        const h = i % 4 ? 0.029 : 0.047;
        const point = new T.ConeGeometry(0.01, h, 4).translate(0, h / 2, 0).rotateZ(angle);
        add(i === 0 ? enamel : metal, i === 0 ? ruby : i % 4 ? brass : ivory, point, [0, y, 0.015]);
      }
    }
    cylinder(metal, brass, [0, y, 0.025], 0.008, 0.007, 'z');
    loop(y - 0.064, 0.007);
    add(enamel, teal, new T.OctahedronGeometry(0.012).scale(1, 1.6, 1), [0, y - 0.086, 0]);
    cylinder(metal, gold, [0, y - 0.105, 0], 0.004, 0.008);
  } else if (id === 'lighthouse') {
    cylinder(enamel, teal, [0, y - 0.039, 0], 0.036, 0.013, 'y', 0.031);
    cylinder(metal, gold, [0, y - 0.046, 0], 0.036, 0.004);
    for (let i = 0; i < 3; i++) {
      const radius = 0.024 - i * 0.003;
      cylinder(
        matte,
        i === 1 ? ruby : ivory,
        [0, y - 0.024 + i * 0.018, 0],
        radius,
        0.018,
        'y',
        radius - 0.003,
      );
    }
    cylinder(metal, brass, [0, y + 0.022, 0], 0.026, 0.005);
    cylinder(enamel, gold, [0, y + 0.033, 0], 0.014, 0.017);
    cylinder(enamel, ruby, [0, y + 0.048, 0], 0.024, 0.015, 'y', 0.004);
    cylinder(matte, '#31292d', [0, y + 0.012, 0.016], 0.005, 0.004, 'z');
  } else {
    cylinder(enamel, '#edc681', [0, y - 0.014, 0], 0.027, 0.065, 'y', 0.017);
    cylinder(metal, brass, [0, y - 0.047, 0], 0.03, 0.006);
    cylinder(enamel, teal, [0, y + 0.034, 0], 0.029, 0.034, 'y', 0.003);
    for (let i = 0; i < 4; i++) {
      const angle = 0.55 + (i * pi) / 2;
      rod(
        metal,
        brass,
        [0, y + 0.01, 0.03],
        [-0.053 * Math.sin(angle), y + 0.01 + 0.053 * Math.cos(angle), 0.03],
        0.003,
      );
      const sail = new T.BoxGeometry(0.013, 0.036, 0.004).translate(0.007, 0.034, 0).rotateZ(angle);
      add(matte, ivory, sail, [0, y + 0.01, 0.032]);
    }
    cylinder(enamel, ruby, [0, y + 0.01, 0.037], 0.009, 0.008, 'z');
  }
  finish();
  return { model, id, drop };
}

// Precompute two smooth fabric displacements. The rod and tie stay put
// while the pleats above the tie and the free hem move out of phase.
function drape(material: T.Material) {
  const cloth = new T.PlaneGeometry(0.18, 0.945, 56, 32);
  const pos = cloth.attributes.position;
  const upper = pos.clone(),
    hem = pos.clone();
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) / 0.18,
      y = pos.getY(i);
    const gather = Math.exp(-Math.pow((y + 0.166) * 5.2, 2));
    const fold = Math.cos(28 * u);
    pos.setXYZ(
      i,
      u * 0.18 * (1 - 0.58 * gather) + 0.034 * gather,
      y + 0.006 * fold,
      0.015 * fold * (1 - 0.5 * gather),
    );
    const a = Math.sin(pi * T.MathUtils.clamp((y + 0.166) / 0.6385, 0, 1)) ** 2;
    const b = Math.max(0, (-y - 0.166) / 0.3065) ** 2;
    upper.setXYZ(i, 0.009 * a, 0, a * (0.012 + 0.005 * fold));
    hem.setXYZ(i, 0.024 * b, u * 0.008 * b, b * (0.012 - 0.005 * fold));
  }
  cloth.computeVertexNormals();
  cloth.morphTargetsRelative = true;
  cloth.morphAttributes.position = [upper, hem];
  const curtain = new T.Mesh(cloth, material);
  curtain.position.set(0.736, 0.153, 0.09);
  return curtain;
}

function coffee() {
  const clock = { value: 0 };
  const mist = new T.Mesh(
    new T.PlaneGeometry(0.149, 0.203),
    new T.ShaderMaterial({
      uniforms: { clock },
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 p;
    void main(){p=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 p; uniform float clock;
    void main(){
      float h=p.y, t=clock-1.52*h;
      float drift=.135*h*sin(1.7*t)+.055*sin(3.8*t+3.*h);
      float x=p.x-.5-drift;
      float w=.039+.086*h;
      float a=(x+.094-.052*sin(3.1*t))/w;
      float b=(x-.094-.057*cos(3.7*t))/(.82*w);
      float wisps=exp(-a*a)*(.69+.31*sin(3.4*t))+.8*exp(-b*b)*(.71+.29*cos(2.8*t));
      float opacity=.68*wisps*smoothstep(.0,.085,h)*(1.-smoothstep(.18,1.,h));
      gl_FragColor=vec4(1.,.95,.85,opacity);
    }`,
    }),
  );
  mist.position.y = 0.227;
  mist.renderOrder = 14;
  return { mist, clock };
}

export function cabinMotion(room: T.Scene, frame: T.Group, cup: T.Group, materials: Finishes) {
  const cloth = drape(new T.MeshPhongMaterial({ color: '#d99235', specular: 0x151013 }));
  frame.add(cloth);
  const { mist, clock } = coffee();
  cup.add(mist);
  const charms = [
    pendant(materials, 0.254, 'compass'),
    pendant(materials, 0.223, 'lighthouse'),
    pendant(materials, 0.255, 'mill'),
  ];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  for (const { model } of charms) room.add(model);

  function update(
    aspect: number,
    metres: number,
    time: number,
    curve: number,
    collected?: ReadonlySet<Charm>,
  ) {
    const moving = !reduced.matches;
    const scale = T.MathUtils.lerp(0.8, 1, T.MathUtils.smoothstep(aspect, 0.5, 1.55));
    const anchor = -Math.min(1.09, aspect * 0.558 - 0.038 * (1 - T.MathUtils.smoothstep(aspect, 0.5, 1.1)));
    const sway = moving ? 0.62 * Math.sin(metres * 0.34) + 0.38 * Math.sin(time * 2.6) : 0;
    const weights = cloth.morphTargetInfluences!;
    weights[0] = sway;
    weights[1] = moving ? 0.6 * Math.sin(metres * 0.34 - 0.9) + 0.4 * Math.sin(time * 3.6) : 0;
    clock.value = moving ? time : 0;
    mist.rotation.z = -0.1 * sway;
    for (const [i, { model, id, drop }] of charms.entries()) {
      model.visible = id === 'compass' || !!collected?.has(id);
      if (!model.visible) continue;
      model.position.set(anchor + i * 0.145 * scale, 0.562, 0.249);
      model.scale.setScalar(scale);
      const oscillation = Math.sin(time * Math.sqrt(9.81 / drop) + i * 1.37);
      const swing = moving ? 0.043 * sway + 0.026 * oscillation : 0;
      model.rotation.set(moving ? curve * 0.13 + 0.018 * oscillation : 0, 1.7 * swing, swing);
    }
  }
  // Include the gaps between the sails and a small fingertip margin.
  const target = new T.Sphere();
  function hit(ray: T.Raycaster) {
    for (const { model, drop } of charms) {
      if (!model.visible) continue;
      target.center.set(0, -drop, 0).applyMatrix4(model.matrixWorld);
      target.radius = 0.072 * model.scale.x;
      if (ray.ray.intersectsSphere(target) || ray.intersectObject(model, true).length) return true;
    }
    return false;
  }
  return { update, hit };
}
