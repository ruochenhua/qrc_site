import * as T from 'three';
import { random } from './shapes';

function paper(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return { ctx, texture };
}

// Make a repeatable walnut veneer once, independent of the route seed.
export function walnut() {
  const { ctx, texture } = paper(1024, 512);
  const rng = random(832);
  ctx.fillStyle = '#ecd0b5';
  ctx.fillRect(0, 0, 1024, 512);
  // Closed waves keep both ends in register. Denser fibres curl around knots.
  const fibres = new Path2D();
  for (let i = 0; i < 1650; i++) {
    const y = rng() * 512,
      v = (y * Math.PI) / 256;
    const strand = new Path2D();
    for (let x = 0; x <= 1024; x += 8) {
      const u = (x * Math.PI) / 512;
      const bend =
        14 * Math.sin(2 * u + v) +
        8 * Math.cos(u - 2 * v) +
        3 * Math.sin(4 * u + 5 * v) +
        1.1 * Math.cos(7 * u - 9 * v);
      const ring = (12 * Math.sin(3 * v)) / (1.4 + Math.cos(u + v) + 0.2 * Math.sin(2 * u));
      strand.lineTo(x, y + bend + ring + rng() * 1.1);
    }
    ctx.strokeStyle = i % 4 ? '#45180616' : '#fff7d92b';
    ctx.lineWidth = i % 13 ? 0.55 + rng() : 5;
    ctx.stroke(strand);
    if (i % 11 === 0) fibres.addPath(strand);
  }
  ctx.strokeStyle = '#70371634';
  ctx.setLineDash([7, 5, 4, 39, 20, 57]);
  ctx.lineWidth = 0.85;
  ctx.stroke(fibres);
  texture.wrapS = T.RepeatWrapping;
  texture.wrapT = T.MirroredRepeatWrapping;
  return texture;
}

// A tiny studio environment for curved brass and enamel. The pale bands
// represent the carriage windows, the darker zones the floor and woodwork.
export function cabinReflections() {
  const sides = Array.from({ length: 6 }, (_, i) => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d')!;
    const light = ctx.createLinearGradient(0, 0, 0, 128);
    light.addColorStop(0, '#422512');
    light.addColorStop(0.37, '#b67131');
    light.addColorStop(0.46, '#ffdd99');
    light.addColorStop(0.49, '#622d12');
    light.addColorStop(0.67, '#200f09');
    light.addColorStop(1, '#603a23');
    ctx.fillStyle = i === 2 ? '#e3ad60' : i === 3 ? '#422512' : light;
    ctx.fillRect(0, 0, 128, 128);
    if (i !== 2 && i !== 3) {
      ctx.fillStyle = '#fff4c7';
      for (const x of [15, 48, 81]) ctx.fillRect(x, 21, 29, 40);
      ctx.fillStyle = '#fffef0';
      ctx.fillRect(111, 18, 4, 71);
      ctx.fillStyle = '#f5a54d';
      ctx.fillRect(0, 83, 128, 3);
    }
    return c;
  });
  const cube = new T.CubeTexture(sides);
  cube.colorSpace = T.SRGBColorSpace;
  cube.needsUpdate = true;
  return cube;
}

export function dial(clock: boolean) {
  const { ctx: c, texture } = paper(384, 384);
  const gradient = c.createRadialGradient(180, 205, 80, 192, 192, 195);
  gradient.addColorStop(0, '#fff3ce');
  gradient.addColorStop(0.9, '#ead1a5');
  gradient.addColorStop(1, '#966636');
  c.fillStyle = gradient;
  c.fillRect(0, 0, 384, 384);
  c.translate(192, 192);
  c.fillStyle = '#34231c';
  c.strokeStyle = '#986d3c';
  c.lineWidth = 2;
  c.beginPath();
  c.arc(0, 0, 168, 0, Math.PI * 2);
  c.stroke();
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = 'bold 36px Georgia,serif';
  for (let i = 0; i < 60; i++) {
    if (!clock && i > 21 && i < 39) continue;
    const angle = (i * Math.PI) / 30;
    c.save();
    c.rotate(angle);
    if (!clock && i > 13 && i < 22) c.fillStyle = '#b83521';
    if (i % 5 === 0) c.fillRect(-3, -165, 6, 20);
    else c.fillRect(-1.5, -165, 3, 9);
    c.restore();
    if (clock && i % 5 === 0)
      c.fillText(String(i / 5 || 12), 120 * Math.sin(angle), -120 * Math.cos(angle));
  }
  c.font = 'bold 19px Georgia,serif';
  c.fillText(clock ? 'QRC' : 'PRESS', 0, clock ? 61 : 85);
  return texture;
}

export function chartTexture(invalidate: () => void) {
  const { ctx: c, texture } = paper(1024, 620);
  c.fillStyle = '#f4d697';
  c.fillRect(0, 0, 1024, 620);
  c.scale(1024 / 720, 620 / 436);
  const curves = [...document.querySelectorAll('#rail-line path')].map(
    (p) => new Path2D(p.getAttribute('d')!),
  );
  function ink() {
    c.strokeStyle = '#b33821';
    c.lineWidth = 5;
    for (const curve of curves) c.stroke(curve);
    c.strokeStyle = '#815734';
    c.lineWidth = 2;
    c.strokeRect(8, 8, 704, 420);
    texture.needsUpdate = true;
  }
  ink();
  const sheet = new Image();
  sheet.onload = () => {
    c.globalAlpha = 0.85;
    c.drawImage(sheet, 0, 0, 720, 436);
    c.globalAlpha = 1;
    ink();
    invalidate();
  };
  sheet.src = './assets/railway/survey.svg';
  return texture;
}

export function contactShade() {
  const { ctx, texture } = paper(128, 128);
  const falloff = ctx.createRadialGradient(64, 64, 10, 64, 64, 64);
  falloff.addColorStop(0, '#210e04ce');
  falloff.addColorStop(0.55, '#210e0475');
  falloff.addColorStop(1, '#210e0400');
  ctx.fillStyle = falloff;
  ctx.fillRect(0, 0, 128, 128);
  return new T.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false });
}
