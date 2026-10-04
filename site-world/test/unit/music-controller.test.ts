import { describe, expect, it } from 'vitest';
import { MUSIC_TRACKS } from '../../src/ui/music-catalog';
import {
  MusicController,
  MUSIC_PREFERENCES_STORAGE_KEY,
  type MusicAudioPort,
  type MusicStoragePort,
} from '../../src/ui/music-controller';

class FakeAudio implements MusicAudioPort {
  src = '';
  loop = false;
  volume = 1;
  muted = false;
  preload = '';
  currentTime = 0;
  playCalls = 0;
  pauseCalls = 0;
  loadCalls = 0;
  rejectNextPlay = false;
  private readonly events = new Map<string, Set<EventListener>>();

  load(): void { this.loadCalls += 1; }
  pause(): void { this.pauseCalls += 1; }
  async play(): Promise<void> {
    this.playCalls += 1;
    if (this.rejectNextPlay) {
      this.rejectNextPlay = false;
      throw new Error('autoplay blocked');
    }
  }
  addEventListener(type: string, listener: EventListener): void {
    const listeners = this.events.get(type) ?? new Set<EventListener>();
    listeners.add(listener);
    this.events.set(type, listeners);
  }
  removeEventListener(type: string, listener: EventListener): void { this.events.get(type)?.delete(listener); }
  dispatchError(): void {
    for (const listener of this.events.get('error') ?? []) listener(new Event('error'));
  }
}

class FakeStorage implements MusicStoragePort {
  readonly values = new Map<string, string>();
  fail = false;
  getItem(key: string): string | null {
    if (this.fail) throw new Error('storage unavailable');
    return this.values.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    if (this.fail) throw new Error('storage unavailable');
    this.values.set(key, value);
  }
}

function makeController(options: { random?: () => number; storage?: MusicStoragePort; audio?: FakeAudio } = {}) {
  const audio = options.audio ?? new FakeAudio();
  const storage = options.storage ?? new FakeStorage();
  const controller = new MusicController({ audio, storage, random: options.random ?? (() => 0) });
  return { controller, audio, storage };
}

describe('background music controller', () => {
  it('has three distinct, locally bundled MP3 tracks', () => {
    expect(new Set(MUSIC_TRACKS.map((track) => track.id)).size).toBe(3);
    expect(MUSIC_TRACKS.every((track) => track.title && track.mood && track.src.endsWith('.mp3'))).toBe(true);
  });

  it('selects a random track on entry while remaining paused until a gesture', () => {
    const { controller, audio } = makeController({ random: () => 0.99 });
    expect(controller.snapshot.mode).toBe('shuffle');
    expect(controller.snapshot.track.id).toBe('lantern-piano');
    expect(controller.snapshot.state).toBe('paused');
    expect(audio.playCalls).toBe(0);
    expect(audio.loop).toBe(true);
    controller.destroy();
  });

  it('keeps shuffle from immediately choosing the current track again', () => {
    const { controller } = makeController({ random: () => 0.99 });
    const first = controller.snapshot.track.id;
    controller.playRandomNext();
    expect(controller.snapshot.mode).toBe('shuffle');
    expect(controller.snapshot.track.id).not.toBe(first);
    controller.destroy();
  });

  it('stores fixed selection, mute, and volume, then restores them safely', () => {
    const storage = new FakeStorage();
    const first = makeController({ storage, random: () => 0 });
    first.controller.selectTrack('guild-tavern');
    first.controller.setVolume(0.65);
    first.controller.setMuted(true);
    first.controller.destroy();

    const restored = makeController({ storage, random: () => 0.99 });
    expect(restored.controller.snapshot).toMatchObject({
      mode: 'fixed', trackId: 'guild-tavern', volume: 0.65, muted: true,
    });
    expect(restored.audio.src).toContain('guild-tavern.mp3');
    expect(restored.audio.volume).toBe(0.65);
    expect(restored.audio.muted).toBe(true);
    restored.controller.destroy();
  });

  it('falls back to safe preferences for invalid stored values', () => {
    const storage = new FakeStorage();
    storage.values.set(MUSIC_PREFERENCES_STORAGE_KEY, JSON.stringify({
      version: 1, mode: 'fixed', trackId: 'missing-track', volume: 7, muted: 'yes',
    }));
    const { controller } = makeController({ storage });
    expect(controller.snapshot).toMatchObject({ mode: 'fixed', trackId: 'dusk-town', volume: 1, muted: false });
    controller.destroy();
  });

  it('continues working when storage reads and writes throw', () => {
    const storage = new FakeStorage();
    storage.fail = true;
    const { controller } = makeController({ storage });
    expect(controller.snapshot.track.id).toBe('dusk-town');
    controller.setVolume(0.3);
    expect(controller.snapshot.volume).toBe(0.3);
    controller.destroy();
  });

  it('exposes blocked playback as recoverable and lets the user retry', async () => {
    const audio = new FakeAudio();
    audio.rejectNextPlay = true;
    const { controller } = makeController({ audio });
    await controller.play();
    expect(controller.snapshot.state).toBe('blocked');
    expect(controller.snapshot.message).toContain('再点一次播放');
    await controller.play();
    expect(controller.snapshot.state).toBe('playing');
    expect(audio.playCalls).toBe(2);
    controller.destroy();
  });

  it('reports media loading errors with a usable track-switch path', async () => {
    const audio = new FakeAudio();
    const { controller } = makeController({ audio });
    await controller.play();
    audio.dispatchError();
    expect(controller.snapshot.state).toBe('error');
    expect(controller.snapshot.message).toContain('换一首');
    controller.destroy();
  });

  it('uses the same audio element when changing a playing track', async () => {
    const audio = new FakeAudio();
    const { controller } = makeController({ audio });
    await controller.play();
    await controller.selectTrack('guild-tavern');
    expect(controller.snapshot.track.id).toBe('guild-tavern');
    expect(controller.snapshot.mode).toBe('fixed');
    expect(controller.snapshot.state).toBe('playing');
    expect(audio.playCalls).toBe(2);
    expect(audio.loadCalls).toBe(2);
    controller.destroy();
  });
});
