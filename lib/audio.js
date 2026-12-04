// Web Audio: soft ambient pad + footsteps. Muted until the user clicks "Sound on".
let ctx, master;
export function startAudio() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 600; lp.connect(master);
    [110, 164.8, 220.5].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f; o.detune.value = i * 5;
      const g = ctx.createGain(); g.gain.value = 0.12 / (i + 1); o.connect(g); g.connect(lp); o.start();
    });
  }
  ctx.resume();
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 2);
}
export function stopAudio() {
  if (!ctx) return;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
  setTimeout(() => ctx.suspend(), 700);
}
export function footstep() {
  if (!ctx || ctx.state !== "running") return;
  const len = ctx.sampleRate * 0.12, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const s = ctx.createBufferSource(); s.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 240;
  const g = ctx.createGain(); g.gain.value = 0.35;
  s.connect(f); f.connect(g); g.connect(master); s.start();
}
