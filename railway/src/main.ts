import { themes } from './music';
import { createScene } from './scene';
import { regions } from './route';
import { RailwayAudio } from './audio';

const $ = <T extends HTMLElement = HTMLButtonElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const canvas = $<HTMLCanvasElement>('#journey');
const volume = $<HTMLInputElement>('#volume'),
  musicVolume = $<HTMLInputElement>('#music-volume'),
  hide = $<HTMLInputElement>('#hide');
const views = $('#views'),
  cameras = [...views.querySelectorAll('button')];
const journal = $<HTMLDialogElement>('#journal');
const speeds = [1, 1.5, 2, 0.5];
let speed = 1,
  view = 0,
  muted = true,
  musicOn = false,
  running = true,
  metres = 0,
  region = 0;
let audio: RailwayAudio | undefined, ride: ReturnType<typeof createScene> | undefined;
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
};
musicVolume.oninput = () => {
  musicOn = musicVolume.value !== '0';
  syncVolume();
};
$('#sound').onclick = () => {
  muted = !muted;
  if (!muted && volume.value === '0') volume.value = '26';
  syncVolume();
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
};
function toggleViews(open: boolean) {
  views.hidden = !open;
  $('#camera').setAttribute('aria-expanded', String(open));
}
$('#camera').onclick = () => toggleViews(views.hidden);
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('nav')) toggleViews(false);
});
function choose(i: number) {
  view = i;
  ride?.reset();
  cameras.forEach((btn, j) => btn.setAttribute('aria-pressed', String(i === j)));
  $('#camera span').textContent = cameras[i].textContent;
  $('#window').hidden = view !== 2;
  toggleViews(false);
}
cameras.forEach((button, i) => (button.onclick = () => choose(i)));
$('.reset').onclick = () => {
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
let lastStamp = '';
function updateJournal() {
  const stamp = region + '-' + (metres / 1000).toFixed(2);
  if (lastStamp === stamp) return;
  lastStamp = stamp;
  $('#stamp').textContent = regions[region][0];
  $('#entry').textContent = entries[region];
  $('#distance').textContent = '已行驶 ' + (metres / 1000).toFixed(2) + ' km';
}
document.querySelectorAll<HTMLButtonElement>('[data-dialog]').forEach((btn) => {
  const dlg = $<HTMLDialogElement>('#' + btn.dataset.dialog);
  btn.onclick = () => {
    updateJournal();
    dlg.showModal();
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
  if (e.code === 'KeyB') $('#music').click();
  if (e.code === 'KeyM') $('#sound').click();
  if (e.code === 'KeyC') choose((view + 1) % 4);
});
let last = performance.now();
document.addEventListener('visibilitychange', () => {
  last = performance.now();
  syncVolume();
});
function frame(now: number) {
  if (!ride) return;
  const dt = Math.max(0, Math.min(0.12, (now - last) / 1000));
  last = now;
  if (!document.hidden && running) {
    metres += dt * speed * 10;
    if (!muted) audio?.step(metres, speed);
  }
  ride.trackFrame(running && !document.hidden ? dt : 0);
  region = ride.render(metres, view);
  if (announced !== region) announceRegion(region);
  if (journal.open) updateJournal();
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
  ride = createScene(canvas, () => {
    updateJournal();
    journal.showModal();
  });
  requestAnimationFrame(frame);
} catch (error) {
  console.error(error);
  fallback();
}
