import assert from 'node:assert/strict';
import { once } from 'node:events';
import { chromium } from 'playwright';
import { build } from 'esbuild';
import { Group, MeshBasicMaterial, MeshPhongMaterial, Scene, Vector3 } from 'three';
import { preview } from './server.mjs';

const playback = await build({
  entryPoints: ['src/playback.ts'],
  bundle: true,
  format: 'esm',
  write: false,
});
const { frameGate, renderScale } = await import(
  'data:text/javascript;base64,' + Buffer.from(playback.outputFiles[0].contents).toString('base64')
);
for (const hz of [24, 30, 60, 90, 120, 144, 165]) {
  const draw = frameGate();
  let count = 0,
    last = 0,
    distance = 0;
  for (let i = 0; i <= hz * 10; i++) {
    const now = (i * 1000) / hz;
    if (!draw(now, true)) continue;
    count++;
    distance += (now - last) * 0.01;
    last = now;
  }
  assert.equal(count, Math.min(hz, 30) * 10 + 1);
  assert.ok(Math.abs(distance - 100) < 0.001);
  assert.ok(draw(last + 1, false));
  assert.ok(draw(last + 2, true));
  assert.ok(draw(last + 9999, true));
  assert.ok(!draw(last + 10000, true));
}
assert.equal(renderScale(390, 844, 3, true), 1);
assert.equal(renderScale(390, 844, 3, false), 1.6);
assert.ok(renderScale(3840, 2160, 2, true) ** 2 * 3840 * 2160 <= 1280001);
console.log('Economy frame pacing and resolution budgets passed');

const result = await build({
  stdin: {
    contents: `
      export * from './src/route';
      export * from './src/geography';
      export {createSouvenirs} from './src/souvenirs';
      export {cabinMotion} from './src/cabinMotion';
      export {carFootprints} from './src/sunlight';
      export {cloudTexture} from './src/clouds';
      export {train, repaint} from './src/train';
      export {cabinLights} from './src/cabinLight';
      export {lane} from './src/encounters';
    `,
    resolveDir: process.cwd(),
  },
  bundle: true,
  format: 'esm',
  write: false,
});
const {
  cloudTexture, train, repaint, carFootprints, createSouvenirs, cabinMotion, cabinLights, Route, span, circuit, locationAt,
  fields, origin, lane, stations, stationsAround,
} = await import(
  'data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].contents).toString('base64')
);
{
  const { update, uniforms } = carFootprints();
  const cars = train(), express = train('#a93428').reverse();
  cars[1].group.position.set(3, 0, -8);
  cars[1].group.rotation.y = Math.PI / 2;
  update(cars, express);
  assert.equal(uniforms.carCount.value, 6);
  const pose = uniforms.carPose.value[1];
  assert.deepEqual([pose.x, pose.y, pose.w], [3, -8, 1]);
  assert.ok(Math.abs(pose.z) < 1e-6);
  express.forEach(({group}) => (group.visible = false));
  update(cars, express);
  assert.equal(uniforms.carCount.value, 3);
  for (const paint of ['jade', 'blue', 'wine']) {
    repaint(cars, paint);
    for (const {group} of cars) group.traverse((part) => {
      if (!part.isMesh) return;
      const {position, finish} = part.geometry.attributes;
      assert.equal(position.count, finish.count);
      assert.ok(finish.array.every((v) => v >= 1 && v <= 5));
    });
    const coach = cars[0].body.geometry.attributes.finish.array;
    for (const value of [3, 4, 5]) assert.ok(coach.includes(value));
  }
  console.log('Train finishes, curved rail footprints and passing train removal passed');
}
{
  const room = new Scene();
  const lamp = new Group();
  room.add(lamp);
  const lights = cabinLights(room, lamp, {
    metal: new MeshPhongMaterial(),
    enamel: new MeshPhongMaterial(),
    luminous: new MeshBasicMaterial(),
  });
  const clear = new Vector3();
  const day = lights.update(1.78, clear, 0, true, false);
  const sun = room.children.find((item) => item.isDirectionalLight && item.castShadow);
  assert.ok(sun.shadow.needsUpdate);
  sun.shadow.needsUpdate = false;
  const sunlight = sun.intensity;
  lights.update(1.78, new Vector3(0, 0, 1), 0, true, false);
  assert.ok(sun.intensity < sunlight);
  const night = new Vector3(0, 1, 0);
  assert.ok(lights.update(1.78, night, 0, true, false) > day);
  assert.equal(lights.update(1.78, night, 0, false, false), 0);
  assert.ok(lamp.children.filter((item) => item.isLight).every((item) => item.intensity === 0));
  assert.ok(lights.update(1.78, clear, 1, true, false) > day);
  assert.equal(sun.intensity, 0);
  assert.equal(sun.shadow.needsUpdate, false);
  lights.update(0.48, clear, 0, true, true);
  assert.equal(sun.castShadow, false);
  lights.update(0.48, clear, 0, true, false);
  assert.ok(sun.castShadow && sun.shadow.needsUpdate);
  console.log('Cabin daylight, lamp power and shadow caching passed');
}
{
  const saved = new Map();
  let writes = 0;
  const storage = {
    getItem: (key) => saved.get(key),
    setItem(key, value) {
      saved.set(key, value);
      writes++;
    },
  };
  const items = createSouvenirs(storage);
  assert.equal(items.visit(stations[0].offset - 0.01), false);
  assert.equal(items.visit(stations[0].offset), true);
  assert.equal(items.visit(stations[0].offset), false);
  assert.deepEqual([...items.collected], ['lighthouse']);
  const nextRide = createSouvenirs(storage);
  assert.equal(nextRide.visit(0), false);
  assert.deepEqual([...nextRide.collected], ['lighthouse']);
  assert.equal(nextRide.visit(stations[1].offset + 0.02), true);
  assert.deepEqual([...nextRide.collected], ['lighthouse', 'mill']);
  assert.equal(nextRide.visit(circuit * 3), false);
  assert.equal(writes, 2);
  const denied = () => { throw new Error('Storage unavailable'); };
  const temporary = createSouvenirs({ getItem: denied, setItem: denied });
  assert.equal(temporary.visit(circuit), true);
  assert.equal(temporary.collected.size, 2);
  console.log('Station souvenirs, repeat visits, storage and session fallback passed');
}
{
  const room = new Scene(), frame = new Group(), cup = new Group();
  const media = { matches: false };
  globalThis.matchMedia = () => media;
  const props = cabinMotion(room, frame, cup, {
    metal: new MeshPhongMaterial(),
    enamel: new MeshPhongMaterial(),
    matte: new MeshPhongMaterial(),
  });
  delete globalThis.matchMedia;
  const items = createSouvenirs();
  function sample(metres, time) {
    items.visit(metres);
    props.update(1.78, metres, time, 0.5, items.collected);
    return [
      ...room.children.filter((m) => m.visible).map((m) => m.rotation.z),
      ...frame.children[0].morphTargetInfluences,
      cup.children[0].material.uniforms.clock.value,
    ];
  }
  const start = sample(0, 0);
  const moving = sample(10, 1);
  assert.notDeepEqual(start, moving);
  assert.deepEqual(moving, sample(10, 1), 'Paused camera redraw must preserve the pose');
  assert.equal(sample(224, 22.4).length, start.length + 1);
  assert.equal(sample(1984, 198.4).length, start.length + 2);
  media.matches = true;
  assert.deepEqual(sample(2100, 210), sample(2200, 220));
  console.log('Cabin motion, station charms, pause and reduced motion passed');
}
const route = new Route(undefined, 1464583847);
{
  const a = cloudTexture(), b = cloudTexture();
  const { width, height, data } = a.image;
  assert.equal(data.length, width * height);
  assert.deepEqual(data, b.image.data);
  // A wrapped edge should be as smooth as any interior grid line.
  let seam = 0, interior = 0;
  for (let y = 0; y < height; y++) {
    const row = width * y;
    seam += Math.abs(data[row] - data[row + width - 1]);
    for (let x = 1; x < width; x++) interior += Math.abs(data[row + x] - data[row + x - 1]);
  }
  assert.ok(interior > 0 && seam < (2 * interior) / (width - 1));
  a.dispose();
  b.dispose();
  console.log('Repeatable cloud density and wrapped seam passed');
}
const sky = await build({ entryPoints: ['src/weather.ts'], bundle: true, format: 'esm', write: false });
const { conditions } = await import(
  'data:text/javascript;base64,' + Buffer.from(sky.outputFiles[0].contents).toString('base64')
);
function forecast(time, light = 'auto', weather = 'auto') {
  return conditions(new Vector3(), time, route.seed, light, weather);
}
assert.deepEqual(forecast(0).toArray(), [0, 0, 0]);
assert.deepEqual(forecast(140, 'auto', 'clear').toArray(), [1, 0, 0]);
assert.deepEqual(forecast(220, 'auto', 'clear').toArray(), [0, 1, 0]);
assert.deepEqual(forecast(360, 'auto', 'clear').toArray(), [0, 0, 0]);
assert.deepEqual(forecast(220, 'day', 'rain').toArray(), [0, 0, 1]);
assert.deepEqual(forecast(0, 'night', 'rain').toArray(), [0, 1, 1]);
let showers = 0;
for (let second = 1; second <= 267 * 6; second++) {
  const previous = forecast(second - 1);
  const now = forecast(second);
  assert.ok(now.x >= 0 && now.y >= 0 && now.x + now.y <= 1);
  assert.ok(now.z >= 0 && now.z <= 1 && now.distanceTo(previous) < 0.13);
  if (now.z === 1 && previous.z < 1) showers++;
}
assert.equal(showers, 6);
console.log('Daylight cycle, showers and independent overrides passed');
for (let s = 0; s < 5000; s += 2) {
  const next = route.nextCar(s);
  const spacing = Math.hypot(next - s, route.x(next) - route.x(s));
  assert.ok(Math.abs(spacing - 8.75) < 0.001, 'Coach separation on curves');
}
const initial = route.x(0);
for (const s of [0, 32, 419, 468, 942, 1480, 1820, 2030, 2090, 8000, 1000000, 0]) {
  route.update(s);
  assert.equal(route.group.children.length, 13);
  assert.ok(Math.abs(route.x(s - 0.01) - route.x(s + 0.01)) < 0.02);
  for (const group of route.group.children) {
    const geom = group.getObjectByName('terrain').geometry;
    assert.equal(geom.attributes.position.count, geom.attributes.color.count);
    const ground = geom.getAttribute('ground');
    assert.equal(ground.count, geom.attributes.position.count);
    assert.ok(ground.array.includes(1) && ground.array.includes(2), 'Soil and ballast are marked');
    assert.ok(geom.attributes.position.array.every(Number.isFinite));
  }
}
assert.equal(route.x(0), initial);
assert.deepEqual(
  [0, span, 2 * span, 3 * span, circuit].map((s) => route.region(s)),
  [0, 1, 2, 3, 0],
);
const climate = (s) => {
  const weights = new Vector3();
  route.atmosphere(s, weights);
  return weights;
};
assert.deepEqual(climate(918).toArray(), [1, 0, 0]);
assert.deepEqual(climate(1760).toArray(), [0, 1, 0]);
assert.deepEqual(climate(2680).toArray(), [0, 0, 1]);
for (const edge of [span - origin, 2 * span - origin, 3 * span - origin, circuit - origin]) {
  assert.ok(climate(edge - 0.01).distanceTo(climate(edge + 0.01)) < 0.001);
}
assert.equal(span, 832);
assert.equal(locationAt(440).terrain, '林丘');
assert.equal(locationAt(fields + 520).terrain, '林丘');
assert.equal(locationAt(0).terrain, '海崖');
assert.equal(locationAt(fields).terrain, '麦田');
for (let i = 1; i <= 8; i++) {
  const border = i * span - origin;
  const point = locationAt(border);
  assert.equal(point.region, i % 4);
  assert.equal(point.progress, 0);
  assert.ok(locationAt(border - 0.1).progress > 0.99);
}
const plan = route.events(0);
assert.deepEqual(route.events(1800), plan);
assert.equal(plan.entrance % 32, 0);
assert.ok([64, 96].includes(plan.exit - plan.entrance));
assert.ok(plan.meeting >= fields + 128 && plan.meeting <= fields + 192);
assert.ok(plan.tunnelOpen && plan.crossing);
assert.deepEqual(stations.map(({ name }) => name), ['晴汐站', '风穗站']);
assert.ok(stationsAround(0).previous.metres < 0);
assert.equal(stationsAround(0).next.name, '晴汐站');
for (const seed of [0, 33, 1464583847]) {
  const line = new Route(undefined, seed);
  for (const lap of [0, 1, 10]) {
    for (const [index, stop] of stations.entries()) {
      const s = lap * circuit + stop.offset;
      const arrival = { name: stop.name, metres: s };
      assert.equal(s % 32, 0);
      assert.equal(line.region(s), index * 2);
      assert.deepEqual(stationsAround(s - 0.01).next, arrival);
      assert.deepEqual(stationsAround(s - 32).nearest, arrival);
      assert.deepEqual(stationsAround(s).previous, arrival);
      assert.deepEqual(stationsAround(s + 32).nearest, arrival);
      const next = stationsAround(s).next;
      assert.equal(next.name, stations[1 - index].name);
      assert.equal(next.metres, (lap + index) * circuit + stations[1 - index].offset);
      line.update(s);
      assert.ok(line.group.getObjectByName('station'));
    }
    assert.deepEqual(stationsAround((lap + 1) * circuit - .01), stationsAround((lap + 1) * circuit));
  }
}
console.log('Fixed station geometry and mileage across seeds, stations and laps passed');
const plans = Array.from({ length: 12 }, (_, i) => route.events(i * circuit));
assert.equal(new Set(plans.map((p) => p.landmark)).size, 3);
assert.ok(plans.some((p) => !p.tunnelOpen));
assert.ok(plans.some((p) => !p.crossing));
for (const p of plans) {
  assert.equal(route.region(p.entrance), 1);
  assert.equal(route.region(p.exit), 1);
  assert.equal(route.region(p.meeting), 2);
  assert.equal(lane(p.meeting), -6.4);
  assert.ok(p.windmills.every((i) => route.region(i * 32 + 16) === 2));
  assert.equal(route.region(p.lake), 3);
  assert.equal(new Set(p.windmills).size, 5);
  assert.ok(p.tunnelOpen || p.crossing);
}
for (const p of plans.slice(0, 3)) {
  route.update(p.lake);
  assert.equal(Boolean(route.group.getObjectByName('observatory')), p.landmark === 0);
  assert.equal(Boolean(route.group.getObjectByName('aqueduct')), p.landmark === 1);
  if (p.landmark === 0) {
    const orbit = route.group.getObjectByName('orbits');
    const old = orbit.rotation.y;
    route.update(p.lake, 425);
    assert.notEqual(orbit.rotation.y, old);
  }
}
assert.deepEqual(route.events(0), plan, 'Itinerary is stable when revisiting a dropped block');
route.update(918);
assert.ok(route.stacks.length > 0);
route.update(1760, 100);
assert.ok(route.group.children.some((g) => g.getObjectByName('terrain').geometry.attributes.bend));
const sails = route.group.getObjectByName('sails');
assert.ok(sails);
const angle = sails.rotation.z;
route.update(1762, 100);
assert.equal(sails.rotation.z, angle, 'Travel distance should not drive wind');
route.update(1762, 101);
assert.notEqual(sails.rotation.z, angle);
route.update(2680);
assert.equal(route.group.getObjectByName('sails'), undefined);
console.log('Track continuity, region transitions, moving windmills and geometry recycling passed');

const server = preview();
await once(server, 'listening');
const url = 'http://127.0.0.1:' + server.address().port + '/';
let browser;
try {
  for (const removed of [
    'firework-master/',
    'cybertravel/',
    'cyber-money-tree/',
    'dev-blog/',
    'assets/world/home.css',
  ]) {
    assert.equal((await fetch(url + removed)).status, 404);
  }
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ['--enable-unsafe-swiftshader'],
  });
  // Render each loop offline, including the return to its first bar.
  const studio = await browser.newPage();
  const song = await build({
    stdin: {
      contents: "export * from './src/music';export { Rain } from './src/rain';",
      resolveDir: process.cwd(),
    },
    bundle: true,
    format: 'iife',
    globalName: 'Score',
    write: false,
  });
  await studio.addScriptTag({ content: song.outputFiles[0].text });
  const rainStats = await studio.evaluate(async () => {
    const rate = 16000;
    const ctx = new OfflineAudioContext(2, rate * 10, rate);
    const rain = new Score.Rain(ctx, ctx.destination);
    rain.set(1, -1, 0);
    rain.set(1, 1, 4);
    rain.set(0, 0, 8);
    const rendered = await ctx.startRendering();
    return [0, 1].map((ch) => {
      const data = rendered.getChannelData(ch);
      const rms = (a, b) =>
        Math.sqrt(
          data.subarray(a * rate, b * rate).reduce((sum, x) => sum + x * x, 0) / ((b - a) * rate),
        );
      return [rms(1, 4), rms(5, 8), rms(9, 10)];
    });
  });
  for (const [left, right, dry] of rainStats) assert.ok(left > 0.003 && right > 0.003 && dry < 0.001);
  console.log('Window rain and fade to dry passed');
  const tracks = await studio.evaluate(async () => {
    const rate = 16000;
    const results = [];
    for (const [region, theme] of Score.themes.entries()) {
      if (theme.bars.some((bar) => !bar.chord || bar.notes.length !== theme.bars[0].notes.length))
        throw Error(theme.title);
      const seconds = Math.ceil(theme.bars.length * theme.seconds) + 2;
      const ctx = new OfflineAudioContext(2, rate * seconds, rate);
      const music = new Score.TravelMusic(ctx, ctx.destination);
      music.setRegion(region);
      music.scheduleThrough(seconds);
      const audio = await ctx.startRendering();
      const peaks = [0, 1].flatMap((ch) => {
        const channel = audio.getChannelData(ch);
        return Array.from({ length: seconds }, (_, i) =>
          channel.subarray(i * rate, (i + 1) * rate).reduce((peak, v) => Math.max(peak, Math.abs(v)), 0),
        );
      });
      results.push([theme.title, Math.min(...peaks), Math.max(...peaks), theme.bars[0].notes]);
    }
    return results;
  });
  assert.equal(new Set(tracks.map((t) => t[3])).size, 4);
  for (const [title, min, max] of tracks)
    assert.ok(min > 0.002 && max < 1, title + ' loop peaks ' + min + ' to ' + max);
  const reprise = await studio.evaluate(async () => {
    const ctx = new OfflineAudioContext(1, 8 * 16000, 16000);
    const music = new Score.TravelMusic(ctx, ctx.destination);
    const bars = [];
    music.playBar = (region, bar) => bars.push([region, bar]);
    music.scheduleThrough(3);
    music.setRegion(1);
    music.scheduleThrough(6);
    music.setRegion(0);
    music.scheduleThrough(8);
    return bars;
  });
  assert.deepEqual(reprise, [
    [0, 0],
    [0, 1],
    [1, 0],
    [0, 2],
  ]);
  await studio.close();
  console.log('All four music loops passed');
  const page = await browser.newPage({ viewport: { width: 1024, height: 640 }, deviceScaleFactor: 0.5 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.setDefaultTimeout(45000);
  await page.goto(url);
  const el = (id) => page.locator('#' + id);
  await page.waitForFunction(() => document.querySelector('canvas').width > 300);
  assert.ok(await el('error').isHidden(), errors.join('\n') || 'WebGL fallback is visible');
  assert.equal(await el('music').getAttribute('aria-pressed'), 'false');
  await el('music').click();
  assert.equal(await el('music').getAttribute('aria-pressed'), 'true');
  assert.equal(await el('sound').getAttribute('aria-label'), '开启环境音');
  await el('sound').click();
  await page.keyboard.press('b');
  assert.equal(await el('music').getAttribute('aria-pressed'), 'false');
  assert.equal(await el('sound').getAttribute('aria-label'), '关闭环境音');
  await el('play').click();
  await el('speed').click();
  assert.equal(await el('speed').innerText(), '1.5×');
  await page.locator('.log').click();
  const distance = await el('distance').innerText();
  assert.equal(
    await page.locator('#line span[aria-current=location]').innerText(),
    await el('region').innerText(),
  );
  await page.waitForTimeout(350);
  assert.equal(await el('distance').innerText(), distance);
  await page.keyboard.press('Escape');
  await page.keyboard.press('g');
  assert.ok(await el('atlas').isVisible());
  assert.equal(await page.locator('#districts .here').textContent(), await el('region').innerText());
  assert.match(await el('map-next').innerText(), /晴汐站/);
  const marker = await el('map-train').getAttribute('transform');
  await page.waitForTimeout(250);
  assert.equal(await el('map-train').getAttribute('transform'), marker);
  await page.keyboard.press('Escape');
  console.log('Sound, speed, map and pause passed');
  // Switch views while paused to exercise redraws without advancing the journey.
  for (const name of ['车头前望', '车厢靠窗', '车侧远景', '迎面跟拍', '列车跟随']) {
    await el('camera').click();
    await el('views').getByText(name).click();
    assert.equal(await el('window').isVisible(), name === '车厢靠窗');
    assert.equal(await page.locator('#camera span').innerText(), name);
    if (name === '车厢靠窗') {
      // At the 1024 × 640 seated framing, pick the props in 3D while paused.
      for (const [x, y, dialog] of [[365, 503, 'atlas'], [710, 477, 'journal'], [87, 173, 'journal']]) {
        await page.mouse.click(x, y);
        await el(dialog).waitFor({ state: 'visible' });
        await page.keyboard.press('Escape');
        assert.equal(await el('play').getAttribute('aria-label'), '继续行驶');
      }
      await el('swap').click();
      assert.match(await el('swap').innerText(), /左窗/);
    }
    if (name === '车侧远景') {
      await page.keyboard.press('c');
      assert.equal(await page.locator('#camera span').innerText(), '迎面跟拍');
    }
  }
  await el('play').click();
  await page.locator('[data-dialog=atlas]').click();
  await page.waitForFunction((old) => document.querySelector('#map-train').getAttribute('transform') !== old, marker);
  await page.getByLabel('关闭地图').click();
  await page.locator('.log').click();
  await page.waitForFunction((old) => document.querySelector('#distance').innerText !== old, distance);
  await page.keyboard.press('Escape');
  await el('play').click();
  await page.setViewportSize({ width: 375, height: 812 });
  await page.locator('[data-dialog=atlas]').click();
  assert.ok(await el('atlas').evaluate((d) => d.scrollWidth <= d.clientWidth));
  await page.keyboard.press('Escape');
  await page.locator('[data-dialog=settings]').click();
  assert.ok(!(await el('economy').isChecked()));
  await el('economy').check();
  const mode = (name, value) => page.locator('input[name="' + name + '"][value="' + value + '"]');
  assert.ok(await mode('light', 'auto').isChecked());
  assert.ok(await mode('weather', 'auto').isChecked());
  assert.ok(await mode('paint', 'jade').isChecked());
  await mode('paint', 'blue').check();
  await page.locator('.decor summary').click();
  for (const [kind, current, next] of [
    ['lamp', 'green', 'amber'],
    ['trim', 'lacquer', 'walnut'],
    ['clock', 'round', 'square'],
  ]) {
    assert.ok(await mode(kind, current).isChecked());
    await mode(kind, next).check();
  }
  assert.ok(await el('settings').evaluate((d) => d.scrollWidth <= d.clientWidth));
  await el('inspect-cabin').click();
  assert.equal(await page.locator('#camera span').innerText(), '车厢靠窗');
  await page.locator('[data-dialog=settings]').click();
  await page.locator('.decor summary').click();
  assert.equal(await el('window').getAttribute('data-paint'), 'blue');
  await mode('light', 'night').check();
  await mode('weather', 'rain').check();
  assert.ok(await el('settings').evaluate((d) => d.scrollWidth <= d.clientWidth));
  await el('volume').press('ArrowRight');
  await el('music-volume').press('ArrowRight');
  assert.equal(await el('music').getAttribute('aria-pressed'), 'true');
  await el('music-volume').press('Home');
  assert.equal(await el('music').getAttribute('aria-pressed'), 'false');
  await page.locator('.reset').click();
  const box = await page.locator('nav').boundingBox();
  assert.ok(box.x >= 0 && box.x + box.width <= 375);
  await page.setViewportSize({ width: 320, height: 640 });
  const compact = await page.locator('nav').boundingBox();
  assert.ok(compact.x >= 0 && compact.x + compact.width <= 320);
  await page.keyboard.press('c');
  await page.reload();
  await page.waitForFunction(() => document.querySelector('canvas').width !== 300);
  assert.equal(await el('speed').innerText(), '1.5×');
  assert.ok(await el('economy').isChecked());
  assert.equal(await page.locator('#camera span').innerText(), '车头前望');
  assert.ok(await mode('light', 'night').isChecked());
  assert.ok(await mode('weather', 'rain').isChecked());
  assert.ok(await mode('paint', 'blue').isChecked());
  assert.ok(await mode('lamp', 'amber').isChecked());
  assert.ok(await mode('trim', 'walnut').isChecked());
  assert.ok(await mode('clock', 'square').isChecked());
  assert.equal(await el('volume').inputValue(), '27');
  assert.equal(await el('music-volume').inputValue(), '0');
  assert.equal(await el('sound').getAttribute('aria-label'), '开启环境音');
  assert.equal(await el('music').getAttribute('aria-pressed'), 'false');
  assert.deepEqual(errors, []);
  console.log(
    'Desktop, mobile, sound controls, journal, motion and settings persistence and five cameras passed',
  );
} finally {
  await browser?.close();
  server.close();
}
