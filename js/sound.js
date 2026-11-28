/*
 * Sons d'interface générés en direct (Web Audio), sans fichier à charger.
 * Le son démarre au premier geste de l'utilisateur, comme l'exigent les navigateurs.
 */
window.UISound = (() => {
  let ctx = null;
  let master = null;
  let enabled = localStorage.getItem("yms-sound") !== "off";
  let lastHover = 0;

  function ensure() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.35;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone({ freq = 880, to = null, dur = 0.08, type = "sine", gain = 0.2, delay = 0 }) {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  function noise({ dur = 0.4, from = 400, to = 4000, gain = 0.12, q = 1.2 }) {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime;
    const len = Math.floor(c.sampleRate * dur);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = "bandpass";
    f.Q.value = q;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(master);
    src.start(t);
  }

  return {
    get enabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      localStorage.setItem("yms-sound", enabled ? "on" : "off");
      if (enabled) this.click();
      return enabled;
    },
    unlock: ensure,
    hover() {
      const now = performance.now();
      if (now - lastHover < 60) return;
      lastHover = now;
      tone({ freq: 1500, to: 1800, dur: 0.05, gain: 0.05, type: "triangle" });
    },
    click() {
      tone({ freq: 520, to: 980, dur: 0.09, gain: 0.16, type: "triangle" });
      tone({ freq: 1320, dur: 0.07, gain: 0.07, delay: 0.05 });
    },
    open() {
      noise({ dur: 0.5, from: 300, to: 5000, gain: 0.14 });
      tone({ freq: 220, to: 660, dur: 0.35, gain: 0.08, type: "sine" });
    },
    close() {
      noise({ dur: 0.35, from: 4000, to: 300, gain: 0.1 });
      tone({ freq: 660, to: 260, dur: 0.25, gain: 0.06 });
    },
    intro() {
      [392, 523.25, 659.25, 783.99].forEach((f, i) => tone({ freq: f, dur: 0.5, gain: 0.07, delay: i * 0.08, type: "sine" }));
    },
  };
})();
