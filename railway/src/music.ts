// A chord holds the bass, fifth and three upper voices. F is D/F#, E is Em7.
const harmony = {
  G: [43, 50, 59, 62, 69],
  D: [38, 45, 57, 62, 66],
  F: [42, 50, 57, 62, 69],
  E: [40, 47, 55, 62, 67],
  C: [36, 43, 55, 59, 64],
  A: [45, 52, 60, 64, 67],
  B: [47, 54, 57, 62, 66],
  S: [38, 45, 55, 62, 69],
  H: [35, 42, 57, 63, 66], // B7
  T: [36, 43, 55, 60, 64],
};
const pitch: Record<string, number> = {
  A: 69,
  B: 71,
  C: 60,
  D: 62,
  E: 64,
  F: 66,
  G: 67,
  c: 72,
  d: 74,
  e: 76,
  f: 78,
  g: 79,
  h: 63,
};
// One cell per eighth note. A dash sustains the lead, a dot leaves a rest.
function theme(title: string, beats: number, bpm: number, phrases: [string, string][]) {
  const bars = phrases.flatMap(([changes, line]) =>
    line.split('|').map((notes, i) => ({
      notes,
      chord: harmony[changes[i] as keyof typeof harmony],
    })),
  );
  return { title, bars, seconds: (beats * 60) / bpm };
}

export const themes = [
  // 6/8, two dotted quarters per bar.
  theme('晴空慢车', 2, 60, [
    ['GFECGASD', 'B--d-A|A---F-|G--B--|e-----|..Bd-A|G-E---|...A--|..F-A-'],
    ['GFEBCGAD', 'B--d-A|A--F-D|E-G-B-|A-----|G-B-e-|d--B-G|A-G-E-|F---A-'],
    ['CDBEACSD', 'G--B-d|e-d-A-|B--F-A|G---E-|E-G-A-|B--G-E|D---G-|F--A--'],
    ['GFEBCADG', 'B--d-e|d--A-F|G-B-d-|A--F--|E-G-B-|A-G-E-|D-F-A-|G-----'],
    ['TCGDAESD', '..EG-B|c---B-|d-B-G-|A---..|E-A-ce|B--G--|..D-G-|A--F--'],
    ['ECGFCASD', '......|...E--|d---B-|A-----|G--E--|C--E-G|A-----|...D-F'],
  ]),
  // 4/4, clockwork accents against a minor-key horn line.
  theme('铜城报时', 4, 96, [
    ['EECTAGBH', 'E-.B-G.F|E--.GAB.|c--B.G--|E--...D.|A-.E-G.A|B--d-B-G|F--.D-F-|h---..F.'],
    ['ECGDACEH', 'E-G.B--d|c-.B-G--|B---.AG.|F--A.D--|E--G.A-c|B-G.E--D|E--.B-G-|F-h-.B..'],
    ['TCGDAEHH', 'c---.B-G|E-G.c--e|d--B..G-|A-F.D---|A-c.B-G-|B--.E-G.|F--.h--F|B---..F.'],
    ['EBCGACTH', 'B---..GF|D--.F--A|G-E...c-|B---..G-|A-E-c---|G---E-D-|C-E-G-c-|B---..h-'],
    ['ECGDAHEE', 'E-.B-G.F|G--.c-B-|d--B.G--|F---.A--|E--c.A-G|F-h-.F--|E-------|....G-F.'],
  ]),
  // 3/4, lilting whistle with plucked offbeats.
  theme('麦浪圆舞曲', 3, 108, [
    ['TDGECGAD', 'E-G-cB|A--F-A|B-d-BG|E---.G|e-d-cB|d--B-G|A-E-GA|F---.D'],
    ['GDCGACDG', 'G-B-dB|A-F-DA|G-E-Gc|B---AG|A-c-e-|d-c-BG|A-F-DA|G---..'],
    ['ECGDAESD', 'B-G-EB|c-e-dc|B--d-G|A---.F|E-G-Ac|B-G-E-|D-G-BA|F---.D'],
    ['AGCTDGAS', 'c---.E|B--G-D|E-G-B-|c---..|F--A-d|B-G-D-|E-A-cB|A-----'],
    ['ECGDACTD', 'G--E-B|c-B-G-|d---BG|F--D-.|E-G-A-|B--G-E|G-c-e-|d--A-F'],
    ['TCGDAEDG', 'E-G-cB|c-e-g-|d-B-GB|A---.F|A-c-e-|d-B-GE|F-A-DF|G-----'],
  ]),
  // 4/4 adagio, open intervals and a delayed bell response.
  theme('镜湖余光', 4, 64, [
    ['CGEBACSD', 'e----.d-|B-------|G---..B-|A---....|E----.G-|B--.d---|A-----G-|F---....'],
    ['GECDAGTS', 'd---.B--|G----...|E--G--B-|A---....|c---..E-|B----G--|E-----G-|D-------'],
    ['CGBEACSD', '....G-B-|d---..B-|F---.A--|G----...|E--A----|G---..E-|D---G---|A---.F--'],
    ['ECGFAEDG', 'B---.d--|e-----G-|d---.B--|A---....|c---..B-|G----.E-|F--.A---|G-------'],
  ]),
];

function score(ctx: BaseAudioContext, mix: GainNode) {
  function voice(pan: number, ...partials: number[]) {
    const stereo = ctx.createStereoPanner();
    stereo.pan.value = pan;
    stereo.connect(mix);
    const wave = ctx.createPeriodicWave(
      new Float32Array(partials.length + 1),
      Float32Array.from([0, ...partials]),
    );
    return (midi: number, at: number, level: number, duration: number, attack = 0.009, cents = 0) => {
      const osc = ctx.createOscillator(),
        amp = ctx.createGain();
      osc.setPeriodicWave(wave);
      osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
      osc.detune.value = cents;
      if (attack >= 0.03 && duration > 0.44) {
        // The pitch settles after the breath, then a small vibrato grows in.
        const curve = Float32Array.from({ length: 64 }, (_, i) => {
          const t = (duration * i) / 63;
          return (
            cents -
            13 * Math.exp(-32 * t) +
            Math.min(1, t * 2) * Math.sin(2 * Math.PI * 4.8 * t) * (attack > 0.2 ? 2.4 : 6)
          );
        });
        osc.detune.setValueCurveAtTime(curve, at, duration);
      }
      const envelope = amp.gain;
      envelope.setValueAtTime(0, at);
      envelope.linearRampToValueAtTime(level, at + attack);
      if (attack >= 0.03) {
        envelope.linearRampToValueAtTime(level * 0.8, at + duration * 0.74);
        envelope.linearRampToValueAtTime(0, at + duration);
      } else {
        envelope.exponentialRampToValueAtTime(level * 0.37, at + duration * 0.17);
        envelope.exponentialRampToValueAtTime(0.00001, at + duration);
      }
      osc.connect(amp).connect(stereo);
      osc.start(at);
      osc.stop(at + duration);
    };
  }
  const piano = voice(-0.12, 1, 0.43, 0.21, 0.11, 0.075, 0.038, 0.02, 0.007);
  const strings = voice(0.24, 1, 0.48, 0.31, 0.2, 0.09, 0.061, 0.042, 0.025, 0.012);
  const bell = voice(0.38, 1, 0.14, 0.017, 0.3, 0.013, 0.01, 0.09);
  const horn = voice(-0.16, 1, 0.84, 0.55, 0.32, 0.16, 0.065, 0.04);
  const flute = voice(0.14, 1, 0.11, 0.18, 0.025, 0.039);
  const pluck = voice(-0.35, 1, 0.5, 0.09, 0.28, 0.04, 0.16);
  const bass = voice(0, 1, 0.36, 0.12);
  // A felt beater and a short high metal tick share the valley's pulse.
  function tick(at: number, strong: boolean) {
    const osc = ctx.createOscillator(),
      amp = ctx.createGain();
    osc.frequency.setValueAtTime(strong ? 134 : 1730, at);
    osc.frequency.exponentialRampToValueAtTime(strong ? 53 : 890, at + 0.045);
    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(strong ? 0.14 : 0.036, at + 0.003);
    amp.gain.exponentialRampToValueAtTime(0.00001, at + (strong ? 0.28 : 0.07));
    osc.connect(amp).connect(mix);
    osc.start(at);
    osc.stop(at + 0.29);
  }
  return (region: number, index: number, start: number) => {
    const { bars, seconds } = themes[region];
    const { chord: c, notes } = bars[index % bars.length];
    const step = seconds / notes.length;
    const lift = index % 8 >= 4,
      cadence = index % 4 === 3;
    const beat = (i: number) => start + step * i;
    const phrase = Math.floor((index % bars.length) / 8);
    const swell = 0.84 + 0.16 * Math.sin((Math.PI * (index % 8)) / 8);
    if (region === 0) {
      const picking = lift ? [0, 1, 3, 4, 2, 1] : [0, 1, 2, 3, 2, 1];
      picking.forEach((v, i) => {
        if (i < 4 || !cadence)
          piano(
            c[v],
            beat(i) + [0, 0.013, 0.006, 0, 0.019, 0.008][i],
            [0.18, 0.1, 0.08, 0.105, 0.067, 0.054][i],
            i === 0 ? 3.5 : 2.15,
          );
      });
      if (!cadence && phrase % 2 === 0) bell(c[3] + 12, beat(2), 0.04, 2.55);
      if (phrase % 2 && (lift || cadence)) {
        flute(c[3], beat(1), 0.058, step * 2.8, 0.08);
        flute(c[2], beat(4), 0.052, step * 1.9, 0.06);
      }
    } else if (region === 1) {
      for (const i of [0, 3, 4, 7]) {
        if (cadence && i === 7) continue;
        bass(
          c[i === 0 || i === 4 ? 0 : 1],
          beat(i),
          i % 4 === 0 ? 0.21 : 0.106,
          i % 4 === 0 ? 1.6 : 0.74,
        );
      }
      const pulse = cadence ? [0, 2, 4, 6.5] : lift ? [0, 1.5, 2, 3.5, 4, 5.5, 6, 7] : [0, 2, 3.5, 4, 6];
      for (const i of pulse) tick(beat(i), i === 0 || i === 4);
      for (const i of cadence ? [2] : [2, 5, 6.5]) {
        pluck(c[2], beat(i), 0.089, 0.87);
        pluck(c[3], beat(i) + 0.014, 0.086, 0.88);
      }
      if (index % 2 === 0) bell(c[3] + 12, beat(0), 0.097, 3.7);
    } else if (region === 2) {
      bass(c[0], start, 0.184, 1.52);
      for (const i of [2, 4]) {
        pluck(c[2], beat(i) + 0.006, 0.114, 0.91);
        pluck(c[i === 2 ? 3 : 4], beat(i) + 0.032, 0.088, 1.12);
      }
      if (!cadence) piano(c[1], beat(lift ? 3.5 : 5), 0.074, 0.89);
      if (phrase === 2 || phrase === 3) {
        strings(c[1], start, 0.065, 1.1, 0.14);
        strings(c[2], beat(3), 0.04, 0.8, 0.13);
      }
    } else {
      bass(c[0], start, 0.145, 4.7, 0.47);
      [1, 2, 3, 4].forEach((v, i) => piano(c[v], beat([0, 1, 2.5, 5][i]), 0.13 - i * 0.014, 4.6));
      if (!cadence) bell(c[lift ? 2 : 3] + 12, beat(6.5), 0.068, 4.5);
      if (phrase % 2 === 1 && index % 2 === 0) {
        flute(c[2] + 12, beat(3.5), 0.042, 1.75, 0.18);
        flute(c[3] + 12, beat(6), 0.035, 1.6, 0.16);
      }
    }
    if (region !== 2 || lift)
      for (const key of c.slice(1, 4)) {
        const level = [0.035, 0.025, 0.021, 0.052][region];
        strings(key, start, level, seconds + 0.74, 0.45, -4);
        strings(key, start, level * 0.75, seconds + 0.9, 0.57, 5);
      }
    for (let i = 0; i < notes.length; i++) {
      const midi = pitch[notes[i]];
      if (!midi) continue;
      let held = 1;
      while (notes[i + held] === '-') held++;
      const at = beat(i) + 0.018,
        duration = step * held;
      if (region === 0) {
        piano(midi, at, 0.205 * swell, 2.45 + duration * 0.44);
        piano(midi, at + 0.012, 0.053, 1.76, 0.009, 4);
      } else if (region === 1) {
        horn(midi - 12, at, 0.145 * swell, duration * 0.94 + 0.075, 0.048);
        bell(midi, at, 0.062, 1.78);
      } else if (region === 2) {
        flute(midi, at, 0.109 * swell, duration * 0.93 + 0.062, 0.041);
        pluck(midi - 12, at, 0.088, 1.49);
      } else {
        bell(midi, at, 0.134 * swell, 4.9);
        piano(midi - 12, at + 0.052, 0.143, 4.8);
      }
    }
  };
}

// Change the score at the next unscheduled downbeat, leaving old notes to decay.
export class TravelMusic {
  private region = 0;
  private playBar: ReturnType<typeof score>;
  private nextBar = themes.map(() => 0);
  private nextTime = 0;
  private timer?: number;
  constructor(
    private ctx: BaseAudioContext,
    output: AudioNode,
  ) {
    const mix = ctx.createGain();
    this.warmth = ctx.createBiquadFilter();
    this.warmth.type = 'lowpass';
    this.warmth.frequency.value = 9400;
    this.warmth.Q.value = -3;
    this.warmth.connect(output);
    mix.connect(this.warmth);
    this.playBar = score(ctx, mix);
    // Stereo early reflections and a diffuse tail, shared by all voices.
    const room = ctx.createConvolver();
    const ir = ctx.createBuffer(2, Math.round(ctx.sampleRate * 1.7), ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      let smooth = 0;
      for (let i = 0; i < data.length; i++) {
        const t = i / ctx.sampleRate;
        smooth += 0.27 * (Math.random() * 2 - 1 - smooth);
        if (t > 0.032) data[i] = smooth * Math.exp(-4.45 * t);
      }
      for (const t of [0.026, 0.047, 0.071, 0.113])
        data[Math.floor((t + ch * 0.006) * ctx.sampleRate)] = 1.8;
    }
    room.buffer = ir;
    const send = ctx.createGain();
    send.gain.value = 0.42;
    mix.connect(room).connect(send).connect(this.warmth);
  }
  private warmth: BiquadFilterNode;
  private mood = 0;
  setMood(rain: number, night: number) {
    const mood = Math.round(Math.min(1, 0.76 * rain + 0.6 * night) * 32) / 32;
    if (mood === this.mood) return;
    this.mood = mood;
    this.warmth.frequency.setTargetAtTime(9400 - 7100 * mood, this.ctx.currentTime, 0.49);
  }
  scheduleThrough(end: number) {
    while (this.nextTime < end) {
      const bar = this.nextBar[this.region];
      this.playBar(this.region, bar, this.nextTime);
      this.nextBar[this.region] = (bar + 1) % themes[this.region].bars.length;
      this.nextTime += themes[this.region].seconds;
    }
  }
  setPlaying(playing: boolean) {
    if (!playing) {
      window.clearInterval(this.timer);
      this.timer = undefined;
    } else if (this.timer === undefined) {
      const schedule = () => {
        const now = this.ctx.currentTime;
        if (this.nextTime <= now) this.nextTime = now + 0.035;
        this.scheduleThrough(now + 0.72);
      };
      schedule();
      this.timer = window.setInterval(schedule, 200);
    }
  }
  setRegion(region: number) {
    if (this.region === region) return;
    this.region = region;
  }
}
