// ---------------------------------------------------------------------------
// Dark Reality Audio Engine — procedural Web Audio API synthesizer
// Produces a cinematic, dark mechanical clockwork "tick / tock" every second
// with an escapement transient, sub-bass pulse, and subtle dark chamber tail.
// Zero external audio assets required.
// ---------------------------------------------------------------------------

class DarkRealityAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private convolver: ConvolverNode | null = null;
  private masterGain: GainNode | null = null;
  private wetGain: GainNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      // Master bus
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;
      this.masterGain.connect(this.ctx.destination);

      // Procedural dark-chamber reverb (0.48s low-passed impulse)
      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this.createDarkImpulse(this.ctx, 0.48, 3.2);
      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.24;
      this.convolver.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);

      // Short white-noise buffer for mechanical escapement transient
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 0.08);
      this.noiseBuffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    return this.ctx;
  }

  private createDarkImpulse(
    ctx: AudioContext,
    duration: number,
    decay: number,
  ): AudioBuffer {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const channel = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        const white = (Math.random() * 2 - 1) * env;
        // One-pole low-pass to keep the tail dark and brooding
        prev = prev * 0.78 + white * 0.22;
        channel[i] = prev;
      }
    }
    return impulse;
  }

  public async unlock(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    return ctx.state === "running";
  }

  public isRunning(): boolean {
    return this.ctx?.state === "running";
  }

  /**
   * Plays a single Dark Reality clockwork pulse.
   * Alternates subtly between crisp "tick" (even) and deeper "tock" (odd).
   */
  public playTick(isEven: boolean, volume = 0.8): boolean {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.noiseBuffer) return false;
    if (ctx.state === "suspended") {
      // Attempt silent resume; if browser blocks autoplay, caller can show unlock hint
      ctx.resume().catch(() => {});
      return false;
    }

    const now = ctx.currentTime;
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(volume, now);
    bus.connect(this.masterGain);
    if (this.convolver) {
      bus.connect(this.convolver);
    }

    // 1. Escapement metallic noise transient
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(isEven ? 2950 : 2150, now);
    filter.Q.setValueAtTime(isEven ? 4.6 : 4.0, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(isEven ? 0.52 : 0.42, now + 0.002);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(bus);
    noise.start(now);
    noise.stop(now + 0.03);

    // 2. Crisp mechanical click body (pitched transient)
    const clickOsc = ctx.createOscillator();
    clickOsc.type = "triangle";
    clickOsc.frequency.setValueAtTime(isEven ? 1780 : 1340, now);
    clickOsc.frequency.exponentialRampToValueAtTime(
      isEven ? 520 : 390,
      now + 0.018,
    );

    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(0.0001, now);
    clickGain.gain.exponentialRampToValueAtTime(isEven ? 0.28 : 0.22, now + 0.0015);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);

    clickOsc.connect(clickGain);
    clickGain.connect(bus);
    clickOsc.start(now);
    clickOsc.stop(now + 0.028);

    // 3. Dark Reality sub-bass heartbeat / monolith thud
    const subOsc = ctx.createOscillator();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(isEven ? 74 : 62, now);
    subOsc.frequency.exponentialRampToValueAtTime(32, now + 0.11);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.exponentialRampToValueAtTime(isEven ? 0.22 : 0.17, now + 0.006);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

    subOsc.connect(subGain);
    subGain.connect(bus);
    subOsc.start(now);
    subOsc.stop(now + 0.14);

    return true;
  }
}

export const darkRealityAudio = new DarkRealityAudioEngine();
