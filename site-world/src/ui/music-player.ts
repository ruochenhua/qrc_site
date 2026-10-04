import { MUSIC_TRACKS } from './music-catalog';
import { MusicController, type MusicSnapshot } from './music-controller';

interface MountedMusicPlayer {
  controller: MusicController;
  open: (returnFocus?: HTMLElement) => void;
  detach: () => void;
}

const mountedPlayers = new WeakMap<HTMLElement, MountedMusicPlayer>();

function makeButton(text: string, className = 'qrc-music-player__control'): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = text;
  return button;
}

export function getMusicController(host: HTMLElement): MusicController | undefined {
  return mountedPlayers.get(host)?.controller;
}

export function openMusicPlayer(host: HTMLElement, returnFocus?: HTMLElement): void {
  mountedPlayers.get(host)?.open(returnFocus);
}

export function attachMusicPlayer(host: HTMLElement): () => void {
  const existing = mountedPlayers.get(host);
  if (existing) return existing.detach;

  const controller = new MusicController();
  const stage = host.closest<HTMLElement>('.world-stage');
  const mountPoint = stage ?? host.parentElement ?? document.body;
  const widget = document.createElement('aside');
  widget.className = 'qrc-music-player';
  widget.setAttribute('aria-label', '背景音乐');

  const launcher = makeButton('♫ 背景音乐', 'qrc-music-player__launcher');
  launcher.setAttribute('aria-haspopup', 'dialog');
  launcher.setAttribute('aria-controls', 'qrc-music-dialog');
  const launcherState = document.createElement('span');
  launcherState.className = 'qrc-music-player__launcher-state';
  launcher.append(launcherState);

  const dialog = document.createElement('dialog');
  dialog.id = 'qrc-music-dialog';
  dialog.dataset.qrcMusicDialog = '';
  dialog.className = 'qrc-world-dialog qrc-music-dialog';
  dialog.setAttribute('aria-labelledby', 'qrc-music-title');
  dialog.setAttribute('aria-describedby', 'qrc-music-current');
  const card = document.createElement('section');
  card.className = 'qrc-world-dialog__card qrc-music-player__card';
  const top = document.createElement('div');
  top.className = 'world-hud-dialog__top';
  const eyebrow = document.createElement('p');
  eyebrow.className = 'world-hud-dialog__eyebrow';
  eyebrow.textContent = '公会留声机 · 背景音乐';
  const close = makeButton('关闭', 'qrc-world-dialog__close');
  close.setAttribute('aria-label', '关闭背景音乐列表');
  top.append(eyebrow, close);

  const title = document.createElement('h2');
  title.id = 'qrc-music-title';
  title.textContent = '挑一段旅途配乐';
  const current = document.createElement('p');
  current.id = 'qrc-music-current';
  current.className = 'qrc-music-player__current';
  const currentName = document.createElement('strong');
  const currentMood = document.createElement('span');
  current.append(currentName, currentMood);

  const controls = document.createElement('div');
  controls.className = 'qrc-music-player__controls';
  const play = makeButton('▶ 播放', 'qrc-world-button qrc-world-button--primary');
  play.dataset.musicAction = 'play';
  const next = makeButton('换一首');
  next.dataset.musicAction = 'next';
  const shuffle = makeButton('随机播放');
  shuffle.dataset.musicAction = 'shuffle';
  const mute = makeButton('静音');
  mute.dataset.musicAction = 'mute';
  controls.append(play, next, shuffle, mute);

  const volumeLabel = document.createElement('label');
  volumeLabel.className = 'qrc-music-player__volume';
  volumeLabel.htmlFor = 'qrc-music-volume';
  const volumeText = document.createElement('span');
  volumeText.textContent = '音量';
  const volume = document.createElement('input');
  volume.id = 'qrc-music-volume';
  volume.type = 'range';
  volume.min = '0';
  volume.max = '1';
  volume.step = '0.05';
  volume.setAttribute('aria-label', '背景音乐音量');
  const volumeValue = document.createElement('span');
  volumeValue.className = 'qrc-music-player__volume-value';
  volumeLabel.append(volumeText, volume, volumeValue);

  const listHeading = document.createElement('h3');
  listHeading.className = 'qrc-music-player__list-heading';
  listHeading.textContent = '曲目';
  const playlist = document.createElement('div');
  playlist.className = 'qrc-music-player__playlist';
  playlist.setAttribute('role', 'group');
  playlist.setAttribute('aria-label', '选择固定曲目');
  const trackButtons = new Map<string, HTMLButtonElement>();
  for (const [index, track] of MUSIC_TRACKS.entries()) {
    const item = makeButton('', 'qrc-music-player__track');
    item.dataset.trackId = track.id;
    const number = document.createElement('span');
    number.className = 'qrc-music-player__track-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const copy = document.createElement('span');
    copy.className = 'qrc-music-player__track-copy';
    const name = document.createElement('strong');
    name.textContent = track.title;
    const mood = document.createElement('small');
    mood.textContent = track.mood;
    copy.append(name, mood);
    const selected = document.createElement('span');
    selected.className = 'qrc-music-player__track-selected';
    selected.setAttribute('aria-hidden', 'true');
    selected.textContent = '♪';
    item.append(number, copy, selected);
    playlist.append(item);
    trackButtons.set(track.id, item);
  }

  const status = document.createElement('p');
  status.className = 'qrc-music-player__status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  card.append(top, title, current, controls, volumeLabel, listHeading, playlist, status);
  dialog.append(card);
  widget.append(launcher);
  mountPoint.append(widget, dialog);

  let returnFocus: HTMLElement | null = null;
  const open = (focusTarget?: HTMLElement) => {
    if (dialog.open) return;
    const activeElement = document.activeElement;
    returnFocus = focusTarget ?? (activeElement instanceof HTMLElement && activeElement !== document.body
      ? activeElement
      : launcher);
    host.dispatchEvent(new CustomEvent('qrc-world:hover', { detail: { id: null } }));
    dialog.showModal();
    close.focus();
  };
  const onLauncherPointerDown = () => open(launcher);
  const onLauncherClick = () => open(launcher);
  const closeDialog = () => { if (dialog.open) dialog.close(); };
  const onBackdrop = (event: MouseEvent) => { if (event.target === dialog) closeDialog(); };
  const onDialogClose = () => {
    const focusTarget = returnFocus;
    if (focusTarget?.isConnected) requestAnimationFrame(() => focusTarget.isConnected && focusTarget.focus());
    returnFocus = null;
  };
  const removeAutoplayGestureRetry = () => {
    document.removeEventListener('pointerdown', onFirstUserGesture, true);
    document.removeEventListener('keydown', onFirstUserGesture, true);
  };
  let gestureRetryPending = false;
  const onFirstUserGesture = (event: Event) => {
    const target = event.target;
    if (target instanceof Element && target.closest('.qrc-music-player, .qrc-music-dialog')) return;
    if (controller.snapshot.state === 'playing' || controller.snapshot.state === 'error' || gestureRetryPending) return;
    gestureRetryPending = true;
    void controller.play().then(() => {
      gestureRetryPending = false;
      if (controller.snapshot.state === 'playing') removeAutoplayGestureRetry();
    });
  };
  const onIntroStart = () => {
    if (controller.snapshot.state !== 'playing' && controller.snapshot.state !== 'loading') void controller.play();
  };
  // Phaser also observes window-level mouse input. Open on pointerdown so its
  // following mousedown sees the modal shield before it can activate a hotspot.
  launcher.addEventListener('pointerdown', onLauncherPointerDown);
  launcher.addEventListener('click', onLauncherClick);
  close.addEventListener('click', closeDialog);
  dialog.addEventListener('click', onBackdrop);
  dialog.addEventListener('close', onDialogClose);
  document.querySelector('#world-intro-start')?.addEventListener('click', onIntroStart);
  document.addEventListener('pointerdown', onFirstUserGesture, true);
  document.addEventListener('keydown', onFirstUserGesture, true);
  play.addEventListener('click', () => { void controller.togglePlayback(); });
  next.addEventListener('click', () => { void controller.playRandomNext(); });
  shuffle.addEventListener('click', () => { void controller.setShuffle(controller.snapshot.mode !== 'shuffle'); });
  mute.addEventListener('click', () => controller.setMuted(!controller.snapshot.muted));
  volume.addEventListener('input', () => controller.setVolume(Number(volume.value)));
  for (const [trackId, item] of trackButtons) item.addEventListener('click', () => { void controller.selectTrack(trackId); });

  const unsubscribe = controller.subscribe((snapshot: MusicSnapshot) => {
    if (snapshot.state === 'playing' || snapshot.state === 'error') removeAutoplayGestureRetry();
    host.dataset.musicState = snapshot.state;
    host.dataset.musicTrack = snapshot.trackId;
    host.dataset.musicMode = snapshot.mode;
    host.dataset.musicMuted = String(snapshot.muted);
    const playbackLabel = snapshot.state === 'playing'
      ? '正在播放'
      : snapshot.state === 'loading'
        ? '正在载入'
        : snapshot.state === 'blocked'
          ? '点按开启'
          : snapshot.state === 'error'
            ? '音乐载入失败'
            : '已暂停';
    launcherState.textContent = ` · ${snapshot.track.title} · ${playbackLabel}`;
    launcher.dataset.playing = String(snapshot.state === 'playing');
    launcher.setAttribute('aria-label', `打开背景音乐列表，当前${playbackLabel}：${snapshot.track.title}${snapshot.muted ? '，已静音' : ''}`);
    currentName.textContent = snapshot.track.title;
    currentMood.textContent = snapshot.track.mood;
    const playbackInProgress = snapshot.state === 'playing' || snapshot.state === 'loading';
    play.textContent = snapshot.state === 'loading' ? '… 载入中' : playbackInProgress ? 'Ⅱ 暂停' : '▶ 播放';
    play.setAttribute('aria-label', playbackInProgress ? '暂停背景音乐' : '播放背景音乐');
    mute.textContent = snapshot.muted ? '取消静音' : '静音';
    mute.setAttribute('aria-pressed', String(snapshot.muted));
    shuffle.textContent = snapshot.mode === 'shuffle' ? '随机播放中' : '开启随机';
    shuffle.setAttribute('aria-pressed', String(snapshot.mode === 'shuffle'));
    next.setAttribute('aria-label', '随机换一首曲目');
    volume.value = String(snapshot.volume);
    volumeValue.textContent = `${Math.round(snapshot.volume * 100)}%`;
    for (const [trackId, item] of trackButtons) {
      const selected = trackId === snapshot.trackId;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-pressed', String(selected));
      item.setAttribute('aria-label', `${trackId === snapshot.trackId ? '当前曲目' : '固定选择'}：${MUSIC_TRACKS.find((track) => track.id === trackId)?.title ?? trackId}`);
    }
    status.textContent = snapshot.message || (snapshot.state === 'playing' ? `正在播放：${snapshot.track.title}` : '选择曲目后点播放；随机模式会在每次进入时另选一首。');
  });

  let detach = () => {};
  detach = () => {
    if (mountedPlayers.get(host)?.detach === detach) mountedPlayers.delete(host);
    unsubscribe();
    removeAutoplayGestureRetry();
    controller.destroy();
    launcher.removeEventListener('pointerdown', onLauncherPointerDown);
    launcher.removeEventListener('click', onLauncherClick);
    close.removeEventListener('click', closeDialog);
    dialog.removeEventListener('click', onBackdrop);
    dialog.removeEventListener('close', onDialogClose);
    document.querySelector('#world-intro-start')?.removeEventListener('click', onIntroStart);
    if (dialog.open) dialog.close();
    widget.remove();
    dialog.remove();
    delete host.dataset.musicState;
    delete host.dataset.musicTrack;
    delete host.dataset.musicMode;
    delete host.dataset.musicMuted;
  };
  mountedPlayers.set(host, { controller, open, detach });
  void controller.play();
  return detach;
}
