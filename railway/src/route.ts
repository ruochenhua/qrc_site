import * as T from 'three';
import { Shapes, random, Point } from './shapes';
import { sandstone, blossom, hay, bridgePost } from './scenery';
import { town, tree, foundry, lighthouse, windmill } from './landmarks';
import { itinerary, siding, tunnel } from './encounters';
import { station, platform, nameplates } from './station';
import { observatory, ruins } from './lake';
import { casterLayer } from './sunlight';

import {
  circuit,
  span,
  step,
  origin as lead,
  regionAt,
  stations,
  stationsAround,
  woodland,
  sidingStart,
  sidingEnd,
} from './geography';
const smooth = T.MathUtils.smoothstep;
const trees = [tree(0), tree(1), tree(2)],
  buildings = [town(false), town(true)];
const green = ['#539a48', '#82b844', '#a1ca43', '#bcd64b', '#cedf61'];
const ochre = ['#854736', '#aa6043', '#c67c52', '#dc995e', '#ce8759'];
const grain = ['#b47f2a', '#dba435', '#e9bb46', '#f7d466', '#ffde79'];
const beacon = lighthouse(),
  mill = windmill(),
  works = foundry();
const halls = [station(true), station(false)];
halls.forEach((hall, i) => nameplates(hall, stations[i].name));
const dome = observatory(),
  aqueduct = ruins();
const wood = ['#714634', '#946447', '#875d45'];
export class Route {
  constructor(
    private readonly landscape?: T.Material,
    readonly seed = Math.floor(Math.random() * 2147483647),
  ) {}

  private pieces = new Map<number, T.Group>();
  private bends = new Map<number, number>();
  readonly group = new T.Group();
  readonly stacks: T.Vector3[] = [];
  private plans = new Map<number, ReturnType<typeof itinerary>>();
  events(s: number) {
    const lap = Math.floor(s / circuit);
    if (!this.plans.has(lap)) this.plans.set(lap, itinerary(this.seed, lap));
    return this.plans.get(lap)!;
  }
  // Smoothly retreat before a landmark reaches the camera boom. All samples
  // use the same floating origin as the track, even on the first frame.
  clearance(s: number, origin: T.Vector3, desired: T.Vector3) {
    const dx = desired.x - origin.x,
      dz = desired.z - origin.z;
    const length = Math.hypot(dx, dz);
    if (length < 1) return 1;
    let limit = length;
    for (const block of this.pieces.values()) {
      if (Math.abs(block.position.z) > 95) continue;
      for (const [x, z, radius] of block.userData.obstacles) {
        const u = x - origin.x,
          v = block.position.z + z - origin.z;
        const along = (u * dx + v * dz) / length;
        const lateral = Math.abs(u * dz - v * dx) / length;
        if (along < 0 || along > length + radius + 5 || lateral > radius + 6) continue;
        const safe = Math.max(4.8, along - radius - 1);
        limit = Math.min(limit, T.MathUtils.lerp(safe, length, smooth(lateral, radius, radius + 6)));
      }
    }
    // Low pipework, overhead mains and sheer canyon walls.
    for (let i = 1; i <= length; i++) {
      const t = i / length,
        k = s - origin.z - dz * t;
      const offset = origin.x + dx * t - this.x(k);
      const valley =
        smooth(k % circuit, span - lead - 50, span - lead) *
        (1 - smooth(k % circuit, 2 * span - lead, 2 * span - lead + 43));
      const edge = T.MathUtils.lerp(80, offset > 0 ? 7.3 : 22, valley);
      if (Math.abs(offset) > edge) {
        limit = Math.min(limit, i - 0.7);
        break;
      }
    }
    return limit / length;
  }
  // Adjacent spans share samples at their boundaries, including when revisited.
  private bend(i: number) {
    if (!this.bends.has(i)) {
      const r = random(this.seed ^ Math.imul(i, 0x9e3779b1));
      r();
      this.bends.set(i, i === 1 ? -17 : (r() - 0.5) * 32);
    }
    return this.bends.get(i)!;
  }
  x(s: number) {
    const n = Math.floor(s / 126);
    return (
      T.MathUtils.lerp(this.bend(n), this.bend(n + 1), smooth(s / 126 - n, 0, 1)) + 4 * Math.sin(s / 49)
    );
  }
  yaw(s: number) {
    return -Math.atan((this.x(s + 3) - this.x(s - 3)) / 6);
  }
  // The track parameter measures longitudinal displacement. Solve for the
  // actual chord between consecutive coach centres on a bend.
  nextCar(s: number) {
    const spacing = 8.75;
    const x = this.x(s);
    let dz = spacing;
    for (let pass = 0; pass < 4; pass++) {
      const dx = this.x(s + dz) - x;
      dz = Math.sqrt(spacing * spacing - dx * dx);
    }
    return s + dz;
  }
  region(s: number) {
    return regionAt(s);
  }
  // Centre the 88 m transition on the region sign. Both neighbouring
  // chunks sample the same profile at a shared edge.
  private blend(s: number, values: readonly number[]) {
    const u = (s + lead + 44) / span;
    const i = Math.floor(u),
      next = T.MathUtils.euclideanModulo(i, 4);
    return T.MathUtils.lerp(values[(next + 3) % 4], values[next], smooth((u - i) * span, 0, 88));
  }
  atmosphere(s: number, weights: T.Vector3) {
    weights.set(this.blend(s, [0, 1, 0, 0]), this.blend(s, [0, 0, 1, 0]), this.blend(s, [0, 0, 0, 1]));
  }
  private height(x: number, s: number) {
    const a = Math.abs(x),
      base = smooth(a, 2, 26);
    const hill =
      4 +
      3 * Math.sin(s * 0.032 + x * 0.063) +
      3 * Math.sin(x * 0.091 - s * 0.06) +
      1.5 * Math.cos(x * 0.21 + s * 0.14);
    const coast =
      x < 0
        ? -(16 + 3 * Math.cos(s * 0.034)) * smooth(a, 3, 17 + 2.7 * Math.sin(s * 0.068))
        : base * hill;
    const canyon =
      base * (0.68 + 0.7 * Math.sin(s * 0.059 + x * 0.13)) +
      smooth(a, 30, 53) * (22 + 6 * Math.sin(s * 0.047 + x * 0.33) + hill);
    const meadow =
      (x < 0 ? smooth(a, 9, 26) : base) *
        (0.8 + 1.1 * Math.sin(x * 0.12 + s * 0.045) + 1.15 * Math.cos(s * 0.046)) +
      smooth(a, 28, 78) * (hill + 4);
    let height = this.blend(s, [coast, canyon, meadow, -16]);
    const woods = woodland(s);
    if (woods && (x > 0 || this.region(s) === 2)) height += woods * smooth(a, 8, 38) * (9 + hill * 0.68);
    if (x > 0 && x < 32) {
      const distance = Math.abs(stationsAround(s).nearest.metres - s);
      height *= Math.max(smooth(distance, 32, 52), smooth(x, 19, 32));
    }
    return -0.29 + height - 7 * smooth(a, 68, 116);
  }
  cameraFloor(x: number, s: number) {
    return this.height(x - this.x(s), s) + 1.4;
  }
  private build(index: number) {
    const start = index * step,
      group = new T.Group(),
      land = new Shapes();
    const rng = random(this.seed ^ Math.imul(index, 0x45d9f3b));
    const detail = random(this.seed ^ Math.imul(index, 0x6721a49));
    const plan = this.events(start);
    const { entrance, exit } = plan;
    const stop = stationsAround(start).nearest.metres;
    const byStation = start === stop || start === stop - step;
    const bore = plan.tunnelOpen && start >= entrance && start < exit;
    const cycle = T.MathUtils.euclideanModulo(index, circuit / step);
    const double = plan.crossing && cycle * step >= sidingStart && cycle * step < sidingEnd;
    const obstacles: number[][] = [];
    const stacks: T.Vector3[] = [];
    group.userData = { obstacles, stacks };
    const pick = (v: string[]) => v[Math.floor(rng() * v.length)];
    const p = (offset: number, s: number, y = 0): Point => [this.x(s) + offset, y, start - s];
    const ground = (x: number, s: number): Point => p(x, s, this.height(x, s));
    const columns = [
      -256, -184, -136, -96, -72, -56, -42, -32, -24, -19, -15, -12, -10, -8, -6, -4, -2, 0, 2, 4, 6, 8,
      10, 12, 15, 19, 24, 32, 42, 56, 72, 96, 136, 184, 256,
    ];
    const route = this;
    function grass(x: number, s: number) {
      const l = Math.sin(s * 0.17 + x * 0.42) + Math.sin(s * 0.11 - x * 0.54);
      const n = Math.round((l + 2) * 0.99);
      const field = Math.sin(x * 0.33 + s * 0.05) > 0.63 ? '#dfa733' : grain[n];
      const coast = x < -9 ? '#828477' : green[n];
      const current = route.region(s - 44),
        next = route.region(s + 44);
      const forest = woodland(s);
      if (forest > 0 && (x > 0 || current === 2)) {
        const turf = current === 2 ? field : coast;
        return (
          '#' + new T.Color(turf).lerp(new T.Color(green[n]).multiplyScalar(0.63), forest).getHexString()
        );
      }
      const colours = [coast, ochre[n], field, green[n]];
      if (current === next) return colours[current];
      const t = route.blend(
        s,
        colours.map((_, i) => Number(i === next)),
      );
      return '#' + new T.Color(colours[current]).lerp(new T.Color(colours[next]), t).getHexString();
    }
    for (let s = start; s < start + step; s += 2) {
      for (let i = 1; i < columns.length; i++) {
        const a = columns[i - 1],
          b = columns[i];
        land.patch(ground(a, s), ground(b, s), ground(b, s + 2), ground(a, s + 2), [
          grass(a, s),
          grass(b, s),
          grass(b, s + 2),
          grass(a, s + 2),
        ]);
        land.groundLast(4, 1);
      }
      land.quad(
        '#947967',
        p(-1.85, s, -0.15),
        p(1.85, s, -0.15),
        p(1.85, s + 2, -0.15),
        p(-1.85, s + 2, -0.15),
      );
      land.groundLast(6, 2);
      land.beam('#655041', p(0, s, -0.49), p(0, s + 2, -0.49), 3.75, 0.66);
      for (const sign of [-1, 1]) {
        land.beam('#4e3930', p(sign * 0.915, s, -0.055), p(sign * 0.915, s + 2, -0.055), 0.14, 0.145);
        land.beam('#d7cec4', p(sign * 0.915, s, 0.018), p(sign * 0.915, s + 2, 0.018), 0.132, 0.035);
        if (this.height(4, s) < -2) {
          land.box('#654d3f', ...p(sign * 1.79, s, 0.29), 0.092, 1.27, 0.095);
          land.beam('#b56e3a', p(sign * 1.79, s, 0.88), p(sign * 1.79, s + 2, 0.88), 0.12);
          land.beam('#69493c', p(sign * 1.79, s, 0.39), p(sign * 1.79, s + 2, 0.39), 0.075);
          if (s % 8 === 0) bridgePost(land, p(sign * 1.79, s), sign, s % 32 === 0);
          if (s % 8 === 0 && sign === 1) {
            const yaw = this.yaw(s);
            land.box('#715144', ...p(0, s, -6), 3.39, 11, 1.34, 0, yaw);
            land.box('#9d6d4b', ...p(0, s, -3.84), 3.72, 0.38, 1.72, 0, yaw);
            land.box('#cd874b', ...p(0, s, -7.57), 3.91, 0.24, 2, 0, yaw);
            for (const d of [-1, 1]) {
              land.box('#aa6641', ...p(d * 1.72, s, -5.66), 0.32, 3.42, 1.12, 0, yaw);
              land.box('#e8ae68', ...p(d * 1.89, s, -4.68), 0.12, 0.51, 0.5, 0, yaw);
            }
            land.box('#615252', ...p(0, s, -8.5), 3.77, 1.7, 1.9, 0, yaw);
          }
          const arch = (k: number) => -1.15 - 0.17 * (T.MathUtils.euclideanModulo(k, 8) - 4) ** 2;
          for (let k = s; k < s + 2; k += 0.5)
            land.beam(
              '#984e30',
              p(sign * 1.76, k, arch(k)),
              p(sign * 1.76, k + 0.5, arch(k + 0.5)),
              0.24,
            );
          land.beam('#ca8c50', p(sign * 1.76, s, -0.52), p(sign * 1.76, s, arch(s)), 0.12);
        }
      }
      for (let j = 0; j < 3; j++) {
        const k = s + (j * 2) / 3;
        land.box(pick(wood), ...p(0, k, -0.137), 2.81, 0.122, 0.241, 0, this.yaw(k));
      }
    }
    if (byStation) platform(land, p, start, stop);
    if (double) siding(land, p, start);
    if (bore) tunnel(land, p, start, entrance, exit);
    for (let i = 0; i < 930 && !bore; i++) {
      const x = (rng() > 0.5 ? 1 : -1) * (1.94 + rng() ** 2 * 12),
        s = start + rng() * step;
      const [xx, y, z] = ground(x, s);
      if ((byStation && x > 0) || (double && x < 0 && x > -8.4) || y < -4 || this.height(4, s) < -2)
        continue;
      const area = this.region(s);
      const wheat = area === 2 && (woodland(s) === 0 || woodland(s) < rng());
      if (area === 1 && rng() < 0.85) continue;
      const h = wheat ? 0.46 + rng() * 0.57 : 0.12 + rng() * 0.46;
      const c = wheat
        ? pick(['#f9cf45', '#ffec90', '#f4b03c', '#fff6bf'])
        : area === 1
          ? '#c69146'
          : pick(['#739b2f', '#598e35', '#daea60', '#f2e96c', '#afd737']);
      for (let j = -1; j <= 1; j++) {
        land.tri(
          c,
          [xx - 0.085, y - 0.1, z + j * 0.08],
          [xx + 0.085, y - 0.08, z + j * 0.08],
          [xx + j * 0.23 + 0.06, y + h * (1 - 0.25 * Math.abs(j)), z],
        );
        land.bendLast(1);
      }
      if (wheat) {
        // Crossed seed heads keep their silhouette when seen from a side window.
        land.tri(c, [xx, y - 0.06, z - 0.07], [xx, y - 0.06, z + 0.07], [xx + 0.06, y + h, z]);
        land.bendLast(1);
        land.quad(
          '#fff0ae',
          [xx + 0.06, y + h - 0.12, z - 0.046],
          [xx + 0.06, y + h + 0.12, z - 0.046],
          [xx + 0.06, y + h + 0.21, z + 0.048],
          [xx + 0.06, y + h - 0.05, z + 0.048],
        );
        land.bendLast(6);
      }
      if (rng() < 0.23) {
        const col = wheat
          ? pick(['#d23f32', '#fff1a9', '#ee632a', '#fcdd82'])
          : pick(['#fffde5', '#fffde5', '#ffb426', '#fffceb', '#ff8355']);
        for (let j = 0; j < 3; j++) {
          const a = xx + rng() * 0.34,
            b = y + h + rng() * 0.22;
          if (j === 0 || (j === 1 && area !== 1))
            blossom(land, a, y, z + (j - 0.5) * 0.18, b - y, col, detail() * 6.28);
        }
      }
    }
    for (let i = 0; i < 29; i++) {
      const x = (rng() > 0.5 ? 1 : -1) * (3 + rng() * 13),
        s = start + rng() * step;
      if (bore || (byStation && x > 0) || (double && x < 0 && x > -8.4) || this.height(4, s) < -2)
        continue;
      const h = rng() * 0.78;
      const canyon = this.region(s) === 1;
      const c = canyon ? '#a36247' : pick(['#9a9b77', '#76865d', '#638d32', '#89965a']);
      const [rx, ry, rz] = ground(x, s);
      land.ball(c, rx, ry, rz, h * (1.2 + detail()), h, h * (0.85 + detail()), true);
      if (h > 0.36) {
        const dir = Math.sign(x);
        land.ball(
          canyon ? '#ce8454' : '#9baf56',
          rx + dir * h,
          ry,
          rz + 0.56 * h,
          h,
          0.51 * h,
          0.78 * h,
          true,
        );
        land.ball(
          canyon ? '#8e5140' : '#748451',
          rx - dir * h * 0.74,
          ry,
          rz - 0.98 * h,
          h * 0.61,
          0.39 * h,
          0.6 * h,
          true,
        );
      }
    }
    // Keep moving landmarks on the same chunk as their foundations.
    function place(model: T.Mesh, x: number, s: number, scale: number, yaw = 0, y = route.height(x, s)) {
      const obj = model.clone();
      obj.scale.setScalar(scale);
      obj.position.set(...p(x, s, y));
      obj.rotation.y = yaw;
      obj.layers.enable(casterLayer);
      if (model !== mill.sails && model !== dome.rings && !halls.some((h) => h === model)) {
        const radius =
          model === beacon ? 3.2 : model === mill.tower ? 5 : trees.some((t) => t === model) ? 3.9 : 7;
        obstacles.push([obj.position.x, obj.position.z, radius * scale]);
      }
      if (model === works) {
        obj.updateMatrix();
        for (const dx of [-2.55, 2.55])
          stacks.push(new T.Vector3(dx, dx < 0 ? 24 : 19, 0).applyMatrix4(obj.matrix));
      }
      group.add(obj);
      return obj;
    }
    const region = this.region(start + step / 2);
    if (start === stop) {
      const hall = place(halls[region === 0 ? 0 : 1], 0, stop, 1, this.yaw(stop), 0);
      hall.name = 'station';
      // The concourse is elongated along the tracks, not a point obstacle.
      for (let z = -16; z <= (region === 0 ? 16 : 24); z += 4) {
        const pt = new T.Vector3(9, 0, z).applyQuaternion(hall.quaternion).add(hall.position);
        obstacles.push([pt.x, pt.z, 6.6]);
      }
    }
    if (start === plan.lake) {
      const s = plan.lake + 16,
        x = plan.lakeSide * (plan.landmark === 0 ? 68 : 49);
      if (plan.landmark === 0) {
        place(dome.base, x, s, 1, 0, 0).name = 'observatory';
        place(dome.rings, x, s, 1, 0, 19.43).name = 'orbits';
      } else if (plan.landmark === 1)
        place(aqueduct, x, s, 1, 0.46 * plan.lakeSide, 0).name = 'aqueduct';
    }
    const woods = woodland(start + step / 2);
    if (woods > 0) {
      const grow = random(this.seed ^ Math.imul(index, 11737));
      for (let j = 0; j < Math.round(16 * woods); j++) {
        const side = region === 0 || j % 2 ? 1 : -1;
        const gap = plan.windmills.includes(cycle) ? 42 : 14;
        place(trees[j % 3], side * (gap + grow() * 26), start + grow() * step, 0.76 + grow() * 0.85);
      }
    }
    if (region === 0) {
      for (let i = 0; i < 11; i++)
        place(
          trees[1 + (i % 2)],
          (byStation ? 29 : 15) + rng() * 42,
          start + rng() * step,
          0.47 + rng() * 0.44,
        );
      for (let i = 0; i < 2; i++) {
        const s = start + rng() * step,
          x = -33 - rng() * 36;
        const radius = 1.3 + rng() * 3.8;
        land.ball('#b5f7e7', ...p(x, s, -8.95), radius * 1.3, 0.074, radius * 1.02, true);
        land.ball('#626975', ...p(x, s, -9.43), radius, 1 + rng() * 3.2, radius * 0.85, true);
        land.ball(
          '#888780',
          ...p(x + radius * 0.7, s + 0.49, -9.15),
          radius * 0.47,
          1.47,
          radius * 0.54,
          true,
        );
      }
      if (cycle === plan.lighthouse || cycle === plan.secondBeacon)
        place(beacon, -16, start + 27, 0.9, 0, 0);
    }
    if (region === 1 && !bore) {
      for (const sign of [-1, 1]) {
        for (let i = 0; i < 7; i++) {
          const x = sign * (39 + rng() * 12),
            s = start + rng() * step;
          const h = 21 + 13 * rng();
          const tint = pick(['#914e39', '#ac6143', '#c57449', '#87483d']);
          sandstone(land, p(x, s, -3), 7 + rng() * 5, h, tint, detail);
        }
        const x = sign * (sign === 1 ? 17 : 31);
        const s = start + 10;
        const tall = (index + (sign === 1 ? 0 : 2)) % 4 === 0;
        place(tall ? buildings[1] : works, x, s, tall ? 0.89 : 0.73 + rng() * 0.29, -sign * 0.32);
        place(buildings[0], x + sign * 5, s + 15, 0.79 + rng() * 0.36);
        // Riveted copper mains with cast iron collars along both sides.
        for (const h of [2.1, 3.28]) {
          const d = sign === 1 ? 9 : 30;
          for (let k = start; k < start + step; k += 4) {
            land.pipe('#cb6e35', p(sign * d, k, h), p(sign * d, k + 4, h), 0.5);
            land.pipe('#623936', p(sign * d, k - 0.13, h), p(sign * d, k + 0.13, h), 0.643);
          }
          for (let k = start; k < start + step; k += 8)
            land.box('#4a3533', ...p(sign * d, k, 1), 0.53, 4.22, 0.67);
        }
      }
      if (index % 3 === 0) {
        const s = start + 16;
        for (const x of [-30, 9]) {
          land.tube('#a7562f', ...p(x, s, 6.35), 0.71, 12.7);
          for (const h of [4, 8, 12]) land.tube('#4b3435', ...p(x, s, h), 0.9, 0.36);
          land.ball('#ce7739', ...p(x, s, 12.8), 0.94);
        }
        land.tube('#df8a47', ...p(-10.5, s, 12.8), 0.68, 39, 'x');
        for (let x = -27; x < 9; x += 3) land.tube('#583d39', ...p(x, s, 12.8), 0.816, 0.23, 'x');
      }
    }
    if (region === 2) {
      if (!byStation && woods < 0.15 && !plan.windmills.includes(cycle)) {
        const x = (detail() > 0.5 ? 1 : -1) * (17 + detail() * 8);
        hay(land, ground(x, start + 9));
        if (detail() < 0.5) hay(land, ground(x + 3, start + 11));
      }
      for (let i = 0; i < 12; i++) {
        const sign = rng() < 0.5 ? 1 : -1;
        place(trees[i % 3], sign * (45 + rng() * 34), start + 9 + rng() * 14, 0.65 + rng() * 0.52);
      }
      if (plan.windmills.includes(cycle)) {
        const sign = byStation || rng() < 0.5 ? -1 : 1;
        const x = sign * (sign === 1 ? 23 : 35),
          s = start + 12,
          scale = 0.94 + rng() * 0.34,
          yaw = -sign * 0.84;
        place(mill.tower, x, s, scale, yaw);
        const sails = place(mill.sails, x, s, scale, yaw);
        sails.translateY(10 * scale).translateZ(3.06 * scale);
        sails.name = 'sails';
      }
      for (const sign of [-1, 1]) {
        if (byStation && sign === 1) continue;
        const x = sign === 1 ? 5 : -10.5;
        for (let k = start; k < start + step; k += 4) {
          land.box('#905735', ...p(x, k, this.height(x, k) + 0.54), 0.15, 1.39, 0.15);
          for (const h of [0.5, 1.02]) {
            land.beam(
              '#c39058',
              p(x, k, this.height(x, k) + h),
              p(x, k + 4, this.height(x, k + 4) + h),
              0.124,
            );
          }
        }
      }
    }
    const mesh = land.mesh();
    mesh.name = 'terrain';
    group.add(mesh);
    if (this.landscape) {
      for (const child of group.children) if (child instanceof T.Mesh) child.material = this.landscape;
    }
    return group;
  }
  update(s: number, seconds = s / 10) {
    this.stacks.length = 0;
    for (const lap of this.plans.keys()) if (Math.abs(lap - s / circuit) > 2) this.plans.delete(lap);
    const n = Math.floor(s / step);
    for (const [i, part] of this.pieces) {
      if (i >= n - 5 && i <= n + 7) continue;
      (part.getObjectByName('terrain') as T.Mesh).geometry.dispose();
      this.group.remove(part);
      this.pieces.delete(i);
    }
    for (let i = n - 5; i <= n + 7; i++) {
      if (!this.pieces.has(i)) {
        const block = this.build(i);
        this.group.add(block);
        this.pieces.set(i, block);
      }
      const block = this.pieces.get(i)!;
      block.position.z = s - i * step;
      const hall = block.getObjectByName('station');
      if (hall?.children.length) {
        const sign = hall.children[0] as T.Mesh<T.PlaneGeometry, T.MeshBasicMaterial>;
        sign.material.opacity = 1 - smooth(Math.abs(block.position.z), 55, 114);
      }
      const orbit = block.getObjectByName('orbits');
      if (orbit) orbit.rotation.set(0.28, seconds * 0.26, seconds * 0.13);
      const rotor = block.getObjectByName('sails');
      if (rotor) rotor.rotation.z = seconds * 0.56 + i;
      for (const stack of block.userData.stacks) {
        const point = stack.clone();
        point.z += block.position.z;
        if (Math.abs(point.z) < 139) this.stacks.push(point);
      }
    }
    for (const k of this.bends.keys()) if (Math.abs(k - s / 126) > 5) this.bends.delete(k);
  }
}
