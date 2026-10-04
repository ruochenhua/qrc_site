import { expect, test } from '@playwright/test';

test('mounts the Phaser canvas without hiding static project links', async ({ page }) => {
  await page.goto('/test/fixtures/world-host.html');

  await expect(page.locator('#world-host')).toHaveAttribute('data-world-ready', 'true');
  await expect(page.locator('canvas')).toBeVisible();
  await expect(page.getByRole('status')).toHaveText('场景已载入');
  await expect(page.getByRole('link', { name: 'CyberTravel' })).toBeVisible();
  await expect(page.locator('#world-host')).toHaveAttribute('data-anchor-count', '5');
});

test('moves with normalized keyboard input and does not pass through the fountain rim', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/test/fixtures/world-host.html');
  const host = page.locator('#world-host');
  await expect(host).toHaveAttribute('data-world-ready', 'true');
  const startX = Number(await host.getAttribute('data-player-x'));
  const startY = Number(await host.getAttribute('data-player-y'));
  const idleFrame = await host.getAttribute('data-player-frame');

  await page.locator('canvas').click();
  await page.keyboard.down('s');
  await expect.poll(() => host.getAttribute('data-player-frame')).not.toBe(idleFrame);
  await page.waitForTimeout(800);
  await page.keyboard.up('s');
  const blockedY = Number(await host.getAttribute('data-player-y'));
  expect(blockedY).toBeGreaterThan(startY);
  expect(blockedY).toBeLessThan(280);

  await page.keyboard.down('a');
  await page.waitForTimeout(350);
  await page.keyboard.up('a');
  await expect(host).toHaveAttribute('data-player-facing', 'left');
  expect(Number(await host.getAttribute('data-player-x'))).toBeLessThan(startX);

  await page.keyboard.down('ArrowUp');
  await page.waitForTimeout(120);
  await page.keyboard.up('ArrowUp');
  await expect(host).toHaveAttribute('data-player-facing', 'up');
});

test('clicking a project object emits exactly one selection event', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/test/fixtures/world-host.html');
  const host = page.locator('#world-host');
  await expect(host).toHaveAttribute('data-world-ready', 'true');
  await page.waitForTimeout(600);
  const bounds = await host.boundingBox();
  if (!bounds) throw new Error('World host has no layout box.');
  const scale = bounds.width / 640;
  const scrollX = Number(await host.getAttribute('data-camera-x'));
  const scrollY = Number(await host.getAttribute('data-camera-y'));
  await page.mouse.click(bounds.x + (195 - scrollX) * scale, bounds.y + (168 - scrollY) * scale);
  await expect(host).toHaveAttribute('data-selected-id', 'cybertravel');
  await expect(host).toHaveAttribute('data-select-source', 'pointer');
  await expect(host).toHaveAttribute('data-select-count', '1');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading', { name: 'CyberTravel' })).toBeVisible();
  await expect(dialog.getByRole('link', { name: '试玩项目' })).toHaveAttribute('href', '/cybertravel/index.html');
  await dialog.getByRole('button', { name: '关闭项目介绍' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.locator('canvas')).toBeFocused();
});

test('hovering a project shows its introduction in a crisp card and clears on exit', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/test/fixtures/world-host.html');
  const host = page.locator('#world-host');
  await expect(host).toHaveAttribute('data-world-ready', 'true');
  const bounds = await host.boundingBox();
  if (!bounds) throw new Error('World host has no layout box.');
  const scale = bounds.width / 640;
  const scrollX = Number(await host.getAttribute('data-camera-x'));
  const scrollY = Number(await host.getAttribute('data-camera-y'));

  await page.mouse.move(bounds.x + (195 - scrollX) * scale, bounds.y + (168 - scrollY) * scale);

  const card = page.getByRole('tooltip');
  await expect(host).toHaveAttribute('data-hovered-project', 'cybertravel');
  await expect(card).toBeVisible();
  await expect(card).toContainText('CyberTravel');
  await expect(card).toContainText('在川藏线上当骑行网红，看看能走多远。');
  await expect(card).toContainText('点击查看详情');
  expect(await card.evaluate((element) => getComputedStyle(element).fontSize)).toBe('14px');
  expect(await card.evaluate((element) => getComputedStyle(element).fontFamily)).not.toContain('monospace');

  await page.mouse.move(bounds.x + 350 * scale, bounds.y + 300 * scale);
  await expect(host).toHaveAttribute('data-hovered-project', '');
  await expect(card).toBeHidden();
});

test('shows a panel-only planned project without a broken play link', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/test/fixtures/world-host.html');
  const host = page.locator('#world-host');
  await expect(host).toHaveAttribute('data-world-ready', 'true');
  const bounds = await host.boundingBox();
  if (!bounds) throw new Error('World host has no layout box.');
  const scale = bounds.width / 640;
  const scrollX = Number(await host.getAttribute('data-camera-x'));
  const scrollY = Number(await host.getAttribute('data-camera-y'));
  await page.mouse.click(bounds.x + (648 - scrollX) * scale, bounds.y + (392 - scrollY) * scale);
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: '王土之下' })).toBeVisible();
  await expect(dialog.getByText('制作中')).toBeVisible();
  await expect(dialog.getByRole('link')).toHaveCount(0);
});

test('loads the firework activity only after its preview button is activated', async ({ page }) => {
  const activityRequests = [];
  page.on('request', (request) => {
    if (request.url().includes('mini-fireworks')) activityRequests.push(request.url());
  });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/test/fixtures/world-host.html');
  const host = page.locator('#world-host');
  await expect(host).toHaveAttribute('data-world-ready', 'true');
  expect(activityRequests).toEqual([]);
  const bounds = await host.boundingBox();
  if (!bounds) throw new Error('World host has no layout box.');
  const scale = bounds.width / 640;
  const scrollX = Number(await host.getAttribute('data-camera-x'));
  const scrollY = Number(await host.getAttribute('data-camera-y'));
  await page.mouse.click(bounds.x + (648 - scrollX) * scale, bounds.y + (172 - scrollY) * scale);
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: '烟花大师' })).toBeVisible();
  expect(activityRequests).toEqual([]);
  await dialog.getByRole('button', { name: '试放一枚烟花' }).click();
  await expect(dialog.getByRole('heading', { name: '烟花试放' })).toBeVisible();
  await expect.poll(() => activityRequests.length).toBeGreaterThan(0);
  await dialog.getByRole('button', { name: '点亮一枚' }).click();
  await expect(dialog.getByRole('status')).toHaveText('烟花升空，在夜色里绽开。');
  await dialog.getByRole('button', { name: '返回项目介绍' }).click();
  await expect(dialog.getByRole('heading', { name: '烟花大师' })).toBeVisible();
});

test('E interacts with a nearby place and form focus does not move the player', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/test/fixtures/world-host.html');
  const host = page.locator('#world-host');
  await expect(host).toHaveAttribute('data-world-ready', 'true');
  await page.locator('canvas').click();
  await page.keyboard.down('a');
  await page.waitForTimeout(2300);
  await page.keyboard.up('a');
  await expect(host).toHaveAttribute('data-nearby-id', 'cybertravel');
  await page.keyboard.down('e');
  await page.waitForTimeout(80);
  await page.keyboard.up('e');
  await expect(host).toHaveAttribute('data-selected-id', 'cybertravel');
  await expect(host).toHaveAttribute('data-select-source', 'keyboard');
  await page.keyboard.down('Enter');
  await page.waitForTimeout(80);
  await page.keyboard.up('Enter');
  await expect(host).toHaveAttribute('data-select-count', '2');
  await page.keyboard.down('Escape');
  await page.waitForTimeout(80);
  await page.keyboard.up('Escape');
  await expect(host).toHaveAttribute('data-close-count', '1');

  const xBeforeTyping = await host.getAttribute('data-player-x');
  const note = page.getByRole('textbox', { name: '文本输入焦点测试' });
  await note.focus();
  await page.keyboard.down('d');
  await page.waitForTimeout(240);
  await page.keyboard.up('d');
  await expect(note).toHaveValue('d');
  await expect(host).toHaveAttribute('data-player-x', xBeforeTyping);
});

test('touching a project object uses the same pointer interaction path', async ({ browser }) => {
  const context = await browser.newContext({
    hasTouch: true,
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/test/fixtures/world-host.html');
  const host = page.locator('#world-host');
  await expect(host).toHaveAttribute('data-world-ready', 'true');
  const bounds = await host.boundingBox();
  if (!bounds) throw new Error('World host has no layout box.');
  const scale = bounds.width / 640;
  const scrollX = Number(await host.getAttribute('data-camera-x'));
  const scrollY = Number(await host.getAttribute('data-camera-y'));
  await page.touchscreen.tap(bounds.x + (128 - scrollX) * scale, bounds.y + (168 - scrollY) * scale);
  await expect(host).toHaveAttribute('data-selected-id', 'cybertravel');
  await expect(host).toHaveAttribute('data-select-source', 'pointer');
  await expect(host).toHaveAttribute('data-select-count', '1');
  await context.close();
});

test('reduced-motion preference is detected and the mobile viewport retains the static entry', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/test/fixtures/world-host.html');

  await expect(page.locator('#world-host')).toHaveAttribute('data-world-ready', 'true');
  await expect(page.locator('#world-host')).toHaveAttribute('data-reduced-motion', 'true');
  await expect(page.getByRole('link', { name: 'CyberTravel' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('background music player supports fixed tracks, shuffle, volume, mute, and dialog focus', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = function () {
      this.dispatchEvent(new Event('playing'));
      return Promise.resolve();
    };
  });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/test/fixtures/world-host.html');
  const host = page.locator('#world-host');
  await expect(host).toHaveAttribute('data-world-ready', 'true');

  const launcher = page.getByRole('button', { name: /打开背景音乐列表/ });
  await launcher.click();
  const dialog = page.getByRole('dialog', { name: '挑一段旅途配乐' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('group', { name: '选择固定曲目' }).getByRole('button')).toHaveCount(3);
  const currentTrack = dialog.locator('.qrc-music-player__track.is-selected');
  const chosenTrackId = await currentTrack.getAttribute('data-track-id');
  await currentTrack.click();
  await expect(host).toHaveAttribute('data-music-mode', 'fixed');
  await expect(host).toHaveAttribute('data-music-track', chosenTrackId);
  await dialog.getByRole('button', { name: '暂停背景音乐' }).click();
  await expect(host).toHaveAttribute('data-music-state', 'paused');
  await dialog.getByRole('button', { name: '播放背景音乐' }).click();
  await expect(host).toHaveAttribute('data-music-state', 'playing');

  await dialog.locator('input[type="range"]').evaluate((input) => {
    input.value = '0.6';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await expect(dialog.locator('.qrc-music-player__volume-value')).toHaveText('60%');
  await dialog.getByRole('button', { name: '静音' }).click();
  await expect(host).toHaveAttribute('data-music-muted', 'true');

  const previousTrack = await host.getAttribute('data-music-track');
  await dialog.getByRole('button', { name: '开启随机' }).click();
  await expect(host).toHaveAttribute('data-music-mode', 'shuffle');
  await expect.poll(() => host.getAttribute('data-music-track')).not.toBe(previousTrack);
  const beforeNext = await host.getAttribute('data-music-track');
  await dialog.getByRole('button', { name: '随机换一首曲目' }).click();
  await expect.poll(() => host.getAttribute('data-music-track')).not.toBe(beforeNext);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(launcher).toBeFocused();
  await expect(host).not.toHaveAttribute('data-select-count', '1');

  const xBeforeMovingFromLauncher = Number(await host.getAttribute('data-player-x'));
  await page.keyboard.down('d');
  await page.waitForTimeout(180);
  await page.keyboard.up('d');
  expect(Number(await host.getAttribute('data-player-x'))).toBeGreaterThan(xBeforeMovingFromLauncher);
});

test('music playback rejection leaves a clear retry path and player markup is mounted once', async ({ page }) => {
  await page.addInitScript(() => {
    window.__qrcMusicRejectNext = true;
    HTMLMediaElement.prototype.play = function () {
      if (window.__qrcMusicRejectNext) {
        window.__qrcMusicRejectNext = false;
        return Promise.reject(new Error('browser blocked playback'));
      }
      this.dispatchEvent(new Event('playing'));
      return Promise.resolve();
    };
  });
  await page.goto('/test/fixtures/world-host.html');
  const host = page.locator('#world-host');
  await expect(host).toHaveAttribute('data-world-ready', 'true');
  await expect(host).toHaveAttribute('data-music-state', 'blocked');
  await page.getByRole('button', { name: /打开背景音乐列表/ }).click();
  const dialog = page.getByRole('dialog', { name: '挑一段旅途配乐' });
  await expect(dialog.locator('.qrc-music-player__status')).toContainText('再点一次播放');
  await dialog.getByRole('button', { name: '播放背景音乐' }).click();
  await expect(host).toHaveAttribute('data-music-state', 'playing');

  await page.evaluate(async () => {
    const { mountWorld } = await import('/src/bootstrap/main.ts');
    mountWorld(document.querySelector('#world-host'));
  });
  await expect(page.locator('[data-qrc-music-dialog]')).toHaveCount(1);
});

test('music dialog fits a narrow screen without allowing clicks through to the world', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/test/fixtures/world-host.html');
  const host = page.locator('#world-host');
  await expect(host).toHaveAttribute('data-world-ready', 'true');
  await page.getByRole('button', { name: /打开背景音乐列表/ }).click();
  const dialog = page.getByRole('dialog', { name: '挑一段旅途配乐' });
  await expect(dialog).toBeVisible();
  const bounds = await dialog.boundingBox();
  if (!bounds) throw new Error('Music dialog has no layout box.');
  expect(bounds.x).toBeGreaterThanOrEqual(0);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(320);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await dialog.getByRole('button', { name: '关闭背景音乐列表' }).click();
  await expect(dialog).toBeHidden();
  await expect(host).not.toHaveAttribute('data-select-count', '1');
});

test('keeps the stage inside narrow, tablet, desktop, and wide viewports', async ({ page }) => {
  await page.goto('/test/fixtures/world-host.html');
  await expect(page.locator('#world-host')).toHaveAttribute('data-world-ready', 'true');

  for (const width of [320, 390, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator('canvas')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await expect(page.getByRole('link', { name: 'CyberTravel' })).toBeVisible();
  }
});

test('keeps the static project entry available when the world module fails', async ({ page }) => {
  await page.route('**/src/bootstrap/main.ts**', (route) => route.abort());
  await page.goto('/test/fixtures/world-host.html');

  await expect(page.getByRole('status')).toHaveText('场景暂不可用，请使用下方项目入口');
  await expect(page.getByRole('link', { name: 'CyberTravel' })).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
});
