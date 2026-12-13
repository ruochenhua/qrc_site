import assert from 'node:assert/strict';
import { once } from 'node:events';
import { chromium } from 'playwright';
import { build } from 'esbuild';
import { Vector3 } from 'three';
import { preview } from './server.mjs';

const result = await build({ entryPoints: ['src/route.ts'], bundle: true, format: 'esm', write: false });
const { Route } = await import(
  'data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].contents).toString('base64')
);
const route = new Route(undefined, 1464583847);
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
    assert.ok(geom.attributes.position.array.every(Number.isFinite));
  }
}
assert.equal(route.x(0), initial);
assert.deepEqual(
  [0, 512, 1024, 1536, 2048].map((s) => route.region(s)),
  [0, 1, 2, 3, 0],
);
const climate = (s) => {
  const weights = new Vector3();
  route.atmosphere(s, weights);
  return weights;
};
assert.deepEqual(climate(598).toArray(), [1, 0, 0]);
assert.deepEqual(climate(1120).toArray(), [0, 1, 0]);
assert.deepEqual(climate(1720).toArray(), [0, 0, 1]);
for (const edge of [420, 932, 1444, 1956]) {
  assert.ok(climate(edge - 0.01).distanceTo(climate(edge + 0.01)) < 0.001);
}
const plan = route.events(0);
assert.deepEqual(route.events(1800), plan);
assert.equal(plan.entrance % 32, 0);
assert.ok([64, 96].includes(plan.exit - plan.entrance));
assert.ok(plan.meeting >= 1152 && plan.meeting <= 1216);
assert.ok(plan.tunnelOpen && plan.crossing);
assert.equal(plan.stationName, '晴汐站');
const plans = Array.from({ length: 12 }, (_, i) => route.events(i * 2048));
assert.equal(plans[1].stationName, '风穗站');
assert.equal(new Set(plans.map((p) => p.landmark)).size, 3);
assert.ok(plans.some((p) => !p.tunnelOpen));
assert.ok(plans.some((p) => !p.crossing));
for (const [lap, p] of plans.entries()) {
  assert.equal(p.station % 32, 0);
  assert.equal(route.region(p.station), lap % 2 === 0 ? 0 : 2);
  assert.equal(route.region(p.lake), 3);
  assert.equal(new Set(p.windmills).size, 5);
  assert.ok(p.tunnelOpen || p.crossing);
}
for (const p of plans.slice(0, 3)) {
  route.update(p.station);
  assert.ok(route.group.getObjectByName('station'));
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
route.update(598);
assert.ok(route.stacks.length > 0);
route.update(1120, 100);
assert.ok(route.group.children.some((g) => g.getObjectByName('terrain').geometry.attributes.bend));
const sails = route.group.getObjectByName('sails');
assert.ok(sails);
const angle = sails.rotation.z;
route.update(1122, 100);
assert.equal(sails.rotation.z, angle, 'Travel distance should not drive wind');
route.update(1122, 101);
assert.notEqual(sails.rotation.z, angle);
route.update(1720);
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
    entryPoints: ['src/music.ts'],
    bundle: true,
    format: 'iife',
    globalName: 'Score',
    write: false,
  });
  await studio.addScriptTag({ content: song.outputFiles[0].text });
  const tracks = await studio.evaluate(async () => {
    const rate = 16000;
    const results = [];
    for (const [region, theme] of Score.themes.entries()) {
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
  await page.waitForTimeout(350);
  assert.equal(await el('distance').innerText(), distance);
  await page.keyboard.press('Escape');
  await el('play').click();
  console.log('Sound, speed and pause passed');
  for (const name of ['车头前望', '车厢靠窗', '车侧远景', '迎面跟拍', '列车跟随']) {
    await el('camera').click();
    await el('views').getByText(name).click();
    assert.equal(await el('window').isVisible(), name === '车厢靠窗');
    assert.equal(await page.locator('#camera span').innerText(), name);
    if (name === '车厢靠窗') {
      await el('swap').click();
      assert.match(await el('swap').innerText(), /左窗/);
    }
    if (name === '车侧远景') {
      await page.keyboard.press('c');
      assert.equal(await page.locator('#camera span').innerText(), '迎面跟拍');
    }
  }
  await page.locator('.log').click();
  await page.waitForFunction((old) => document.querySelector('#distance').innerText !== old, distance);
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 375, height: 812 });
  await page.locator('[data-dialog=settings]').click();
  const mode = (name, value) => page.locator('input[name="' + name + '"][value="' + value + '"]');
  assert.ok(await mode('light', 'auto').isChecked());
  assert.ok(await mode('weather', 'auto').isChecked());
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
  assert.equal(await page.locator('#camera span').innerText(), '车头前望');
  assert.ok(await mode('light', 'night').isChecked());
  assert.ok(await mode('weather', 'rain').isChecked());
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
