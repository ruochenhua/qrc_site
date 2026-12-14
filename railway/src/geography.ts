import { MathUtils } from 'three';

// Rail distances are independent of speed, camera and the visual terrain.
// The origin sits 92 metres inside the coast, beyond the bridge approach.
export const regions = [
  ['云海晴岸', 'AZURE COAST'],
  ['黄铜山谷', 'BRASS VALLEY'],
  ['风铃原野', 'WINDSONG FIELDS'],
  ['镜湖长桥', 'MIRROR LAKE'],
];
export const step = 32;
export const span = 26 * step;
export const circuit = regions.length * span;
export const origin = 92;
export const valley = span;
export const fields = 2 * span;
export const lake = 3 * span;
export const sidingStart = fields - 64;
export const sidingEnd = fields + 384;

// Ordered by distance from the departure point. Platforms straddle a chunk boundary.
export const stations = [
  { name: '晴汐站', offset: 7 * step, charm: 'lighthouse', souvenir: '珐琅灯塔' },
  { name: '风穗站', offset: fields + 10 * step, charm: 'mill', souvenir: '麦色风车' },
] as const;

export function stationsAround(s: number) {
  const base = Math.floor(s / circuit) * circuit;
  const i = stations.findIndex((stop) => stop.offset > s - base);
  const before = stations[(i <= 0 ? stations.length : i) - 1];
  const after = stations[i < 0 ? 0 : i];
  const previous = { name: before.name, metres: base + before.offset - (i === 0 ? circuit : 0) };
  const next = { name: after.name, metres: base + after.offset + (i < 0 ? circuit : 0) };
  const nearest = s - previous.metres <= next.metres - s ? previous : next;
  return { previous, next, nearest };
}

export function regionAt(s: number) {
  return MathUtils.euclideanModulo(Math.floor((s + origin) / span), regions.length);
}

// Both the inland side of the coast and the fields cross wooded foothills.
// Ease the slopes back to zero before the neighbouring stations and borders.
export function woodland(s: number) {
  const local = MathUtils.euclideanModulo(s, circuit);
  const offset = local < valley ? local - 320 : local - fields - 416;
  return MathUtils.smoothstep(offset, 0, 72) * (1 - MathUtils.smoothstep(offset, 168, 260));
}

export function locationAt(s: number) {
  const region = regionAt(s);
  const progress = MathUtils.euclideanModulo(s + origin, span) / span;
  return {
    region,
    progress,
    terrain: woodland(s) > 0.5 ? '林丘' : ['海崖', '砂岩峡谷', '麦田', '湖面'][region],
  };
}
