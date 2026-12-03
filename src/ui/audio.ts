// Radio voices (speech synthesis) and the sound of the cab: squelch on every
// transmission, the air handling hum, and distant engines spooling up.

export type Speaker = 'atc' | 'pilot' | 'crew';

interface Utterance {
  text: string;
  who: Speaker;
  voice: number;
}

/** Text-to-speech radio. Pilots get distinct voices; the AIR KING gets one of their own. */
export class Radio {
  enabled = true;
  /** simulation speed: above 2x only subtitles are shown */
  speed = 1;
  private queue: Utterance[] = [];
  private speaking = false;
  private voices: SpeechSynthesisVoice[] = [];
  private synth: SpeechSynthesis | null = 'speechSynthesis' in window ? window.speechSynthesis : null;
  private watchdog = 0;

  constructor(private sfx: CabAudio) {
    if (this.synth) {
      const load = () => {
        const all = this.synth!.getVoices();
        const en = all.filter((v) => /^en[-_]/i.test(v.lang));
        // prefer natural sounding local voices, then any English voice
        en.sort((a, b) => Number(b.localService) - Number(a.localService));
        this.voices = en.length ? en : all;
      };
      load();
      this.synth.addEventListener?.('voiceschanged', load);
    }
  }

  get available() {
    return !!this.synth;
  }

  say(text: string, who: Speaker, voice: number) {
    this.sfx.squelch(who === 'atc' ? 0.7 : 1);
    if (!this.enabled || !this.synth || this.speed > 2.01) return;
    // keep the frequency current: drop stale calls instead of falling behind
    if (this.queue.length >= 2) this.queue.splice(0, this.queue.length - 1);
    this.queue.push({ text, who, voice });
    this.pump();
  }

  /** Stop talking (pause, end of shift). */
  hush() {
    this.queue.length = 0;
    this.synth?.cancel();
    this.speaking = false;
  }

  update(dt: number) {
    // some engines never fire onend: don't let the queue jam
    if (this.speaking) {
      this.watchdog += dt;
      if (this.watchdog > 12) {
        this.speaking = false;
        this.synth?.cancel();
        this.pump();
      }
    }
  }

  private pump() {
    if (this.speaking || !this.queue.length || !this.synth) return;
    const u = this.queue.shift()!;
    const ut = new SpeechSynthesisUtterance(u.text);
    const vs = this.voices;
    let rate = 1.12;
    let pitch = 1;
    if (u.who === 'atc') {
      if (vs.length) ut.voice = vs[0];
      rate = 1.08;
      pitch = 0.92;
    } else if (u.who === 'crew') {
      if (vs.length) ut.voice = vs[Math.min(vs.length - 1, 1)];
      rate = 1.05;
      pitch = 1.05;
    } else {
      if (vs.length) ut.voice = vs[(u.voice * 3 + 1) % vs.length];
      rate = 1.1 + ((u.voice * 37) % 7) * 0.035;
      pitch = 0.82 + ((u.voice * 53) % 9) * 0.05;
    }
    ut.rate = rate;
    ut.pitch = pitch;
    ut.volume = 0.95;
    this.speaking = true;
    this.watchdog = 0;
    const done = () => {
      if (!this.speaking) return;
      this.speaking = false;
      this.sfx.squelchTail();
      this.pump();
    };
    ut.onend = done;
    ut.onerror = done;
    this.synth.speak(ut);
  }
}

/** Procedural cab soundscape on WebAudio. Silent until unlocked by a tap. */
export class CabAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private jetGain: GainNode | null = null;
  private whineGain: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  muted = false;

  /** Must be called from a user gesture. */
  unlock() {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;
    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : 0.9;
    master.connect(ctx.destination);
    this.master = master;

    // one shared second of white noise
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noise = buf;

    // brown-ish noise for rumble (integrated white noise)
    const brown = ctx.createBuffer(1, len, ctx.sampleRate);
    const b = brown.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      b[i] = last * 3.5;
    }
    const loop = (buffer: AudioBuffer) => {
      const s = ctx.createBufferSource();
      s.buffer = buffer;
      s.loop = true;
      s.start();
      return s;
    };

    // air handling hum
    const hum = loop(brown);
    const humF = ctx.createBiquadFilter();
    humF.type = 'lowpass';
    humF.frequency.value = 320;
    const humG = ctx.createGain();
    humG.gain.value = 0.05;
    hum.connect(humF).connect(humG).connect(master);

    // distant jets: low rumble plus a faint turbine whine
    const jet = loop(brown);
    const jetF = ctx.createBiquadFilter();
    jetF.type = 'lowpass';
    jetF.frequency.value = 140;
    this.jetGain = ctx.createGain();
    this.jetGain.gain.value = 0;
    jet.connect(jetF).connect(this.jetGain).connect(master);
    const wh = loop(buf);
    const whF = ctx.createBiquadFilter();
    whF.type = 'bandpass';
    whF.frequency.value = 2400;
    whF.Q.value = 9;
    this.whineGain = ctx.createGain();
    this.whineGain.gain.value = 0;
    wh.connect(whF).connect(this.whineGain).connect(master);
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.05);
  }

  /** 0..1: how much engine noise reaches the cab right now. */
  setJets(level: number) {
    if (!this.ctx || !this.jetGain || !this.whineGain) return;
    const t = this.ctx.currentTime;
    this.jetGain.gain.setTargetAtTime(Math.min(1, level) * 0.5, t, 0.6);
    this.whineGain.gain.setTargetAtTime(Math.min(1, level) * 0.018, t, 0.6);
  }

  /** Short burst of band-limited noise: the key-up of a transmission. */
  squelch(k = 1) {
    if (!this.ctx || !this.master || !this.noise) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1800;
    f.Q.value = 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.06 * k, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.12);
    s.connect(f).connect(g).connect(this.master);
    s.start(t, Math.random());
    s.stop(t + 0.14);
  }

  /** Un-key: a softer, longer hiss. */
  squelchTail() {
    if (!this.ctx || !this.master || !this.noise) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 900;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.22);
    s.connect(f).connect(g).connect(this.master);
    s.start(t, Math.random());
    s.stop(t + 0.24);
  }

  /** UI feedback blip. */
  blip(kind: 'tap' | 'warn' | 'bad' | 'good' = 'tap') {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = kind === 'bad' ? 'square' : 'sine';
    const f0 = kind === 'tap' ? 1320 : kind === 'good' ? 880 : kind === 'warn' ? 620 : 300;
    o.frequency.setValueAtTime(f0, t);
    if (kind === 'good') o.frequency.setValueAtTime(1320, t + 0.08);
    if (kind === 'bad') o.frequency.setValueAtTime(220, t + 0.12);
    const v = kind === 'tap' ? 0.025 : 0.05;
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.0005, t + (kind === 'tap' ? 0.05 : 0.25));
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + 0.3);
  }

  dispose() {
    void this.ctx?.close();
    this.ctx = null;
  }
}
