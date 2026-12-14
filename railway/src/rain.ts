// Three asynchronous layers. Short, noisy impacts excite the lower modes of
// the roof or the more brittle glass. A few split drops follow the first hit.
export class Rain {
  private bed: GainNode;
  private roof: GainNode;
  private glass: GainNode;
  private pan: StereoPannerNode;
  private amount = -1;
  private side = 0;

  constructor(
    private ctx: BaseAudioContext,
    output: AudioNode,
  ) {
    this.pan = ctx.createStereoPanner();
    this.pan.connect(output);
    this.bed = this.layer(7, 'air', output);
    this.roof = this.layer(11, 'roof', output);
    this.glass = this.layer(17, 'glass', this.pan);
  }

  private layer(seconds: number, type: 'air' | 'glass' | 'roof', target: AudioNode) {
    const rate = Math.min(24000, this.ctx.sampleRate);
    const buffer = this.ctx.createBuffer(2, seconds * rate, rate);
    const left = buffer.getChannelData(0),
      right = buffer.getChannelData(1);
    const random = Math.random;
    if (type === 'air') {
      for (const channel of [left, right]) {
        let fine = 0,
          broad = 0;
        for (let i = 0; i < channel.length; i++) {
          fine += 0.53 * (random() * 2 - 1 - fine);
          broad += 0.065 * (fine - broad);
          channel[i] =
            (fine - 0.7 * broad) * (0.18 + 0.025 * Math.sin((4 * Math.PI * i) / channel.length));
        }
      }
    } else {
      const glass = type === 'glass';
      function hit(time: number, weight: number, pan: number) {
        const first = Math.floor(time * rate);
        const f = (glass ? 1050 : 280) * (1.29 - 0.61 * weight + 0.18 * random());
        const decay = (glass ? 118 : 62) * (1.31 - 0.51 * weight);
        const gain = weight * (glass ? 0.245 : 0.2);
        let soft = 0;
        for (let j = 0; j < rate * 0.085; j++) {
          const t = j / rate,
            phase = 2 * Math.PI * f * t;
          soft += (glass ? 0.72 : 0.26) * (random() * 2 - 1 - soft);
          const strike = soft * Math.exp(-410 * t) * 1.85;
          const body =
            (Math.sin(phase) + 0.52 * Math.sin(phase * 1.57) + 0.28 * Math.sin(phase * 2.42)) *
            Math.exp(-decay * t);
          const value = 0.26 * Math.tanh(((strike + 0.53 * body) * gain * Math.min(1, t * 4900)) / 0.26);
          const at = (first + j) % left.length;
          left[at] += value * (1 - pan);
          right[at] += value * pan;
        }
      }
      for (let t = 0.03; t < seconds; t += (0.18 + random() ** 2 * 2.3) / (glass ? 9 : 24)) {
        const pan = 0.08 + random() * 0.84;
        const weight = 0.11 + random() ** 3 * 0.88;
        hit(t, weight, pan);
        if (glass && random() < 0.32) hit(t + 0.024 + random() * 0.073, weight * 0.53, pan);
      }
    }
    const source = this.ctx.createBufferSource();
    const level = this.ctx.createGain();
    level.gain.value = 0;
    source.loop = true;
    source.buffer = buffer;
    source.connect(level).connect(target);
    source.start();
    return level;
  }

  set(amount: number, side: number, at = this.ctx.currentTime) {
    if (amount === this.amount && side === this.side) return;
    const window = side !== 0;
    this.bed.gain.setTargetAtTime(amount * (window ? 0.38 : 1), at, 0.26);
    this.roof.gain.setTargetAtTime(amount * (window ? 1.45 : 0.67), at, 0.18);
    this.glass.gain.setTargetAtTime(amount ** 1.45 * (window ? 1.95 : 0.14), at, 0.14);
    this.pan.pan.setTargetAtTime(side * 0.29, at, 0.18);
    this.amount = amount;
    this.side = side;
  }
}
