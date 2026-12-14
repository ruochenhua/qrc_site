import { locationAt, regions, stations, stationsAround } from './geography';

// Each region owns one connected curve. Project its rail mileage onto the
// curve's arc length so the two scales meet exactly at every border.
export function createAtlas(dialog: HTMLDialogElement) {
  const paths = [...dialog.querySelectorAll<SVGPathElement>('#rail-line path')];
  const lengths = paths.map((path) => path.getTotalLength());
  const names = [...dialog.querySelectorAll<SVGTextElement>('#districts text')];
  const train = dialog.querySelector('#map-train')!;
  const current = dialog.querySelector('#map-region')!;
  const approaching = dialog.querySelector('#map-next')!;
  const description = dialog.querySelector('#chart-description')!;
  description.textContent =
    regions.map(([name]) => name).join('、') +
    '，顺时针环线。途经' +
    stations.map(({ name }) => name).join('和') +
    '。';
  names.forEach((label, i) => (label.textContent = regions[i][0]));
  dialog.querySelectorAll('#map-stations g').forEach((node, i) => {
    const { name, offset } = stations[i];
    const { region, progress } = locationAt(offset);
    const point = paths[region].getPointAtLength(lengths[region] * progress);
    node.setAttribute('transform', `translate(${point.x} ${point.y})`);
    node.querySelector('text')!.textContent = name;
  });
  let lastRegion = -1;
  let lastMetre = -1;
  return (s: number) => {
    if (Math.floor(s) === lastMetre) return;
    lastMetre = Math.floor(s);
    const { region, terrain, progress } = locationAt(s);
    const { next } = stationsAround(s);
    if (region !== lastRegion) {
      names.forEach((label, i) => label.classList.toggle('here', i === region));
      paths.forEach((path, i) => path.classList.toggle('here', i === region));
      lastRegion = region;
    }
    const path = paths[region];
    const distance = lengths[region] * progress;
    const p = path.getPointAtLength(distance);
    const a = path.getPointAtLength(Math.max(0, distance - 1));
    const b = path.getPointAtLength(Math.min(lengths[region], distance + 1));
    const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    train.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${angle})`);
    current.textContent = regions[region][0] + ' · ' + terrain;
    approaching.textContent = next.name + ' · ' + Math.ceil(next.metres - s) + ' 米';
  };
}
