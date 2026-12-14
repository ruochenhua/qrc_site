import { themes } from './music';
import { createScene } from './scene';
import type { Decor } from './cabinDecor';
import type { Paint } from './train';
import { createAtlas } from './atlas';
import { createSouvenirs } from './souvenirs';
import { regions, locationAt, stationsAround, stations } from './geography';
import { RailwayAudio } from './audio';
import type { Light, Weather } from './weather';
import { frameGate } from './playback';

const $ = <T extends HTMLElement = HTMLButtonElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const canvas = $<HTMLCanvasElement>('#journey');
const volume = $<HTMLInputElement>('#volume'),
  musicVolume = $<HTMLInputElement>('#music-volume'),
  hide = $<HTMLInputElement>('#hide'),
  economy = $<HTMLInputElement>('#economy');
const views = $('#views'),
  cameras = [...views.querySelectorAll('button')];
const journal = $<HTMLDialogElement>('#journal');
const atlas = $<HTMLDialogElement>('#atlas');
let drawAtlas: ReturnType<typeof createAtlas> | undefined;
const speeds = [1, 1.5, 2, 0.5];
let speed = 1,
  view = 0,
  rightWindow = false,
  muted = true,
  musicOn = false,
  running = true,
  metres = 0,
  elapsed = 0,
  region = 0;
let audio: RailwayAudio | undefined, ride: ReturnType<typeof createScene> | undefined;
const preferencesKey = 'qrc.railway.settings.v1';
const choices = document.querySelectorAll<HTMLInputElement>('.sky-choice input');
function appearance() {
  return {
    lamp: $<HTMLInputElement>('input[name="lamp"]:checked').value as Decor['lamp'],
    trim: $<HTMLInputElement>('input[name="trim"]:checked').value as Decor['trim'],
    clock: $<HTMLInputElement>('input[name="clock"]:checked').value as Decor['clock'],
    paint: $<HTMLInputElement>('input[name="paint"]:checked').value as Paint,
    light: $<HTMLInputElement>('input[name="light"]:checked').value as Light,
    weather: $<HTMLInputElement>('input[name="weather"]:checked').value as Weather,
  };
}
function applyAppearance() {
  const { light, weather, paint, ...decor } = appearance();
  ride?.setDecor(decor);
  ride?.setPaint(paint);
  $('#window').dataset.paint = paint;
  ride?.setWeather(light, weather);
}
choices.forEach((choice) => {
  choice.onchange = () => {
    applyAppearance();
    remember();
  };
});
// Storage may be disabled. Keep playback opt-in on every page load.
function remember() {
  try {
    localStorage.setItem(
      preferencesKey,
      JSON.stringify({
        speed,
        view,
        rightWindow,
        ...appearance(),
        hide: hide.checked,
        economy: economy.checked,
        volume: volume.valueAsNumber,
        music: musicVolume.valueAsNumber,
      }),
    );
  } catch {
    /* Session-only settings. */
  }
}
function restore() {
  try {
    const prefs = JSON.parse(localStorage.getItem(preferencesKey) ?? '{}');
    if (speeds.includes(prefs.speed)) speed = prefs.speed;
    if (Number.isFinite(prefs.volume)) volume.valueAsNumber = prefs.volume;
    if (Number.isFinite(prefs.music)) musicVolume.valueAsNumber = prefs.music;
    hide.checked = prefs.hide === true;
    economy.checked = prefs.economy === true;
    rightWindow = prefs.rightWindow === true;
    for (const choice of choices) {
      if (prefs[choice.name] === choice.value) choice.checked = true;
    }
    if (Number.isInteger(prefs.view) && cameras[prefs.view]) choose(prefs.view);
    $('#speed').textContent = speed + '×';
  } catch {
    /* Use defaults for unreadable preferences. */
  }
}
hide.onchange = remember;
economy.onchange = () => {
  ride?.setEconomy(economy.checked);
  remember();
};
volume.onchange = remember;
musicVolume.onchange = remember;
function icon(id: string, name: string, label: string) {
  $(id)
    .querySelector('use')!
    .setAttribute('href', '#' + name);
  $(id).ariaLabel = label;
  $(id).title = label;
}
function showTrack() {
  const button = $('#music');
  const name = themes[region].title;
  $('#track').textContent = name;
  button.title = button.ariaLabel + ' · ' + name + ' (B)';
}
function syncVolume() {
  const active = running && !document.hidden && !!ride;
  if ((!muted || musicOn) && !audio && ride) audio = new RailwayAudio();
  audio?.setRegion(region);
  audio?.set(
    active && !muted ? Number(volume.value) / 100 : 0,
    active && musicOn ? Number(musicVolume.value) / 100 : 0,
  );
  const musicButton = $('#music');
  musicButton.setAttribute('aria-pressed', String(musicOn));
  musicButton.ariaLabel = musicOn ? '关闭背景音乐' : '开启背景音乐';
  showTrack();
  icon('#sound', muted ? 'silent' : 'audible', muted ? '开启环境音' : '关闭环境音');
}
$('#music').onclick = () => {
  musicOn = !musicOn;
  if (musicOn && musicVolume.value === '0') musicVolume.value = '48';
  syncVolume();
  remember();
};
musicVolume.oninput = () => {
  musicOn = musicVolume.value !== '0';
  syncVolume();
};
$('#sound').onclick = () => {
  muted = !muted;
  if (!muted && volume.value === '0') volume.value = '26';
  syncVolume();
  remember();
};
volume.oninput = () => {
  muted = volume.value === '0';
  syncVolume();
};
$('#play').onclick = () => {
  running = !running;
  icon('#play', running ? 'pause' : 'resume', running ? '暂停行驶' : '继续行驶');
  syncVolume();
};
$('#speed').onclick = () => {
  speed = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
  $('#speed').textContent = speed + '×';
  remember();
};
function toggleViews(open: boolean) {
  views.hidden = !open;
  $('#camera').setAttribute('aria-expanded', String(open));
}
$('#camera').onclick = () => toggleViews(views.hidden);
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('nav')) toggleViews(false);
});
function resetCamera() {
  if (!ride) return;
  ride.reset();
  // Keep paused camera picking in sync with the controls, even before the next frame.
  if (!running) ride.render(metres, view, elapsed, rightWindow, souvenirs.collected);
}
function syncWindow() {
  $('#swap').textContent = rightWindow ? '← 看左窗' : '看右窗 →';
}
$('#swap').onclick = () => {
  rightWindow = !rightWindow;
  resetCamera();
  syncWindow();
  remember();
};
function choose(i: number) {
  view = i;
  syncWindow();
  resetCamera();
  cameras.forEach((btn, j) => btn.setAttribute('aria-pressed', String(i === j)));
  $('#camera span').textContent = cameras[i].textContent;
  $('#window').hidden = view !== 2;
  toggleViews(false);
  remember();
}
cameras.forEach((button, i) => (button.onclick = () => choose(i)));
$('#inspect-cabin').onclick = () => {
  choose(2);
  $<HTMLDialogElement>('#settings').close();
};
$('.reset').onclick = () => {
  rightWindow = false;
  choose(0);
  $<HTMLDialogElement>('#settings').close();
};
$('#fullscreen').hidden = !document.fullscreenEnabled;
$('#fullscreen').onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen();
  else await document.documentElement.requestFullscreen();
};
document.onfullscreenchange = () =>
  icon(
    '#fullscreen',
    document.fullscreenElement ? 'shrink' : 'expand',
    document.fullscreenElement ? '退出全屏' : '进入全屏',
  );

const entries = [
  '我喜欢从海边出发。先看到礁石上的红白灯塔，抬头才发现，云里也有几座小岛。',
  '沿着铜管往山谷里望，可以看见烟囱后面的大钟。听说这里的工人靠钟声换班。',
  '篱笆一格一格往后跑，麦田里的风车才慢悠悠地转了半圈。今天这段路，适合坐在窗边。',
  '车轮踏上长桥以后，低头就能看见湖水。这里是我想把车速调慢一半的地方。',
];
let announced = -1;
function announceRegion(index: number) {
  const [cn, en] = regions[index];
  $('#region').textContent = cn;
  $('#english').textContent = en;
  audio?.setRegion(index);
  showTrack();
  const title = document.createElement('div');
  const caption = document.createElement('span');
  caption.textContent = en;
  caption.setAttribute('aria-hidden', 'true');
  title.append(cn, caption);
  title.onanimationend = () => title.remove();
  $('#arrival').replaceChildren(title);
  announced = index;
}
const line = $('#line');
const stops = regions.map(([name]) => {
  const tag = document.createElement('span');
  tag.textContent = name;
  line.append(tag);
  return tag;
});
function loadSouvenirs() {
  try {
    return createSouvenirs(localStorage);
  } catch {
    return createSouvenirs();
  }
}
const souvenirs = loadSouvenirs();
function showSouvenirs() {
  for (const { name, charm, souvenir } of stations) {
    const tag = $(`#keepsakes [data-charm="${charm}"]`);
    const found = souvenirs.collected.has(charm);
    tag.classList.toggle('found', found);
    tag.querySelector('strong')!.textContent = souvenir;
    tag.querySelector('span')!.textContent = name + (found ? ' · 已挂上' : ' · 未收集');
  }
}
showSouvenirs();
let lastStamp = '';
let lastStop = -1;
function updateJournal() {
  const { progress, terrain } = locationAt(metres);
  const stamp = region + '-' + terrain + '-' + (metres / 1000).toFixed(2);
  line.style.setProperty('--position', (((region + progress) / stops.length) * 100).toFixed(2) + '%');
  if (lastStamp === stamp) return;
  lastStamp = stamp;
  stops.forEach((el, i) => el.setAttribute('aria-current', i === region ? 'location' : 'false'));
  $('#stamp').textContent = regions[region][0] + ' · ' + terrain;
  $('#entry').textContent = entries[region];
  $('#distance').textContent = '已行驶 ' + (metres / 1000).toFixed(2) + ' km';
}
document.querySelectorAll<HTMLButtonElement>('[data-dialog]').forEach((btn) => {
  const dlg = $<HTMLDialogElement>('#' + btn.dataset.dialog);
  btn.onclick = () => {
    dlg.showModal();
    if (dlg === journal) updateJournal();
    if (dlg === atlas) {
      drawAtlas ??= createAtlas(atlas);
      drawAtlas(metres);
    }
  };
  dlg.querySelector<HTMLButtonElement>('.close')!.onclick = () => dlg.close();
  dlg.onclick = (e) => {
    if (e.target === dlg && !dlg.matches(':hover')) dlg.close();
  };
});
let lastActivity = performance.now();
function wake() {
  lastActivity = performance.now();
  document.body.classList.remove('idle');
}
for (const name of ['pointermove', 'pointerdown', 'keydown', 'focusin', 'wheel'])
  document.addEventListener(name, wake);
document.addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
  if (e.code === 'Escape') toggleViews(false);
  if (e.code === 'Space' && !(e.target as Element).closest('button')) {
    e.preventDefault();
    $('#play').click();
  }
  if (e.code === 'KeyG') $('[data-dialog="atlas"]').click();
  if (e.code === 'KeyB') $('#music').click();
  if (e.code === 'KeyM') $('#sound').click();
  if (e.code === 'KeyC') choose((view + 1) % cameras.length);
});
let last = performance.now();
const shouldDraw = frameGate();
document.addEventListener('visibilitychange', () => {
  last = performance.now();
  syncVolume();
});
function frame(now: number) {
  if (!ride) return;
  if (!shouldDraw(now, economy.checked && running && !document.hidden)) {
    requestAnimationFrame(frame);
    return;
  }
  const dt = Math.max(0, Math.min(0.12, (now - last) / 1000));
  last = now;
  if (!document.hidden && running) {
    elapsed += dt;
    metres += dt * speed * 10;
  }
  ride.trackFrame(running && !document.hidden ? dt : 0);
  if (souvenirs.collected.size < stations.length && souvenirs.visit(metres)) showSouvenirs();
  region = ride.render(metres, view, elapsed, rightWindow, souvenirs.collected);
  if (audio && running && !document.hidden && (!muted || musicOn)) {
    audio.weather(
      ride.effects.rain,
      view === 2 ? (rightWindow ? 1 : -1) : 0,
      ride.effects.night,
      !muted,
    );
    if (!muted) audio.step(metres, speed, ride.effects);
  }
  if (announced !== region) announceRegion(region);
  const { metres: station, name: stationName } = stationsAround(metres).previous;
  if (station >= 0 && station !== lastStop) {
    lastStop = station;
    $('#station').textContent = stationName;
    $('#mileage').textContent = (station / 1000).toFixed(2) + ' km';
    $('#postmark').hidden = false;
  }
  if (atlas.open && running) drawAtlas?.(metres);
  if (journal.open && running) updateJournal();
  if (
    hide.checked &&
    now - lastActivity > 5000 &&
    views.hidden &&
    !document.querySelector('dialog[open]')
  )
    document.body.classList.add('idle');
  requestAnimationFrame(frame);
}
function fallback() {
  $('#error').hidden = false;
  $('footer').hidden = true;
  canvas.hidden = true;
  audio?.set(0, 0);
  ride = undefined;
}
canvas.addEventListener('webglcontextlost', fallback);
try {
  restore();
  ride = createScene(canvas, (target) => $(`[data-dialog="${target}"]`).click());
  applyAppearance();
  ride.setEconomy(economy.checked);
  requestAnimationFrame(frame);
} catch (error) {
  console.error(error);
  fallback();
}
