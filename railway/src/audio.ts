import { Rain } from './rain';
import { TravelMusic } from './music';

// Keep the rail joints and exhaust locked to travelled distance, even at half speed.
export class RailwayAudio {
  private ctx = new AudioContext();
  private gain = this.ctx.createGain();
  private rails = this.ctx.createGain();
  private echo = this.ctx.createGain();
  private echoLevel = 0;
  private lastEcho = -1;
  private passing = this.ctx.createGain();
  private lastPass = 0;
  private inStation = false;
  private surf = this.ctx.createGain();
  private shower?: Rain;
  private side = 0;
  private outside = this.ctx.createBiquadFilter();
  private outsideGain = this.ctx.createGain();
  private soundtrack = this.ctx.createGain();
  private score?: TravelMusic;

  private region = 0;
  private sleepTimer?: number;
  private noise = this.ctx.createBuffer(1, this.ctx.sampleRate * 4, this.ctx.sampleRate);
  private lastJoint = -1;
  private lastPuff = -1;
  constructor() {
    this.gain.gain.value = 0;
    const limiter = this.ctx.createDynamicsCompressor();
    limiter.threshold.value = -6;
    limiter.knee.value = 5;
    limiter.ratio.value = 12;
    limiter.connect(this.ctx.destination);
    this.gain.connect(limiter);
    this.outside.type = 'lowpass';
    this.outside.frequency.value = 14000;
    this.outside.connect(this.outsideGain).connect(this.gain);
    this.soundtrack.gain.value = 0;
    this.soundtrack.connect(limiter);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    this.wind(330, 0.85, undefined, this.outsideGain);
    this.wind(1300, 0.12, undefined, this.outsideGain);
    // A slow swell to the left of the track and a short return off the canyon walls.
    const coast = this.ctx.createStereoPanner(),
      swell = this.ctx.createOscillator(),
      depth = this.ctx.createGain(),
      waves = this.ctx.createGain();
    coast.pan.value = -0.65;
    swell.frequency.value = 0.148;
    depth.gain.value = 0.42;
    waves.gain.value = 0.55;
    swell.connect(depth).connect(waves.gain);
    swell.start();
    this.wind(970, 0.67, undefined, waves);
    waves.connect(coast).connect(this.surf).connect(this.outside);
    const delay = this.ctx.createDelay();
    delay.delayTime.value = 0.196;
    this.rails.connect(this.outside);
    this.rails.connect(delay).connect(this.echo).connect(this.outside);
    this.echo.gain.value = 0;
    const otherTrack = this.ctx.createStereoPanner();
    otherTrack.pan.value = -0.78;
    this.passing.gain.value = 0;
    this.passing.connect(otherTrack).connect(this.outside);
    this.wind(1450, 0.94, undefined, this.passing);
    this.surf.gain.value = 0;
  }
  private wind(hz: number, volume: number, duration?: number, bus = this.gain) {
    const src = this.ctx.createBufferSource(),
      filter = this.ctx.createBiquadFilter(),
      level = this.ctx.createGain();
    src.buffer = this.noise;
    filter.type = 'lowpass';
    filter.frequency.value = hz;
    level.gain.value = volume;
    src.connect(filter).connect(level).connect(bus);
    if (duration) {
      const now = this.ctx.currentTime;
      level.gain.setValueAtTime(0.001, now);
      level.gain.linearRampToValueAtTime(volume, now + 0.025);
      level.gain.exponentialRampToValueAtTime(0.001, now + duration);
      src.start(now, Math.random() * 2, duration);
    } else {
      src.loop = true;
      src.start();
    }
  }
  set(ambient: number, music: number) {
    window.clearTimeout(this.sleepTimer);
    if (ambient > 0 || music > 0) void this.ctx.resume();
    else this.sleepTimer = window.setTimeout(() => void this.ctx.suspend(), 600);
    this.gain.gain.setTargetAtTime(ambient, this.ctx.currentTime, 0.052);
    this.soundtrack.gain.setTargetAtTime(music, this.ctx.currentTime, 0.085);
    if (music > 0 && !this.score) {
      this.score = new TravelMusic(this.ctx, this.soundtrack);
      this.score.setRegion(this.region);
    }
    this.score?.setPlaying(music > 0);
  }
  setRegion(region: number) {
    this.region = region;
    this.score?.setRegion(region);
    const now = this.ctx.currentTime;
    this.surf.gain.setTargetAtTime([1, 0, 0.13, 0.38][region], now, 1.18);
    this.echoLevel = [0.025, 0.32, 0.04, 0.17][region];
  }
  private platformBell() {
    const pan = this.ctx.createStereoPanner();
    pan.pan.value = 0.61;
    pan.connect(this.gain);
    const start = this.ctx.currentTime;
    for (const [delay, key] of [
      [0, 659.25],
      [0.54, 493.88],
    ]) {
      const at = start + delay;
      for (const [ratio, level, ring] of [
        [1, 0.125, 2.1],
        [2.02, 0.041, 1.55],
        [3.11, 0.018, 0.85],
      ]) {
        const tone = this.ctx.createOscillator(),
          env = this.ctx.createGain();
        tone.frequency.value = key * ratio;
        env.gain.setValueAtTime(0, at);
        env.gain.linearRampToValueAtTime(level, at + 0.012);
        env.gain.exponentialRampToValueAtTime(0.00001, at + ring);
        tone.connect(env).connect(pan);
        tone.start(at);
        tone.stop(at + ring);
      }
    }
  }
  weather(rain: number, side: number, night: number, audible: boolean) {
    this.score?.setMood(rain, night);
    if (rain > 0 && audible && !this.shower) this.shower = new Rain(this.ctx, this.gain);
    this.shower?.set(audible ? rain : 0, side);
    if (this.side !== side) {
      this.outside.frequency.setTargetAtTime(side ? 1420 : 14000, this.ctx.currentTime, 0.14);
      this.outsideGain.gain.setTargetAtTime(side ? 0.39 : 1, this.ctx.currentTime, 0.14);
      this.side = side;
    }
  }
  step(
    s: number,
    speed: number,
    effects: { tunnel: number; passing: number; station: number; rain: number },
  ) {
    const now = this.ctx.currentTime;
    if (!this.inStation && effects.station > 0.7) this.platformBell();
    this.inStation = effects.station > 0.7;
    if (effects.passing > 0 || this.lastPass > 0)
      this.passing.gain.setTargetAtTime(effects.passing, now, 0.12);
    if (this.lastPass < 0.32 && effects.passing >= 0.32) {
      for (const hz of [329.63, 392, 493.88]) {
        const note = this.ctx.createOscillator(),
          amp = this.ctx.createGain();
        note.frequency.setValueAtTime(hz * 1.044, now);
        note.frequency.linearRampToValueAtTime(hz * 0.965, now + 1.4 / speed);
        amp.gain.setValueAtTime(0, now);
        amp.gain.linearRampToValueAtTime(0.059, now + 0.15);
        amp.gain.linearRampToValueAtTime(0, now + 1.5 / speed);
        note.connect(amp).connect(this.passing);
        note.start(now);
        note.stop(now + 1.5 / speed);
      }
    }
    this.lastPass = effects.passing;
    const echo = this.echoLevel + 0.37 * effects.tunnel;
    if (this.lastEcho !== echo) {
      this.echo.gain.setTargetAtTime(echo, now, 0.32);
      this.lastEcho = echo;
    }
    const joint = Math.floor(s / 7),
      puff = Math.floor(s / 3.5);
    if (puff !== this.lastPuff) {
      this.lastPuff = puff;
      this.wind(2100, 0.23, 0.36 / speed, this.rails);
    }
    if (joint === this.lastJoint) return;
    this.lastJoint = joint;
    for (const offset of [0, 0.128]) {
      const now = this.ctx.currentTime + offset / speed;
      const tone = this.ctx.createOscillator(),
        env = this.ctx.createGain();
      tone.type = 'triangle';
      tone.frequency.setValueAtTime(offset ? 155 : 184, now);
      tone.frequency.exponentialRampToValueAtTime(54, now + 0.1);
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.39, now + 0.006);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      tone.connect(env).connect(this.rails);
      tone.start(now);
      tone.stop(now + 0.18);
    }
  }
}
