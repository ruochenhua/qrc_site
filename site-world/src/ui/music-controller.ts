import { MUSIC_TRACKS, type MusicTrack } from './music-catalog';

export type MusicMode = 'shuffle' | 'fixed';
export type MusicPlaybackState = 'paused' | 'loading' | 'playing' | 'blocked' | 'error';

export interface MusicPreferences {
  mode: MusicMode;
  trackId: string;
  volume: number;
  muted: boolean;
}

export interface MusicSnapshot extends MusicPreferences {
  state: MusicPlaybackState;
  message: string;
  track: MusicTrack;
}

export interface MusicAudioPort {
  src: string;
  loop: boolean;
  volume: number;
  muted: boolean;
  preload: string;
  currentTime: number;
  load(): void;
  play(): Promise<void>;
  pause(): void;
  addEventListener(type: string, listener: EventListener): void;
  removeEventListener(type: string, listener: EventListener): void;
}

export interface MusicStoragePort {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface MusicControllerOptions {
  tracks?: readonly MusicTrack[];
  audio?: MusicAudioPort;
  storage?: MusicStoragePort | null;
  random?: () => number;
}

const STORAGE_KEY = 'qrc-world-music-v1';
const DEFAULT_VOLUME = 0.24;

function getBrowserStorage(): MusicStoragePort | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function clampVolume(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(1, Math.max(0, value))
    : DEFAULT_VOLUME;
}

function isTrackId(value: unknown, tracks: readonly MusicTrack[]): value is string {
  return typeof value === 'string' && tracks.some((track) => track.id === value);
}

function parsePreferences(value: string | null, tracks: readonly MusicTrack[]): MusicPreferences | null {
  if (!value) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    if (!parsed || typeof parsed !== 'object') return null;
    const data = parsed as Record<string, unknown>;
    if (data.version !== 1) return null;
    const mode: MusicMode = data.mode === 'fixed' ? 'fixed' : 'shuffle';
    return {
      mode,
      trackId: isTrackId(data.trackId, tracks) ? data.trackId : tracks[0].id,
      volume: clampVolume(data.volume),
      muted: data.muted === true,
    };
  } catch {
    return null;
  }
}

export class MusicController {
  private readonly tracks: readonly MusicTrack[];
  private readonly audio: MusicAudioPort;
  private readonly storage: MusicStoragePort | null;
  private readonly random: () => number;
  private readonly listeners = new Set<(snapshot: MusicSnapshot) => void>();
  private readonly onAudioError = () => {
    this.state = 'error';
    this.message = '这首音乐暂时无法载入，请换一首试试。';
    this.emit();
  };
  private preferences: MusicPreferences;
  private state: MusicPlaybackState = 'paused';
  private message = '';
  private playbackRequest = 0;

  constructor(options: MusicControllerOptions = {}) {
    this.tracks = options.tracks?.length ? options.tracks : MUSIC_TRACKS;
    this.audio = options.audio ?? new Audio();
    this.storage = options.storage === undefined ? getBrowserStorage() : options.storage;
    this.random = options.random ?? Math.random;
    this.audio.preload = 'none';
    this.audio.loop = true;

    let restored: MusicPreferences | null = null;
    try {
      restored = parsePreferences(this.storage?.getItem(STORAGE_KEY) ?? null, this.tracks);
    } catch {
      restored = null;
    }
    const mode = restored?.mode ?? 'shuffle';
    const trackId = mode === 'shuffle'
      ? this.randomTrack()?.id ?? this.tracks[0].id
      : restored?.trackId ?? this.tracks[0].id;
    this.preferences = {
      mode,
      trackId,
      volume: restored?.volume ?? DEFAULT_VOLUME,
      muted: restored?.muted ?? false,
    };
    this.audio.volume = this.preferences.volume;
    this.audio.muted = this.preferences.muted;
    this.audio.addEventListener('error', this.onAudioError);
    this.loadSelectedTrack();
    this.persist();
  }

  get snapshot(): MusicSnapshot {
    return {
      ...this.preferences,
      state: this.state,
      message: this.message,
      track: this.selectedTrack,
    };
  }

  private get selectedTrack(): MusicTrack {
    return this.tracks.find((track) => track.id === this.preferences.trackId) ?? this.tracks[0];
  }

  subscribe(listener: (snapshot: MusicSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.snapshot);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    const snapshot = this.snapshot;
    for (const listener of this.listeners) listener(snapshot);
  }

  private persist(): void {
    try {
      this.storage?.setItem(STORAGE_KEY, JSON.stringify({ version: 1, ...this.preferences }));
    } catch {
      // Playback and controls remain usable when browser storage is blocked.
    }
  }

  private loadSelectedTrack(): void {
    this.audio.pause();
    this.audio.currentTime = 0;
    this.audio.src = this.selectedTrack.src;
    this.audio.load();
  }

  private randomTrack(excludeId?: string): MusicTrack | undefined {
    const candidates = this.tracks.filter((track) => track.id !== excludeId);
    const pool = candidates.length > 0 ? candidates : this.tracks;
    const index = Math.min(pool.length - 1, Math.floor(Math.max(0, Math.min(0.999999, this.random())) * pool.length));
    return pool[index];
  }

  private setTrack(trackId: string, mode: MusicMode, keepPlaying: boolean): Promise<void> | undefined {
    if (!isTrackId(trackId, this.tracks)) return undefined;
    const changed = trackId !== this.preferences.trackId;
    this.preferences = { ...this.preferences, mode, trackId };
    if (changed) this.loadSelectedTrack();
    else this.audio.loop = true;
    this.state = 'paused';
    this.message = '';
    this.persist();
    this.emit();
    return keepPlaying ? this.play() : undefined;
  }

  async play(): Promise<void> {
    const request = ++this.playbackRequest;
    this.message = '';
    this.state = 'loading';
    this.emit();
    try {
      await this.audio.play();
      if (request !== this.playbackRequest) return;
      this.state = 'playing';
      this.message = '';
    } catch {
      if (request !== this.playbackRequest) return;
      this.state = 'blocked';
      this.message = '浏览器没有开始播放，请再点一次播放。';
    }
    this.emit();
  }

  pause(): void {
    this.playbackRequest += 1;
    this.audio.pause();
    this.state = 'paused';
    this.message = '';
    this.emit();
  }

  togglePlayback(): Promise<void> | void {
    return this.state === 'playing' || this.state === 'loading' ? this.pause() : this.play();
  }

  selectTrack(trackId: string): Promise<void> | undefined {
    const keepPlaying = this.state === 'playing';
    return this.setTrack(trackId, 'fixed', keepPlaying);
  }

  setShuffle(enabled: boolean): Promise<void> | undefined {
    if (enabled) {
      const next = this.randomTrack(this.preferences.trackId);
      if (!next) return undefined;
      return this.setTrack(next.id, 'shuffle', this.state === 'playing');
    }
    this.preferences = { ...this.preferences, mode: 'fixed' };
    this.persist();
    this.emit();
    return undefined;
  }

  playRandomNext(): Promise<void> | undefined {
    const next = this.randomTrack(this.preferences.trackId);
    if (!next) return undefined;
    return this.setTrack(next.id, 'shuffle', this.state === 'playing');
  }

  setVolume(volume: number): void {
    this.preferences = { ...this.preferences, volume: clampVolume(volume) };
    this.audio.volume = this.preferences.volume;
    this.persist();
    this.emit();
  }

  setMuted(muted: boolean): void {
    this.preferences = { ...this.preferences, muted };
    this.audio.muted = muted;
    this.persist();
    this.emit();
  }

  destroy(): void {
    this.pause();
    this.audio.removeEventListener('error', this.onAudioError);
    this.listeners.clear();
  }
}

export const MUSIC_PREFERENCES_STORAGE_KEY = STORAGE_KEY;
