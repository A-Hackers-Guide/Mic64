// Procedural Web Audio SFX. Original tones only.
(function () {
  const Audio = window.Mic64Audio = {
    ctx: null,
    master: null,
    enabled: true,
    volume: 0.7,
    _unlocked: false,

    init() {
      if (this.ctx) return;
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new Ctx();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.volume;
        this.master.connect(this.ctx.destination);
      } catch (e) {
        this.ctx = null;
      }
    },

    unlock() {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this._unlocked = true;
    },

    setVolume(v) {
      this.volume = v;
      if (this.master) this.master.gain.value = v;
    },

    setEnabled(b) { this.enabled = b; },

    _env(dur, attack = 0.005, release = 0.08, peak = 0.7) {
      const g = this.ctx.createGain();
      const t = this.ctx.currentTime;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(peak, t + attack);
      g.gain.linearRampToValueAtTime(0, t + dur + release);
      return g;
    },

    tone({ type = 'sine', freq = 440, dur = 0.08, peak = 0.3, slide = 0, filter = null }) {
      if (!this.enabled) return;
      this.init(); if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(1, freq + slide), t + dur);
      const g = this._env(dur, 0.005, 0.06, peak);
      let chain = osc.connect(g);
      if (filter) {
        const bi = this.ctx.createBiquadFilter();
        bi.type = filter.type || 'lowpass';
        bi.frequency.value = filter.freq || 1200;
        g.disconnect(); g.connect(bi); bi.connect(this.master);
      } else {
        g.connect(this.master);
      }
      osc.start(t);
      osc.stop(t + dur + 0.15);
    },

    noise({ dur = 0.08, peak = 0.15, filterFreq = 1500, filterType = 'bandpass', Q = 2 }) {
      if (!this.enabled) return;
      this.init(); if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * dur, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const g = this._env(dur, 0.005, 0.05, peak);
      const bi = this.ctx.createBiquadFilter();
      bi.type = filterType; bi.frequency.value = filterFreq; bi.Q.value = Q;
      src.connect(bi); bi.connect(g); g.connect(this.master);
      src.start(t);
    },

    // --- Named SFX palette (original, not copyrighted) ---
    sfxHover() { this.tone({ type: 'sine', freq: 620, dur: 0.05, peak: 0.08 }); },
    sfxSelect() {
      this.tone({ type: 'triangle', freq: 320, dur: 0.1, peak: 0.25, slide: 400 });
      setTimeout(() => this.tone({ type: 'sine', freq: 880, dur: 0.14, peak: 0.18 }), 70);
    },
    sfxBack() { this.tone({ type: 'triangle', freq: 440, dur: 0.1, peak: 0.2, slide: -180 }); },
    sfxConfirm() {
      this.tone({ type: 'sine', freq: 523, dur: 0.1, peak: 0.25 });
      setTimeout(() => this.tone({ type: 'sine', freq: 784, dur: 0.14, peak: 0.25 }), 80);
      setTimeout(() => this.tone({ type: 'sine', freq: 1046, dur: 0.2, peak: 0.2 }), 170);
    },
    sfxPowerOn() {
      // Original "spin-up" sweep: low sine rising + filtered noise swell
      if (!this.enabled) return;
      this.init(); if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(70, t);
      osc.frequency.exponentialRampToValueAtTime(380, t + 1.4);
      const bi = this.ctx.createBiquadFilter();
      bi.type = 'lowpass';
      bi.frequency.setValueAtTime(300, t);
      bi.frequency.linearRampToValueAtTime(2800, t + 1.4);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.28, t + 0.6);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
      osc.connect(bi); bi.connect(g); g.connect(this.master);
      osc.start(t); osc.stop(t + 1.9);
      // Shimmer
      setTimeout(() => this.tone({ type: 'sine', freq: 1200, dur: 0.6, peak: 0.1 }), 900);
      setTimeout(() => this.tone({ type: 'sine', freq: 1600, dur: 0.6, peak: 0.08 }), 1050);
      setTimeout(() => this.tone({ type: 'sine', freq: 2000, dur: 0.8, peak: 0.06 }), 1200);
    },
    sfxBlip() { this.tone({ type: 'square', freq: 900, dur: 0.03, peak: 0.1 }); },
    sfxError() {
      this.tone({ type: 'sawtooth', freq: 180, dur: 0.14, peak: 0.25 });
      setTimeout(() => this.tone({ type: 'sawtooth', freq: 140, dur: 0.18, peak: 0.25 }), 120);
    },
  };

  // auto-unlock on first gesture
  const unlock = () => { Audio.unlock(); window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock); };
  window.addEventListener('pointerdown', unlock);
  window.addEventListener('keydown', unlock);
})();
