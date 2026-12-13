import { chromium } from 'playwright';
import { build } from 'esbuild';
import { preview } from './server.mjs';
import { once } from 'node:events';
import { mkdir } from 'node:fs/promises';
const directory = process.argv[2] ?? './node_modules/.cache/railway-review';
await mkdir(directory, { recursive: true });
const code = await build({
  stdin: {
    contents: `
import {createScene} from './src/scene';

const ride=createScene(document.querySelector('canvas'),()=>{},Math.floor(.682*2147483647));
window.show=(s,v,right=false,light='day',weather='clear')=>{
  document.querySelector('#window').hidden=v!==2;
  document.querySelector('#swap').textContent=right?'← 看左窗':'看右窗 →';
  ride.setWeather(light,weather);
  ride.reset();ride.render(s,v,s/10,right);
};
`,
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
});
const server = preview();
await once(server, 'listening');
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ['--enable-unsafe-swiftshader'],
});
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 760 } });
  const errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('**/ride.js', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: code.outputFiles[0].text }),
  );
  await page.goto('http://127.0.0.1:' + server.address().port + '/');
  await page.addStyleTag({ content: 'header,footer,.shade{display:none}' });
  await page.evaluate(async () => {
    await Promise.all(
      ['sky.png', 'brass.png'].map((file) => {
        const img = new Image();
        img.src = './assets/railway/' + file;
        return img.decode();
      }),
    );
  });
  for (const [s, v] of [
    [48, 2],
    [178, 0],
    [210, 3],
    [3408, 3],
    [3650, 0],
    [5755, 2],
    [1580, 2],
    [12, 0],
    [12, 1],
    [598, 0],
    [598, 1],
    [598, 4],
    [675, 1],
    [745, 0],
    [775, 4],
    [1175, 0],
    [420, 0],
    [1120, 0],
    [1720, 1],
    [598, 3],
    [1090, 1],
    [598, 2],
    [1120, 2],
    [1720, 0],
  ]) {
    await page.evaluate(([s, v]) => window.show(s, v), [s, v]);
    await page.screenshot({ path: directory + '/' + s + '-' + v + '.png' });
    console.log(s, v);
  }
  for (const [s, label] of [
    [243, 'station'],
    [3702, 'observatory'],
  ]) {
    await page.evaluate((s) => window.show(s, 2, true), s);
    await page.screenshot({ path: directory + '/' + label + '-window.png' });
  }
  for (const shot of [
    [12, 0, 'dusk', 'clear'],
    [1720, 0, 'night', 'clear'],
    [1720, 1, 'night', 'clear'],
    [210, 3, 'night', 'clear'],
    [1580, 2, 'day', 'rain'],
    [745, 0, 'day', 'rain'],
    [178, 0, 'night', 'rain'],
  ]) {
    await page.evaluate(([s, v, light, weather]) => window.show(s, v, false, light, weather), shot);
    await page.screenshot({ path: directory + '/' + shot.join('-') + '.png' });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(() => document.querySelector('canvas').width === 390);
  await page.evaluate(() => window.show(48, 2));
  await page.screenshot({ path: directory + '/mobile.png' });
  for (const s of [540, 598, 640, 745, 800]) {
    await page.evaluate((s) => window.show(s, 3), s);
    await page.screenshot({ path: directory + '/mobile-' + s + '-3.png' });
  }
  if (errors.length) throw new Error(errors.join('\n'));
} finally {
  await browser.close();
  server.close();
}
