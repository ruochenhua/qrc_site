import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { pi, type Point } from './shapes';

// Batch rigid fittings by finish. Separately mounted parts can move, change
// livery or be picked without rebuilding the rest of the compartment.
export function fittings(parent: T.Object3D) {
  const sets = new Map<T.Material, T.BufferGeometry[]>();
  function add(mat: T.Material, colour: string, geometry: T.BufferGeometry, [x, y, z]: Point) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    // In metres, so an eight-metre countertop and a drawer use the same grain scale.
    if (mat instanceof T.MeshPhongMaterial && mat.map) {
      const { position: v, normal: n, uv } = g.attributes;
      for (let i = 0; i < v.count; i++) {
        const across = Math.abs(n.getX(i)) > 0.65 ? v.getZ(i) : v.getX(i);
        const along = Math.abs(n.getY(i)) > 0.65 ? v.getZ(i) : v.getY(i);
        uv.setXY(i, across * 0.69 + x, along * 1.51 + y);
      }
    }
    g.translate(x, y, z);
    const color = new T.Color(colour);
    const rgb = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < rgb.length; i += 3) color.toArray(rgb, i);
    g.setAttribute('color', new T.BufferAttribute(rgb, 3));
    if (!sets.has(mat)) sets.set(mat, []);
    sets.get(mat)!.push(g);
  }
  function box(mat: T.Material, c: string, p: Point, size: Point, radius = 0, turn = 0) {
    const geom = radius ? new RoundedBoxGeometry(...size, 1, radius) : new T.BoxGeometry(...size);
    add(mat, c, geom.rotateY(turn), p);
  }
  function cylinder(mat: T.Material, c: string, p: Point, r: number, h: number, axis = 'y', top = r) {
    const g = new T.CylinderGeometry(top, r, h, r > 0.04 ? 40 : 16);
    if (axis === 'z') g.rotateX(pi / 2);
    if (axis === 'x') g.rotateZ(pi / 2);
    add(mat, c, g, p);
  }
  function rod(mat: T.Material, c: string, a: Point, b: Point, r: number) {
    const delta = new T.Vector3(...b).sub(new T.Vector3(...a));
    const pipe = new T.CylinderGeometry(r, r, delta.length(), 10);
    pipe.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize()),
    );
    add(mat, c, pipe, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
  }
  function finish() {
    for (const [material, parts] of sets) parent.add(new T.Mesh(mergeGeometries(parts), material));
    sets.clear();
  }
  return { add, box, cylinder, rod, finish };
}
