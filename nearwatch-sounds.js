// Alert tones for the Nearwatch demo, synthesised with the Web Audio API so no audio files are needed.
// Browsers only allow sound after the viewer has clicked or tapped the page, so call unlock() from a click handler.
(function () {
  'use strict';

  let ctx = null;
  let enabled = true;
  let lastSirenAt = -10;

  function context() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!ctx) ctx = new AudioCtor();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function voice(c, { type = 'sine', at, dur, freq, vol = 0.16, glide }) {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, at);
    if (glide) glide(osc.frequency, at);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(vol, at + 0.02);
    gain.gain.setValueAtTime(vol, at + dur - 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    osc.connect(gain).connect(c.destination);
    osc.start(at);
    osc.stop(at + dur + 0.05);
  }

  const PATTERNS = {
    // Rising and falling wail: the most urgent alert (Emergency Warning).
    siren(c, at) {
      const wail = (f, t) => { for (let i = 0; i < 6; i++) f.linearRampToValueAtTime(i % 2 ? 620 : 1150, t + 0.55 * (i + 1)); };
      voice(c, { type: 'triangle', at, dur: 3.3, freq: 620, vol: 0.24, glide: wail });
      voice(c, { type: 'sine', at, dur: 3.3, freq: 310, vol: 0.08, glide: (f, t) => { for (let i = 0; i < 6; i++) f.linearRampToValueAtTime(i % 2 ? 310 : 575, t + 0.55 * (i + 1)); } });
    },
    // Two bursts of short beeps: a change that needs attention right now (the eye of a cyclone).
    attention(c, at) {
      [0, 0.2, 0.4, 0.95, 1.15, 1.35].forEach(d => voice(c, { type: 'square', at: at + d, dur: 0.13, freq: 988, vol: 0.06 }));
    },
    // Falling two-note chime: a new Watch and Act or an easing of conditions.
    chime(c, at) {
      voice(c, { at, dur: 0.4, freq: 880, vol: 0.18 });
      voice(c, { at: at + 0.42, dur: 0.6, freq: 660, vol: 0.18 });
    },
    // Single soft ping: Advice.
    ping(c, at) {
      voice(c, { at, dur: 0.5, freq: 1320, vol: 0.12 });
    }
  };

  window.NearwatchSounds = {
    unlock() { context(); },
    play(kind) {
      if (!enabled || !PATTERNS[kind]) return;
      const c = context();
      if (!c) return;
      if (kind === 'siren') {
        if (c.currentTime - lastSirenAt < 3.2) return;
        lastSirenAt = c.currentTime;
      }
      PATTERNS[kind](c, c.currentTime + 0.03);
    },
    setEnabled(value) { enabled = Boolean(value); },
    isEnabled() { return enabled; }
  };
})();
