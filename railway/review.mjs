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
window.show=(s,v)=>{
  document.querySelector('#window').hidden=v!==2;
  ride.reset();ride.render(s,v);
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
    [12, 0],
    [12, 1],
    [598, 0],
    [598, 1],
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
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(() => document.querySelector('canvas').width === 390);
  await page.evaluate(() => window.show(48, 2));
  await page.screenshot({ path: directory + '/mobile.png' });
  if (errors.length) throw new Error(errors.join('\n'));
} finally {
  await browser.close();
  server.close();
}
