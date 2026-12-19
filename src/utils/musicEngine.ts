import type { PlaylistTrack } from '../data/scrapbookData';

/**
 * Gentle Web Audio API music engine used when no external MP3 `audioSrc`
 * is dropped into /public/media/audio/ yet. Plays warm, copyright-free
 * instrumental arpeggios inspired by acoustic Bollywood cinema & felt piano.
 */

type PresetName = PlaylistTrack['melodyPreset'];

const PRESET_PATTERNS: Record<
  PresetName,
  { tempoMs: number; wave: OscillatorType; droneHz: number; notes: number[] }
> = {
  // Warm breezy romantic acoustic-piano tribute preset for Track #1
  tu_bole: {
    tempoMs: 470,
    wave: 'triangle',
    droneHz: 164.81, // E3
    notes: [
      329.63, 415.3, 493.88, 659.25, 554.37, 493.88, 415.3, 369.99,
      329.63, 440.0, 554.37, 659.25, 587.33, 493.88, 440.0, 392.0,
      369.99, 440.0, 554.37, 659.25, 739.99, 659.25, 554.37, 493.88,
      415.3, 493.88, 554.37, 659.25, 554.37, 493.88, 415.3, 329.63,
    ],
  },
  yaman: {
    tempoMs: 520,
    wave: 'triangle',
    droneHz: 146.83,
    notes: [293.66, 369.99, 415.3, 440.0, 554.37, 440.0, 369.99, 329.63, 293.66, 415.3, 493.88, 554.37, 587.33, 554.37, 440.0, 369.99],
  },
  bhupali: {
    tempoMs: 580,
    wave: 'sine',
    droneHz: 130.81,
    notes: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 261.63],
  },
  monsoon: {
    tempoMs: 620,
    wave: 'sine',
    droneHz: 110.0,
    notes: [220.0, 261.63, 329.63, 392.0, 349.23, 329.63, 293.66, 261.63, 220.0, 293.66, 349.23, 440.0, 392.0, 329.63, 261.63, 246.94],
  },
  piano_waltz: {
    tempoMs: 540,
    wave: 'triangle',
    droneHz: 130.81,
    notes: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 220.0, 329.63, 440.0, 349.23, 293.66, 392.0, 261.63, 329.63, 440.0, 392.0],
  },
  music_box: {
    tempoMs: 490,
    wave: 'sine',
    droneHz: 196.0,
    notes: [523.25, 659.25, 587.33, 783.99, 659.25, 523.25, 493.88, 659.25, 587.33, 523.25, 440.0, 523.25, 587.33, 659.25, 523.25, 392.0],
  },
  twilight_lullaby: {
    tempoMs: 680,
    wave: 'triangle',
    droneHz: 164.81,
    notes: [329.63, 392.0, 493.88, 440.0, 392.0, 329.63, 293.66, 392.0, 493.88, 587.33, 493.88, 440.0, 392.0, 329.63, 293.66, 329.63],
  },
};

class GentleMusicEngine {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private droneOsc: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private step = 0;
  private activePreset: PresetName = 'tu_bole';
  private volume = 0.24;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public start(preset: PresetName) {
    this.stop();
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;

    this.activePreset = preset;
    this.step = 0;
    const config = PRESET_PATTERNS[preset];

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = config.droneHz;
    filter.type = 'lowpass';
    filter.frequency.value = 320;
    gain.gain.value = 0.0001;
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.095, this.ctx.currentTime + 0.9);
    this.droneOsc = osc;
    this.droneGain = gain;

    const triggerNote = () => {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const freq = PRESET_PATTERNS[this.activePreset].notes[this.step % PRESET_PATTERNS[this.activePreset].notes.length];
      this.step += 1;

      const noteOsc = this.ctx.createOscillator();
      const noteFilter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      noteOsc.type = PRESET_PATTERNS[this.activePreset].wave;
      noteOsc.frequency.setValueAtTime(freq, now);

      noteFilter.type = 'lowpass';
      noteFilter.frequency.setValueAtTime(freq * 2.4, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.18, now + 0.06);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);

      noteOsc.connect(noteFilter);
      noteFilter.connect(env);
      env.connect(this.masterGain);

      noteOsc.start(now);
      noteOsc.stop(now + 1.6);
    };

    triggerNote();
    this.timerId = window.setInterval(triggerNote, config.tempoMs);
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public stop() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.droneGain && this.ctx) {
      try {
        this.droneGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
      } catch {
        // ignore teardown race
      }
    }
    if (this.droneOsc) {
      const oldOsc = this.droneOsc;
      this.droneOsc = null;
      window.setTimeout(() => {
        try {
          oldOsc.stop();
          oldOsc.disconnect();
        } catch {
          // already stopped
        }
      }, 220);
    }
    this.droneGain = null;
  }
}

export const musicEngine = new GentleMusicEngine();
