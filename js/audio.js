/* ==========================================================
   Petualangan Pasar Nusantara — Sound Effects (Web Audio API)
   Zero external audio files needed!
   ========================================================== */

const PasarAudio = (() => {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration = 0.14, type = "sine", volume = 0.12, delay = 0) {
    const audio = ensureCtx();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isEnabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      if (enabled) this.click();
      return enabled;
    },
    click() {
      playTone(540, 0.07, "triangle", 0.08);
    },
    coin() {
      playTone(987, 0.09, "sine", 0.09, 0);
      playTone(1318, 0.14, "sine", 0.1, 0.07);
    },
    correct() {
      playTone(523.25, 0.12, "triangle", 0.12, 0);
      playTone(659.25, 0.12, "triangle", 0.12, 0.09);
      playTone(783.99, 0.18, "triangle", 0.13, 0.18);
      playTone(1046.5, 0.28, "sine", 0.12, 0.27);
    },
    wrong() {
      playTone(260, 0.16, "sawtooth", 0.06, 0);
      playTone(205, 0.24, "sawtooth", 0.06, 0.12);
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const times = [0, 0.11, 0.22, 0.34, 0.5, 0.62];
      notes.forEach((n, i) => playTone(n, i === notes.length - 1 ? 0.45 : 0.14, "triangle", 0.13, times[i]));
    }
  };
})();
