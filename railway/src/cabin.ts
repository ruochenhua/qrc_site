import * as T from 'three';
import { lampShades, clockCases, original, type Decor } from './cabinDecor';
import { fittings } from './cabinFittings';
import { cabinMotion } from './cabinMotion';
import type { Charm } from './souvenirs';
import { chartTexture, contactShade, dial } from './cabinArt';
import { cabinLights, finishes } from './cabinLight';
import { cabinGlass } from './cabinGlass';
import { paints, type Paint } from './train';
import { pi, type Point } from './shapes';

const brass = '#cf8034',
  gold = '#ffcb70',
  bronze = '#844421',
  ink = '#301b17';
const deskY = -0.355;

// The wall and its mouldings have one continuous, rounded cut-out. The exterior
// pass and its raindrops can only show through the actual hole in the geometry.
function opening(inset: number) {
  const path = new T.Path();
  const left = -1.285 - inset,
    right = 0.71 + inset,
    bottom = -0.26 - inset,
    top = 0.553 + inset,
    r = 0.079 + inset;
  path.moveTo(left + r, bottom);
  path.lineTo(right - r, bottom);
  path.quadraticCurveTo(right, bottom, right, bottom + r);
  path.lineTo(right, top - r);
  path.quadraticCurveTo(right, top, right - r, top);
  path.lineTo(left + r, top);
  path.quadraticCurveTo(left, top, left, top - r);
  path.lineTo(left, bottom + r);
  path.quadraticCurveTo(left, bottom, left + r, bottom);
  return path;
}

export function createCabin(invalidate: () => void) {
  const room = new T.Scene();
  const camera = new T.PerspectiveCamera(55, 1, 0.025, 12);
  const group = (parent: T.Object3D = room) => {
    const g = new T.Group();
    parent.add(g);
    return g;
  };
  const materials = finishes();
  const { wood, metal, enamel, matte, livery, luminous } = materials;
  const frame = group(),
    panel = group(),
    desk = group(),
    cup = group(desk),
    book = group(desk),
    chart = group(desk),
    lamp = group(desk);
  desk.position.y = deskY;
  const bench = group();
  const seat = fittings(bench);
  seat.box(wood, '#7e4129', [0, -0.22, 0.034], [0.76, 0.92, 0.064], 0.028);
  seat.box(matte, '#6e1922', [0, -0.21, 0.103], [0.715, 0.84, 0.11], 0.047);
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.136;
    seat.box(matte, '#9d3831', [x, -0.12, 0.148], [0.134, 0.59, 0.071], 0.034);
    for (const y of [0, -0.19]) seat.cylinder(metal, bronze, [x, y, 0.184], 0.011, 0.007, 'z');
  }
  seat.box(matte, '#94352e', [0, -0.52, 0.369], [0.74, 0.155, 0.693], 0.062);
  seat.cylinder(metal, brass, [0, 0.19, 0.122], 0.008, 0.677, 'x');
  seat.finish();
  const wall = fittings(frame);
  const backing = new T.Shape();
  backing.moveTo(-6, -4);
  backing.lineTo(6, -4);
  backing.lineTo(6, 4);
  backing.lineTo(-6, 4);
  backing.closePath();
  backing.holes.push(opening(0));
  wall.add(wood, '#994d30', new T.ShapeGeometry(backing), [0, 0, 0]);
  const lacquer = group(frame),
    walnut = group(frame);
  const borders = { lacquer: fittings(lacquer), walnut: fittings(walnut) };
  function trim(offset: number, width: number, z: number, finish: T.Material, c: string, batch = wall) {
    const border = new T.Shape(opening(offset + width).getPoints());
    border.holes.push(opening(offset));
    batch.add(
      finish,
      c,
      new T.ExtrudeGeometry(border, {
        depth: z,
        bevelSize: 0.002,
        bevelThickness: 0.002,
        bevelSegments: 1,
      }),
      [0, 0, 0],
    );
  }
  trim(0, 0.012, 0.022, metal, ink);
  trim(0.012, 0.01, 0.026, metal, gold);
  trim(0.022, 0.038, 0.031, livery, '#ffffff', borders.lacquer);
  trim(0.06, 0.008, 0.034, metal, brass, borders.lacquer);
  trim(0.022, 0.047, 0.035, wood, '#b96637', borders.walnut);
  trim(0.034, 0.004, 0.038, metal, gold, borders.walnut);
  trim(0.054, 0.006, 0.038, wood, '#54241c', borders.walnut);
  trim(0.069, 0.008, 0.024, wood, '#60311f');
  for (const batch of Object.values(borders)) batch.finish();
  for (const y of [-0.31, 0.603]) {
    for (let i = 0; i < 14; i++)
      wall.cylinder(metal, gold, [-1.23 + i * 0.145, y, 0.039], 0.005, 0.007, 'z');
    for (const x of [-0.91, 0.386]) {
      wall.box(metal, brass, [x, y, 0.047], [0.05, 0.069, 0.021], 0.005);
      wall.cylinder(metal, gold, [x, y, 0.066], 0.014, 0.062, 'x');
      wall.cylinder(metal, ink, [x, y + 0.022, 0.06], 0.004, 0.004, 'z');
    }
  }
  // Panelled joinery continues past the window when the viewer turns.
  for (const x of [-1.772, 1.77]) {
    wall.box(wood, '#70361e', [x, 0.12, 0.01], [0.69, 1.04, 0.02], 0.008);
    for (const sign of [-1, 1]) {
      wall.box(metal, bronze, [x + sign * 0.31, 0.12, 0.023], [0.007, 0.907, 0.008]);
      wall.box(metal, bronze, [x, 0.12 + sign * 0.45, 0.023], [0.62, 0.006, 0.008]);
    }
  }
  // Luggage shelf, wicker net and leather cases.
  wall.box(wood, '#98442a', [0, 0.656, 0.105], [8, 0.05, 0.25], 0.009);
  for (const h of [0.645, 0.687, 0.796]) wall.cylinder(metal, brass, [0, h, 0.23], 0.011, 8, 'x');
  for (let i = -24; i <= 24; i++) {
    for (const sign of [-1, 1])
      wall.rod(
        matte,
        '#dda356',
        [i * 0.09, 0.686, 0.227],
        [i * 0.09 + sign * 0.09, 0.796, 0.227],
        0.0023,
      );
    if (i % 5 === 0) wall.cylinder(metal, gold, [i * 0.09, 0.738, 0.233], 0.009, 0.127);
  }
  for (const x of [-1.25, 0.57, 1.18]) {
    wall.box(matte, '#64302a', [x, 0.811, 0.115], [0.52, 0.25, 0.19], 0.025);
    for (const dir of [-1, 1]) {
      wall.box(matte, '#331a17', [x + dir * 0.16, 0.808, 0.215], [0.032, 0.238, 0.011], 0.004);
      wall.box(metal, brass, [x + dir * 0.16, 0.77, 0.226], [0.037, 0.037, 0.009], 0.003);
    }
  }
  wall.box(metal, brass, [0.77, -0.013, 0.093], [0.1, 0.041, 0.054], 0.01);
  wall.cylinder(metal, gold, [0.77, -0.012, 0.126], 0.011, 0.01, 'z');
  wall.finish();
  frame.scale.y = 0.91;
  frame.position.y = -0.025;

  const instruments = fittings(panel);
  instruments.box(wood, '#80432d', [0, 0.13, 0.014], [0.52, 1.02, 0.023], 0.01);
  for (const x of [-0.248, 0.248]) {
    instruments.cylinder(metal, bronze, [x, 0.14, 0.05], 0.013, 1.02);
    for (const y of [-0.26, 0.06, 0.56]) instruments.cylinder(metal, gold, [x, y, 0.05], 0.018, 0.02);
  }
  for (const y of [0.052, -0.128, 0.558])
    instruments.box(metal, bronze, [0, y, 0.038], [0.465, 0.009, 0.018]);
  const cases = clockCases(panel, materials);
  const hands: T.Mesh[] = [];
  const faces = [dial(true), dial(false)];
  function gauge(x: number, y: number, r: number, clock = false) {
    for (const [radius, z, c] of [
      [1, 0.055, bronze],
      [0.948, 0.069, gold],
      [0.878, 0.08, ink],
    ] as const)
      if (!clock || radius < 0.9) instruments.cylinder(metal, c, [x, y, z], radius * r, 0.024, 'z');
    instruments.add(metal, gold, new T.TorusGeometry(r * 0.847, 0.003, 8, 48), [x, y, 0.094]);
    const face = new T.Mesh(
      new T.CircleGeometry(0.84 * r, 48),
      new T.MeshPhongMaterial({ map: faces[clock ? 0 : 1] }),
    );
    face.position.set(x, y, 0.093);
    panel.add(face);
    for (const length of clock ? [0.42, 0.65] : [0.67]) {
      const h = length * r;
      const hand = new T.Mesh(
        new T.CylinderGeometry(0.001, clock ? 0.006 : 0.004, h + 0.014, 8).translate(
          0,
          h / 2 - 0.007,
          0,
        ),
        new T.MeshBasicMaterial({ color: clock ? '#182f37' : '#aa3824' }),
      );
      hand.position.set(x, y, 0.098 + hands.length * 0.001);
      panel.add(hand);
      hands.push(hand);
    }
    instruments.cylinder(metal, brass, [x, y, 0.11], 0.009, 0.014, 'z');
  }
  gauge(0, 0.397, 0.151, true);
  gauge(-0.109, 0.147, 0.082);
  gauge(0.109, 0.147, 0.082);
  instruments.box(wood, '#5f2d1c', [0, -0.229, 0.048], [0.44, 0.19, 0.064]);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 0.145;
    instruments.box(
      matte,
      ['#ffda89', '#ffedce', '#e99067'][i],
      [x, -0.041, 0.06],
      [0.098, 0.139, 0.007],
    );
    instruments.box(metal, brass, [x, 0.031, 0.072], [0.057, 0.023, 0.018], 0.004);
    for (let k = 0; k < 4; k++)
      instruments.box(
        matte,
        '#ab6e48',
        [x, -0.016 - k * 0.012, 0.065],
        [k === 0 ? 0.046 : 0.07, 0.003, 0.002],
      );
    instruments.cylinder(matte, '#a54530', [x + 0.014, -0.081, 0.066], 0.012, 0.002, 'z');
    for (let j = 0; j < 2; j++) {
      instruments.box(wood, '#bc6838', [x, -0.312 + j * 0.09, 0.095], [0.145, 0.015, 0.065]);
      for (let k = 0; k < 4 + i; k++)
        instruments.box(
          matte,
          k % 2 ? '#e5b785' : '#fff1ba',
          [x + Math.sin(k) * 0.008, -0.3 + j * 0.09 + k * 0.008, 0.097],
          [0.111, 0.007, 0.046],
        );
    }
  }
  for (const x of [-0.218, -0.072, 0.072, 0.218])
    instruments.box(wood, '#9e5431', [x, -0.229, 0.092], [0.013, 0.191, 0.066]);
  instruments.finish();

  // A single wall-mounted writing counter. Its back is flush with the sill.
  const counter = fittings(room);
  counter.box(wood, '#bc7445', [0, deskY - 0.033, 0.336], [8, 0.066, 0.672], 0.012);
  counter.box(wood, '#894126', [0, deskY - 0.083, 0.636], [8, 0.047, 0.048], 0.006);
  counter.box(metal, brass, [0, deskY - 0.04, 0.673], [8, 0.005, 0.003]);
  for (const x of [-1.2, -0.62, 0, 0.62, 1.2]) {
    counter.rod(metal, bronze, [x, -0.88, 0.04], [x, -0.458, 0.627], 0.026);
    counter.box(wood, '#7e3f23', [x, -0.92, 0.041], [0.044, 0.9, 0.08]);
  }
  counter.finish();
  const shadow = contactShade();
  function shade(parent: T.Object3D, x: number, z: number, w: number, d: number, y = 0.001) {
    const mesh = new T.Mesh(new T.PlaneGeometry(w, d), shadow);
    mesh.position.set(x, y, z);
    mesh.rotation.x = -pi / 2;
    parent.add(mesh);
  }
  // Low, soft contact shadows follow the props, even with real-time shadows off.
  const paper = fittings(chart);
  shade(chart, 0, 0, 1.13, 0.7);
  shade(chart, -0.396, 0, 0.17, 0.67, 0.005);
  const map = new T.Mesh(
    new T.PlaneGeometry(0.82, 0.496),
    new T.MeshPhongMaterial({ map: chartTexture(invalidate) }),
  );
  map.rotation.x = -pi / 2;
  map.position.y = 0.004;
  chart.add(map);
  for (const [size, c] of [
    [0.039, '#c38947'],
    [0.033, '#ffe3a7'],
    [0.026, '#905726'],
    [0.022, '#ffdd92'],
    [0.016, '#784524'],
  ] as const)
    paper.cylinder(matte, c, [-0.403, 0.039, 0], size, 0.51 - size * 0.14, 'z');
  for (const sign of [-1, 1]) {
    paper.rod(metal, brass, [0.18, 0.016, -0.055], [0.18 + sign * 0.075, 0.016, 0.114], 0.008);
    paper.rod(
      metal,
      ink,
      [0.18 + sign * 0.075, 0.016, 0.114],
      [0.18 + sign * 0.088, 0.01, 0.146],
      0.0035,
    );
  }
  paper.cylinder(metal, brass, [0.18, 0.019, -0.055], 0.026, 0.017);
  paper.cylinder(metal, ink, [0.18, 0.03, -0.055], 0.012, 0.007);
  paper.finish();
  // Leather journal, gilded corners, pages, clasp and fountain pen.
  const log = fittings(book);
  shade(book, 0.026, 0.012, 0.44, 0.54);
  shade(book, -0.168, 0, 0.074, 0.265);
  log.box(matte, '#ffdda2', [0, 0.029, 0], [0.207, 0.039, 0.28], 0.005);
  for (const y of [0.009, 0.055]) log.box(matte, '#682923', [0, y, 0], [0.225, 0.014, 0.297], 0.006);
  log.box(livery, '#ffffff', [-0.102, 0.032, 0], [0.037, 0.062, 0.299], 0.009);
  for (const z of [-0.135, 0.135]) {
    log.box(metal, brass, [0.007, 0.063, z], [0.18, 0.002, 0.004]);
    log.box(metal, gold, [0.097, 0.064, z], [0.022, 0.003, 0.023]);
  }
  for (const x of [-0.081, 0.096]) log.box(metal, brass, [x, 0.063, 0], [0.003, 0.002, 0.27]);
  log.box(metal, gold, [0, 0.064, 0], [0.052, 0.003, 0.052], 0, pi / 4);
  log.box(matte, ink, [0, 0.066, 0], [0.039, 0.003, 0.039], 0, pi / 4);
  log.box(metal, gold, [0, 0.068, 0], [0.015, 0.002, 0.015], 0, pi / 4);
  log.box(matte, '#4b1d16', [0.101, 0.067, 0], [0.069, 0.01, 0.041], 0.004);
  log.box(metal, brass, [0.075, 0.075, 0], [0.028, 0.009, 0.034], 0.003);
  log.rod(matte, ink, [-0.205, 0.012, -0.107], [-0.15, 0.012, 0.064], 0.01);
  log.rod(metal, gold, [-0.15, 0.012, 0.066], [-0.14, 0.012, 0.091], 0.006);
  log.finish();
  const china = fittings(cup);
  shade(cup, 0.033, 0.027, 0.346, 0.279);
  china.cylinder(matte, '#fff3d8', [0, 0.014, 0], 0.091, 0.018, 'y', 0.099);
  china.cylinder(metal, brass, [0, 0.024, 0], 0.098, 0.003);
  china.cylinder(matte, '#fffceb', [0, 0.073, 0], 0.037, 0.099, 'y', 0.065);
  china.add(matte, '#fff3df', new T.TorusGeometry(0.03, 0.007, 8, 24), [0.063, 0.082, 0]);
  china.cylinder(metal, gold, [0, 0.123, 0], 0.065, 0.004);
  china.cylinder(matte, '#662508', [0, 0.1255, 0], 0.056, 0.002);
  // Painted porcelain bands and a small gilt railway star.
  for (const y of [0.046, 0.101, 0.109]) {
    const radius = 0.0375 + (y - 0.024) * 0.283;
    china.cylinder(enamel, '#174a58', [0, y, 0], radius, 0.004, 'y', radius + 0.0012);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i * pi) / 4;
    china.add(
      metal,
      gold,
      new T.ConeGeometry(0.004, i % 2 ? 0.009 : 0.015, 4)
        .translate(0, 0.006, 0)
        .rotateZ(a)
        .rotateX(-0.27),
      [0, 0.076, 0.053],
    );
  }
  china.finish();
  const clock = { value: 0 };
  // Adjustable enamel desk lamp with a separate source under the shade.
  const task = fittings(lamp);
  shade(lamp, 0.043, 0.024, 0.405, 0.31);
  task.cylinder(metal, bronze, [0, 0.016, 0], 0.102, 0.031);
  task.cylinder(metal, gold, [0, 0.036, 0], 0.102, 0.014, 'y', 0.088);
  task.cylinder(metal, brass, [0, 0.063, 0], 0.079, 0.043, 'y', 0.035);
  const links: Point[] = [
    [0, 0.08, 0],
    [0.048, 0.286, 0],
    [-0.177, 0.38, 0],
  ];
  for (const [i, p] of links.entries()) {
    if (i) task.rod(metal, brass, links[i - 1], p, 0.011);
    task.cylinder(metal, brass, p, 0.029, 0.054, 'z');
    task.cylinder(metal, gold, [p[0], p[1], 0.03], 0.014, 0.009, 'z');
  }
  task.cylinder(metal, bronze, [-0.177, 0.353, 0], 0.032, 0.055);
  const shades = lampShades(lamp, materials);
  task.cylinder(enamel, '#11473d', [0, 0.028, 0], 0.103, 0.009);
  task.cylinder(metal, gold, [0, 0.084, 0], 0.039, 0.007);
  for (const [x, y] of links) {
    task.cylinder(metal, bronze, [x, y, 0.038], 0.008, 0.006, 'z');
    task.box(metal, ink, [x, y, 0.042], [0.012, 0.002, 0.002]);
  }
  // Pull chain with a fluted brass end.
  task.cylinder(metal, bronze, [-0.106, 0.202, 0.032], 0.0015, 0.103);
  for (let i = 0; i < 12; i++)
    task.cylinder(metal, gold, [-0.106, 0.246 - 0.008 * i, 0.032], 0.003, 0.004);
  task.cylinder(metal, brass, [-0.106, 0.146, 0.032], 0.009, 0.018, 'y', 0.004);
  task.add(
    luminous,
    '#ffedac',
    new T.SphereGeometry(0.053, 24, 12).scale(1, 0.58, 1),
    [-0.177, 0.253, 0],
  );
  task.finish();
  let lit = true;
  const lighting = cabinLights(room, lamp, materials);
  const glass = cabinGlass(frame, clock);
  // Moving objects stay out of the static sunlight depth map.
  const motion = cabinMotion(room, frame, cup, materials);

  let decor: Decor | undefined;
  function dress(next: Decor) {
    if (decor?.lamp === next.lamp && decor.trim === next.trim && decor.clock === next.clock) return;
    decor = next;
    shades.green.visible = next.lamp === 'green';
    shades.amber.visible = !shades.green.visible;
    cases.round.visible = next.clock === 'round';
    cases.square.visible = !cases.round.visible;
    lacquer.visible = next.trim === 'lacquer';
    walnut.visible = !lacquer.visible;
    lighting.invalidate();
  }
  function draw(
    renderer: T.WebGLRenderer,
    aspect: number,
    angle: number,
    tilt: number,
    zoom: number,
    time: number,
    sky: T.Vector3,
    tunnel: number,
    paint: Paint,
    rightWindow = false,
    economy = false,
    metres = time * 10,
    curve = 0,
    collected?: ReadonlySet<Charm>,
    style = original,
  ) {
    dress(style);
    // Preserve vertical sightlines. Smaller screens bring the chart and lamp
    // toward the centre; the instrument panel remains reachable by panning.
    const fit = T.MathUtils.clamp(aspect / 1.78, 0.48, 1.28);
    const narrow = T.MathUtils.smoothstep(aspect, 0.5, 1.55);
    frame.scale.x = fit;
    panel.position.x = 0.824 * fit + 0.271;
    panel.scale.y = 0.94;
    bench.position.x = panel.position.x + 0.686;
    const scale = 0.55 + 0.45 * narrow;
    book.scale.setScalar(scale);
    chart.scale.setScalar(scale);
    lamp.scale.setScalar(0.69 + 0.31 * narrow);
    cup.scale.setScalar(0.72 + 0.28 * narrow);
    book.position.set(0.368 * scale - 0.05 * (1 - narrow), 0, 0.425);
    chart.position.set(-0.308 * scale - 0.024 * (1 - narrow), 0, 0.344);
    lamp.position.set(0.245 + 0.715 * narrow, 0, 0.17 + 0.057 * narrow);
    cup.position.set(0.071 + 0.64 * narrow, 0, 0.114 + 0.1 * narrow);
    clock.value = time;
    motion.update(aspect, metres, time, curve, collected);
    livery.color.set(paints[paint]);
    const power = lighting.update(aspect, sky, tunnel, lit, economy);
    glass.update(
      lamp,
      power,
      Math.max(sky.y, tunnel),
      sky.z * (1 - 0.92 * tunnel),
      rightWindow,
      shades.amber.visible,
    );
    const hours = 10.15 + time / 30;
    hands[0].rotation.z = (-hours * pi) / 6;
    hands[1].rotation.z = -hours * 2 * pi;
    hands[2].rotation.z = 0.93 + 0.19 * Math.sin(time * 0.48);
    hands[3].rotation.z = -0.78 + 0.13 * Math.sin(time * 0.63);

    camera.fov = 54 * zoom;
    camera.aspect = aspect;
    camera.position.set(0, 0, 1.57);
    camera.rotation.set(-tilt, angle, 0, 'YXZ');
    camera.updateProjectionMatrix();
    const auto = renderer.autoClear;
    const shadowMap = renderer.shadowMap;
    const previous = shadowMap.enabled;
    try {
      renderer.autoClear = false;
      shadowMap.enabled = !economy;
      renderer.clearDepth();
      renderer.render(room, camera);
    } finally {
      shadowMap.enabled = previous;
      renderer.autoClear = auto;
    }
  }
  const ray = new T.Raycaster();
  function pick(pointer: T.Vector2) {
    ray.setFromCamera(pointer, camera);
    if (motion.hit(ray)) return 'journal';
    const hit = ray
      .intersectObjects([book, chart, lamp, cup], true)
      .find(({ object }) => object.parent?.visible && (object as T.Mesh).material !== shadow);
    if (hit?.object.parent === book) return 'journal';
    if (hit?.object.parent === chart) return 'atlas';
    if (hit?.object.parent === lamp || hit?.object.parent?.parent === lamp) return 'lamp';
  }
  function toggleLamp() {
    lit = !lit;
    invalidate();
  }
  return { draw, pick, toggleLamp };
}
