import * as T from 'three';
import { Shapes, pi, type Point } from './shapes';

const ink = '#253b42',
  timber = '#70412d',
  ivory = '#ffedc9',
  brass = '#dc9842',
  gold = '#ffe699';
const glass = '#326578',
  white = '#fff8d6';

// The platform edge follows the curved rails. Both halves use the same
// boundary section so a regenerated neighbour shares the exact same seam.
export function platform(
  m: Shapes,
  p: (x: number, s: number, y: number) => Point,
  start: number,
  stop: number,
) {
  for (let s = start; s < start + 32; s += 2) {
    for (const [x, w, y, c] of [
      [2.14, 12, 0.92, '#d7b085'],
      [2.14, 0.44, 0.94, ivory],
      [2.82, 0.12, 0.95, '#ffb63d'],
    ] as const) {
      m.quad(c, p(x, s, y), p(x + w, s, y), p(x + w, s + 2, y), p(x, s + 2, y));
    }
    m.quad('#755141', p(2.14, s, -0.42), p(2.14, s, 0.92), p(2.14, s + 2, 0.92), p(2.14, s + 2, -0.42));
    m.beam('#9b7252', p(2.14, s, 0.66), p(2.14, s + 2, 0.66), 0.09, 0.14);
  }
  const end = start < stop ? start : start + 32;
  m.box('#9d7354', ...p(8.1, end, 0.28), 11.94, 1.26, 0.14);
  const s = start < stop ? start + 4 : start + 28;
  m.tube(ink, ...p(5.38, s, 2.97), 0.081, 4.1);
  m.tube(brass, ...p(5.38, s, 1.49), 0.135, 1.16);
  m.tube(ink, ...p(5.38, s, 5.04), 0.38, 0.16);
  m.illuminate(() => m.tube(gold, ...p(5.38, s, 5.52), 0.28, 0.86, 'y', 1.24, 6));
  m.tube(ink, ...p(5.38, s, 6.13), 0.53, 0.43, 'y', 0.13, 6);
}

function clock(m: Shapes, x: number, y: number, z: number, front: boolean) {
  const axis = front ? 'z' : 'x';
  const at = (u: number, v: number, w: number): Point =>
    front ? [x + Math.sign(z) * u, y + v, z + Math.sign(z) * w] : [x - w, y + v, z + u];
  m.tube(ink, ...at(0, 0, 0), 1.62, 0.24, axis, 1, 32);
  m.tube(brass, ...at(0, 0, 0.14), 1.49, 0.088, axis, 1, 32);
  m.illuminate(() => m.tube(white, ...at(0, 0, 0.2), 1.31, 0.072, axis, 1, 32));
  for (let j = 0; j < 12; j++) {
    const a = (j * pi) / 6;
    m.beam(
      timber,
      at(Math.sin(a) * 0.97, Math.cos(a) * 0.97, 0.27),
      at(Math.sin(a) * 1.19, Math.cos(a) * 1.19, 0.27),
      0.077,
    );
  }
  for (const a of [-1.07, 0.83])
    m.beam(
      ink,
      at(0, 0, 0.31),
      at(Math.sin(a) * (a < 0 ? 0.72 : 1), Math.cos(a) * (a < 0 ? 0.72 : 1), 0.31),
      0.086,
    );
  m.ball(brass, ...at(0, 0, 0.32), 0.13);
}

function luggage(m: Shapes, x: number, z: number) {
  for (const [y, w, h, color] of [
    [1.26, 1.37, 0.65, '#ac5434'],
    [1.83, 1.14, 0.48, '#386263'],
  ] as const) {
    m.box(color, x, y, z, 0.77, h, w);
    for (const side of [-1, 1]) {
      m.box('#c49254', x, y, z + side * w * 0.32, 0.795, h + 0.02, 0.09);
      m.box(gold, x - 0.41, y + 0.056, z + side * w * 0.32, 0.03, 0.13, 0.15);
    }
    m.box(timber, x, y + h * 0.5 + 0.046, z, 0.12, 0.116, 0.36);
  }
}

export function station(coastal: boolean) {
  const m = new Shapes();
  const paint = coastal ? '#147273' : '#8f3336',
    roof = coastal ? '#b84a32' : '#345665';
  // Plaster and half-timbered booking hall.
  m.box(ivory, 12, 4, 0, 8, 8.6, 25);
  for (const sign of [-1, 1]) {
    const z = sign * 12.51;
    m.tri(ivory, [8, 8.29, z], [16, 8.29, z], [12, 11.45, z]);
    m.box(roof, 12 + sign * 2.33, 9.65, 0, 5.99, 0.36, 27.4, 0, 0, -sign * 0.635);
    m.box(timber, 12 + sign * 4.67, 7.83, 0, 0.25, 0.32, 27.5);
    for (const dx of [-2.6, 0, 2.6]) {
      m.box(timber, 12 + dx, 4.45, z, 1.78, 4.07, 0.27);
      m.illuminate(() => m.box(glass, 12 + dx, 4.45, z + sign * 0.16, 1.5, 3.8, 0.12));
      m.box(ivory, 12 + dx, 4.45, z + sign * 0.24, 0.083, 3.8, 0.082);
      m.box(ivory, 12 + dx, 5.1, z + sign * 0.24, 1.55, 0.083, 0.082);
    }
    for (let j = -6; j <= 6; j++)
      m.box(brass, 12 + sign * 2.33, 9.84, j * 2.13, 6, 0.064, 0.067, 0, 0, -sign * 0.635);
  }
  m.tube(timber, 12, 11.49, 0, 0.17, 27.6, 'z');
  for (let j = -4; j <= 4; j++) {
    const z = j * 2.9;
    m.box(timber, 7.94, 4, z, 0.23, 8, 0.22);
    m.box(paint, 7.86, 1.43, z, 0.28, 1, 2.92);
    m.box(ink, 7.84, 3.34, z, 0.24, 2.73, 1.81);
    m.illuminate(() => m.box(j % 3 ? glass : '#ffbc62', 7.67, 3.34, z, 0.12, 2.45, 1.53));
    m.box(ivory, 7.58, 3.34, z, 0.08, 2.5, 0.098);
    m.box(ivory, 7.58, 3.73, z, 0.08, 0.099, 1.56);
    m.box(timber, 7.6, 1.94, z, 0.65, 0.14, 2.04);
    m.box(timber, 7.86, 6.81, z, 0.22, 1.3, 1.59);
    m.box(glass, 7.71, 6.81, z, 0.09, 1.08, 1.37);
  }
  // Ribbed clock turret with a patinated copper cupola.
  m.box(ivory, 11, 10.44, 0, 4.73, 6.57, 4.73);
  for (const a of [-1, 1])
    for (const b of [-1, 1]) m.box(timber, 11 + a * 2.33, 11, b * 2.33, 0.28, 5.39, 0.28);
  for (const y of [9.5, 13.79]) m.box(paint, 11, y, 0, 5.35, 0.43, 5.35);
  for (const side of [-1, 1]) clock(m, 11, 11.65, side * 2.44, true);
  clock(m, 8.55, 11.65, 0, false);
  m.tube(brass, 11, 14.26, 0, 2.74, 0.38);
  m.ball(paint, 11, 14.26, 0, 2.61, 3.05, 2.61);
  for (let i = 0; i < 12; i++) {
    const a = (i * pi) / 6;
    const pos = (j: number): Point => [
      11 + Math.cos(a) * 2.66 * Math.cos((j * pi) / 10),
      14.26 + 3.1 * Math.sin((j * pi) / 10),
      Math.sin(a) * 2.66 * Math.cos((j * pi) / 10),
    ];
    for (let j = 0; j < 5; j++) m.beam(brass, pos(j), pos(j + 1), 0.087);
  }
  m.tube(brass, 11, 17.94, 0, 0.4, 1.73, 'y', 0.08);
  m.ball(gold, 11, 18.94, 0, 0.24);
  if (!coastal) {
    // The inland mail stop has brick chimneys, shutters and a parcel shed.
    for (const sign of [-1, 1]) {
      const z = sign * 9.7;
      m.box('#924635', 13.1, 10.45, z, 1.42, 4.62, 1.43);
      for (const y of [11.96, 12.69]) m.box(timber, 13.1, y, z, 1.78, 0.28, 1.78);
      for (const x of [-1.29, 1.29]) m.box(paint, 12 + x, 4.4, sign * 12.81, 0.76, 3.77, 0.09);
    }
    m.box('#b96838', 10, 2.97, 21, 6, 4.55, 6.4);
    m.box(roof, 10, 5.31, 21, 7, 0.44, 7.6);
    m.box(timber, 6.91, 2.62, 21, 0.22, 3.37, 3.87);
    for (const z of [-1.74, 0, 1.74]) m.box(ivory, 6.75, 2.62, 21 + z, 0.14, 3.37, 0.16);
    for (const j of [0, 1, 2])
      m.box('#c9995e', 5.85, 1.44 + (j === 2 ? 1 : 0), 19.12 + j * 0.97, 1.1, 1.05, 1.31);
  }
  // Platform awning, brackets, brass lamps and parcel benches.
  m.box(paint, 6.09, 5.37, 0, 5.91, 0.26, 34, 0.0, 0, 0.104);
  m.box(brass, 3.15, 5.06, 0, 0.15, 0.24, 34.11);
  for (let j = -16; j <= 16; j++) m.box(ink, 6.1, 5.51, j, 5.98, 0.091, 0.12, 0, 0, 0.104);
  for (let j = -3; j <= 3; j++) {
    const z = 5 * j;
    m.tube(paint, 4.75, 2.99, z, 0.115, 4.14);
    for (const side of [-1, 1]) m.beam(paint, [4.75, 3.65, z], [4.75, 5.13, z + side * 1.5], 0.134);
    for (const y of [1.17, 3.62, 4.89]) m.tube(brass, 4.75, y, z, 0.19, 0.25);
    m.tube(timber, 3.58, 4.78, z, 0.044, 0.55);
    m.illuminate(() => m.ball(gold, 3.58, 4.39, z, 0.22, 0.31, 0.22));
    m.tube(ink, 3.58, 4.69, z, 0.32, 0.19, 'y', 0.19);
  }
  for (const side of [-1, 1]) {
    const z = side * 8.3;
    for (const dz of [-1, 1]) m.box(ink, 6.59, 1.18, z + dz, 0.64, 0.52, 0.13);
    for (let j = 0; j < 3; j++) {
      m.box('#b36130', 6.27 + j * 0.25, 1.49, z, 0.22, 0.12, 2.8);
      m.box('#b36130', 6.99, 1.75 + 0.22 * j, z, 0.1, 0.17, 2.8);
    }
    luggage(m, 5.63, side * 5.23);
    luggage(m, 5.63, side * 13.27);
    m.box(timber, 5.8, 1.27, side * 17.9, 1.19, 0.73, 2.62);
    for (let j = 0; j < 14; j++)
      m.ball(
        j % 2 ? '#f47757' : '#ffda61',
        5.46 + 0.55 * (j % 2),
        1.81,
        side * 17.9 + ((j % 7) - 3) * 0.37,
        0.24,
        0.27,
        0.24,
        true,
      );
  }
  m.box('#b53526', 4.9, 1.94, -2.08, 0.83, 2, 1);
  m.box(ink, 4.44, 2.59, -2.08, 0.11, 0.16, 0.71);
  m.box(brass, 4.44, 2.1, -2.08, 0.1, 0.39, 0.62);
  m.box('#8c3129', 4.9, 2.99, -2.08, 0.99, 0.17, 1.11);
  // A second, eye-level sign beyond the canopy is visible from a seated coach.
  for (const z of [-23.6, -20.4]) {
    m.tube(ink, 8.2, 2.25, z, 0.093, 2.7);
    m.ball(brass, 8.2, 3.64, z, 0.145);
  }
  m.box(timber, 8.13, 2.93, -22, 0.17, 1.27, 4.92);
  return m.mesh();
}

// Draw the lettering once per station. The signs are fixed to the architecture.
export function nameplates(hall: T.Mesh, name: string) {
  if (typeof document === 'undefined') return;
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#103b3e';
  ctx.fillRect(0, 0, 768, 192);
  ctx.strokeStyle = '#eec067';
  ctx.lineWidth = 7;
  ctx.strokeRect(9, 9, 750, 174);
  ctx.fillStyle = '#fff3cf';
  ctx.textAlign = 'center';
  ctx.font = 'bold 118px "Songti SC","Noto Serif CJK SC",serif';
  ctx.fillText('✦  ' + Array.from(name).join(' ') + '  ✦', 384, 137, 700);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const board = new T.Mesh(
    new T.PlaneGeometry(6.8, 1.7),
    new T.MeshBasicMaterial({ map, transparent: true }),
  );
  const side = board.clone();
  side.position.set(2.98, 5.1, 0);
  side.rotation.y = -pi / 2;
  board.position.set(12, 8.56, 13.09);
  board.scale.setScalar(0.89);
  const back = board.clone();
  back.position.z = -13.09;
  back.rotation.y = pi;
  const low = side.clone();
  low.position.set(8.03, 2.93, -22);
  low.scale.setScalar(0.7);
  hall.add(side, board, back, low);
}
