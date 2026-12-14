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
import {createSouvenirs} from './src/souvenirs';
import {circuit,stations} from './src/geography';

const ride=createScene(document.querySelector('canvas'),()=>{},Math.floor(.682*2147483647));
window.dress=()=>ride.setDecor({lamp:'amber',trim:'walnut',clock:'square'});
window.plan=(lap)=>({...ride.events(lap*circuit),fieldStation:lap*circuit+stations[1].offset});
window.show=(s,v,right=false,light='day',weather='clear')=>{
  document.querySelector('#window').hidden=v!==2;
  document.querySelector('#swap').textContent=right?'← 看左窗':'看右窗 →';
  ride.setWeather(light,weather);
  const items=createSouvenirs();items.visit(s);
  ride.reset();ride.render(s,v,s/10,right,items.collected);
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
  await page.route('**/ride.js*', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: code.outputFiles[0].text }),
  );
  await page.goto('http://127.0.0.1:' + server.address().port + '/');
  await page.addStyleTag({ content: 'header,footer,#swap,.shade{display:none}' });
  await page.evaluate(async () => {
    await Promise.all(
      ['sky.png', 'brass.png', 'survey.svg'].map((file) => {
        const img = new Image();
        img.src = './assets/railway/' + file;
        return img.decode();
      }),
    );
  });
  // The first seated frame creates the cabin and starts decoding its chart.
  await page.evaluate(async () => {
    window.show(22, 2);
    const sheet = new Image();
    sheet.src = './assets/railway/survey.svg';
    await sheet.decode();
    await new Promise(requestAnimationFrame);
  });
  const itinerary = await page.evaluate(() => [0, 1, 2].map((lap) => window.plan(lap)));
  const [first, second, third] = itinerary;
  for (const [s, v] of [
    [48, 2],
    [178, 0],
    [210, 3],
    [second.fieldStation - 16, 3],
    [second.lake - 64, 0],
    [third.lake - 5, 2],
    [first.lake - 20, 2],
    [12, 0],
    [12, 1],
    [918, 0],
    [918, 1],
    [918, 4],
    [995, 1],
    [1065, 0],
    [1095, 4],
    [1815, 0],
    [740, 0],
    [1760, 0],
    [2680, 1],
    [918, 3],
    [1730, 1],
    [918, 2],
    [1760, 2],
    [2680, 0],
  ]) {
    await page.evaluate(([s, v]) => window.show(s, v), [s, v]);
    await page.screenshot({ path: directory + '/' + s + '-' + v + '.png' });
    console.log(s, v);
  }
  for (const [s, label] of [
    [224, 'station'],
    [second.lake - 10, 'observatory'],
  ]) {
    await page.evaluate((s) => window.show(s, 2, true), s);
    await page.screenshot({ path: directory + '/' + label + '-window.png' });
  }
  for (const shot of [
    [12, 0, 'dusk', 'clear'],
    [1760, 0, 'dusk', 'clear'],
    [2680, 0, 'night', 'rain'],
    [2680, 0, 'night', 'clear'],
    [2680, 1, 'night', 'clear'],
    [210, 3, 'night', 'clear'],
    [first.lake - 20, 2, 'day', 'rain'],
    [1065, 0, 'day', 'rain'],
    [178, 0, 'night', 'rain'],
    [22, 2, 'day', 'clear'],
    [2780, 2, 'night', 'rain'],
    [280, 2, 'day', 'clear'],
    [2680, 2, 'day', 'clear'],
  ]) {
    await page.evaluate(([s, v, light, weather]) => window.show(s, v, false, light, weather), shot);
    await page.screenshot({ path: directory + '/' + shot.join('-') + '.png' });
  }
  await page.evaluate(() => window.dress());
  for (const [s, light, weather] of [[22, 'day', 'clear'], [2780, 'night', 'rain']]) {
    await page.evaluate(([s, l, w]) => window.show(s, 2, false, l, w), [s, light, weather]);
    await page.screenshot({ path: directory + '/amber-' + light + '.png' });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(() => document.querySelector('canvas').width === 390);
  await page.evaluate(() => window.show(48, 2));
  await page.screenshot({ path: directory + '/mobile.png' });
  for (const s of [860, 918, 960, 1065, 1120]) {
    await page.evaluate((s) => window.show(s, 3), s);
    await page.screenshot({ path: directory + '/mobile-' + s + '-3.png' });
  }
  if (errors.length) throw new Error(errors.join('\n'));
} finally {
  await browser.close();
  server.close();
}
