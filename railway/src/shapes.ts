import * as T from 'three';

export const pi = Math.PI;
export type Point = [number, number, number];
const cube = new T.BoxGeometry();
const pipeSection = new T.CylinderGeometry(1, 1, 1, 12);
const rock = new T.IcosahedronGeometry(1, 0);
const sphere = new T.SphereGeometry(1, 12, 8);
const forms = new Map<string, T.BufferGeometry>();
const tint = new T.Color(),
  normal = new T.Vector3(),
  vertex = new T.Vector3();
export const sun = new T.Vector3(-0.65, 0.82, 0.35).normalize();
const surface = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });

// Bake cel shading into vertex colours and batch a whole rigid part into one draw call.
export class Shapes {
  // Optional per-vertex finish index for models sharing the landscape shader.
  private finishes: number[] = [];
  constructor(private readonly finish?: (colour: string) => number) {}
  private positions: number[] = [];
  private colours: number[] = [];
  private flexible: number[] = [];
  private ground: number[] = [];
  groundLast(count: number, kind: 1 | 2) {
    const end = this.positions.length / 3;
    for (let i = end - count; i < end; i++) this.ground[i] = kind;
  }
  // The cliffs above a tunnel share its mileage but receive outdoor lighting.
  exteriorRock(draw: () => void) {
    const start = this.positions.length / 3;
    draw();
    for (let i = start; i < this.positions.length / 3; i++) this.ground[i] = 3;
  }
  private lamps: number[] = [];
  // Give windows and lamps their own emission mask without splitting a mesh.
  illuminate(draw: () => void) {
    const first = this.positions.length / 3;
    draw();
    for (let i = first; i < this.positions.length / 3; i++) this.lamps.push(i);
  }
  // Mark the tips of grass and wheat only. Unmarked roots stay on the soil.
  bendLast(count: number) {
    const end = this.positions.length / 3;
    for (let i = end - count; i < end; i++) this.flexible.push(i);
  }
  private indices: number[] = [];

  private add(
    g: T.BufferGeometry,
    colour: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    const { position, normal: n } = g.attributes;
    const rot = new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz));
    const offset = this.positions.length / 3;
    tint.set(colour);
    if (this.finish) {
      this.finishes.length = offset + position.count;
      this.finishes.fill(this.finish(colour), offset);
    }
    for (let i = 0; i < position.count; i++) {
      vertex.fromBufferAttribute(position, i);
      vertex.set(vertex.x * w, vertex.y * h, vertex.z * d).applyQuaternion(rot);
      this.positions.push(vertex.x + x, vertex.y + y, vertex.z + z);
      normal.fromBufferAttribute(n, i).applyQuaternion(rot);
      const l = normal.dot(sun);
      const f = l < -0.12 ? 0.49 : l < 0.28 ? 0.69 : l < 0.7 ? 0.92 : 1.16;
      this.colours.push(tint.r * f, tint.g * (0.12 + 0.88 * f), tint.b * (0.4 + 0.6 * f));
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.indices.push(offset + g.index.getX(i));
    else for (let i = 0; i < position.count; i++) this.indices.push(offset + i);
  }
  box(
    c: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    this.add(cube, c, x, y, z, w, h, d, rx, ry, rz);
  }
  ball(c: string, x: number, y: number, z: number, w: number, h = w, d = w, faceted = false) {
    this.add(faceted ? rock : sphere, c, x, y, z, w, h, d);
  }
  tube(
    c: string,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    axis = 'y',
    ratio = 1,
    sides = 16,
  ) {
    const key = ratio + ':' + sides;
    if (!forms.has(key)) forms.set(key, new T.CylinderGeometry(ratio, 1, 1, sides));
    this.add(
      forms.get(key)!,
      c,
      x,
      y,
      z,
      r,
      h,
      r,
      axis === 'z' ? pi / 2 : 0,
      0,
      axis === 'x' ? pi / 2 : 0,
    );
  }
  pipe(c: string, a: Point, b: Point, radius: number) {
    const delta = new T.Vector3(...b).sub(new T.Vector3(...a));
    const length = delta.length();
    const alignment = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize());
    const rot = new T.Euler().setFromQuaternion(alignment);
    this.add(
      pipeSection,
      c,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      radius,
      length + 0.03,
      radius,
      rot.x,
      rot.y,
      rot.z,
    );
  }
  beam(c: string, a: Point, b: Point, width: number, depth = width) {
    const v = new T.Vector3(...b).sub(new T.Vector3(...a));
    const len = v.length();
    if (v.y === 0) {
      this.box(
        c,
        (a[0] + b[0]) / 2,
        a[1],
        (a[2] + b[2]) / 2,
        width,
        depth,
        len,
        0,
        Math.atan2(v.x, v.z),
      );
      return;
    }
    const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize());
    const e = new T.Euler().setFromQuaternion(q);
    this.box(
      c,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      width,
      len,
      depth,
      e.x,
      e.y,
      e.z,
    );
  }
  tri(c: string, a: Point, b: Point, d: Point) {
    const i = this.positions.length / 3;
    this.positions.push(...a, ...b, ...d);
    if (this.finish) {
      const id = this.finish(c);
      this.finishes.push(id, id, id);
    }
    tint.set(c);
    for (let j = 0; j < 3; j++) this.colours.push(tint.r, tint.g, tint.b);
    this.indices.push(i, i + 1, i + 2);
  }
  quad(c: string, a: Point, b: Point, d: Point, e: Point) {
    this.tri(c, a, b, d);
    this.tri(c, d, e, a);
  }
  patch(a: Point, b: Point, c: Point, d: Point, colours: string[]) {
    const i = this.positions.length / 3;
    this.positions.push(...a, ...b, ...c, ...d);
    this.indices.push(i, i + 1, i + 2, i + 2, i + 3, i);
    for (const colour of colours) {
      if (this.finish) this.finishes.push(this.finish(colour));
      tint.set(colour);
      this.colours.push(tint.r, tint.g, tint.b);
    }
  }
  mesh() {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.colours, 3));
    if (this.finish) g.setAttribute('finish', new T.Uint8BufferAttribute(this.finishes, 1));
    if (this.flexible.length) {
      const mask = new Uint8Array(this.positions.length / 3);
      for (const i of this.flexible) mask[i] = 1;
      g.setAttribute('bend', new T.BufferAttribute(mask, 1));
    }
    if (this.ground.length) {
      const ground = new Uint8Array(this.positions.length / 3);
      ground.set(this.ground);
      g.setAttribute('ground', new T.BufferAttribute(ground, 1));
    }
    if (this.lamps.length) {
      const lamps = new Uint8Array(this.positions.length / 3);
      for (const i of this.lamps) lamps[i] = 1;
      g.setAttribute('lamp', new T.BufferAttribute(lamps, 1));
    }
    g.setIndex(this.indices);
    return new T.Mesh(g, surface);
  }
}
export function random(seed: number) {
  let n = seed | 0;
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
