import * as T from 'three';
import { random } from './shapes';

// Periodic value noise, baked once. The last cell interpolates to the first
// so the sky can drift indefinitely without a seam or a per-frame noise pass.
export function cloudTexture() {
  const size = 256;
  const rng = random(83722);
  const data = new Float32Array(size * size);
  let weight = 1,
    total = 0;
  for (let cells = 8; cells <= 256; cells *= 2) {
    const grid = Float32Array.from({ length: cells * cells }, rng);
    const wrap = cells - 1;
    const ease = (x: number) => x * x * (3 - 2 * x);
    for (let y = 0; y < size; y++) {
      const v = (y * cells) / size,
        j = Math.floor(v),
        t = ease(v - j);
      const row = j * cells,
        next = ((j + 1) & wrap) * cells;
      for (let x = 0; x < size; x++) {
        const u = (x * cells) / size,
          i = Math.floor(u),
          f = ease(u - i),
          k = (i + 1) & wrap;
        const a = grid[row + i] * (1 - f) + grid[row + k] * f;
        const b = grid[next + i] * (1 - f) + grid[next + k] * f;
        data[y * size + x] += weight * (a * (1 - t) + b * t);
      }
    }
    total += weight;
    weight *= 0.59;
  }
  const texture = new T.DataTexture(
    Uint8Array.from(data, (x) => Math.round((x * 255) / total)),
    size,
    size,
    T.RedFormat,
  );
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.magFilter = T.LinearFilter;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}
