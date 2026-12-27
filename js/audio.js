// Sonido sintetizado: no hay archivos de audio que descargar.
import { pulsar, hz, midisAcorde } from './teoria.js';
let ctx, sal, filtro, ruido; const cache = {}, activas = new Set();
export function motor() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const c = ctx.createDynamicsCompressor(); c.threshold.value = -14; c.connect(ctx.destination);
    sal = ctx.createGain(); sal.gain.value = 0.8; sal.connect(c);
    filtro = ctx.createBiquadFilter(); filtro.type = 'peaking'; filtro.frequency.value = 2200; filtro.gain.value = 4; filtro.connect(sal);
    ruido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state !== 'running') ctx.resume();
  return ctx;
}
export const ahora = () => motor().currentTime;
export function pastilla(p) { motor(); const v = { puente:['highshelf',1500,13], medio:['peaking',900,-4], mastil:['lowpass',1300,0], normal:['peaking',2200,4] }[p]; filtro.type = v[0]; filtro.frequency.value = v[1]; filtro.gain.value = v[2]; }
export function nota(m, t = ahora() + 0.02, { vol = 0.5, dur = 2.2, x = '' } = {}) {
  const c = motor(), b = cache[m] ||= (() => { const y = pulsar(hz(m), c.sampleRate), q = c.createBuffer(1, y.length, c.sampleRate); q.copyToChannel(y, 0); return q; })();
  const s = c.createBufferSource(), g = c.createGain(); s.buffer = b;
  if (x === 'h' || x === 'p') vol *= 0.7;
  if (x === 'n') vol *= 0.75;
  if (x === 'm') dur = Math.min(dur, 0.11);
  if (x === 'b') { s.playbackRate.setValueAtTime(1, t + 0.08); s.playbackRate.linearRampToValueAtTime(2 ** (2/12), t + 0.3); }
  if (x === 's') { s.playbackRate.setValueAtTime(2 ** (-2/12), t); s.playbackRate.linearRampToValueAtTime(1, t + 0.09); }
  g.gain.setValueAtTime(vol, t); g.gain.setValueAtTime(vol, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + 0.05);
  s.connect(g).connect(filtro); s.start(t); s.stop(t + dur + 0.06); activas.add(s); s.onended = () => activas.delete(s);
}
export function acorde(n, t = ahora() + 0.02, { dir = 'D', vol = 0.3, dur = 2.2, x = '' } = {}) {
  let m = midisAcorde(n); if (dir === 'U') m = m.slice(-4).reverse();
  m.forEach((k, i) => nota(k, t + i * (dir === 'U' ? 0.007 : 0.012), { vol, dur, x }));
}
function golpe(t, f, q, vol, dur, tipo = 'bandpass') {
  const c = motor(), s = c.createBufferSource(), g = c.createGain(), b = c.createBiquadFilter(); s.buffer = ruido; b.type = tipo; b.frequency.value = f; b.Q.value = q;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); s.connect(b).connect(g).connect(sal); s.start(t, Math.random() * 0.5); s.stop(t + dur);
}
function onda(t, f0, f1, vol, dur, tipo = 'sine') {
  const c = motor(), o = c.createOscillator(), g = c.createGain(); o.type = tipo; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + Math.min(dur, 0.12));
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(sal); o.start(t); o.stop(t + dur);
}
export const clic = (t, fuerte) => onda(t, fuerte ? 1700 : 1150, fuerte ? 1500 : 1000, fuerte ? 0.35 : 0.2, 0.05);
export const apagado = t => golpe(t, 1800, 0.8, 0.3, 0.05);
export const bat = { K: t => onda(t, 130, 45, 0.8, 0.25), S: t => { golpe(t, 1900, 0.6, 0.55, 0.16); onda(t, 220, 150, 0.2, 0.1); }, H: t => golpe(t, 8000, 0.8, 0.16, 0.045, 'highpass') };
export const bajo = (m, t, dur) => onda(t, hz(m), hz(m), 0.42, dur, 'triangle');
export const premio = () => { const t = ahora(); [64,68,71,76].forEach((m, i) => nota(m, t + i * 0.09, { vol:0.4 })); };
export const acierto = (c = 1) => { const t = ahora(), b = 71 + Math.min(c, 6); nota(b, t, { vol:.3, dur:.5 }); nota(b + 5, t + .08, { vol:.35, dur:.8 }); };
export const fallo = () => { const t = ahora(); nota(41, t, { vol:.4, dur:.1 }); nota(40, t + .11, { vol:.4, dur:.16 }); };
export const sonando = () => activas.size > 0;
export const callar = () => { activas.forEach(s => { try { s.stop(); } catch {} }); activas.clear(); };

const vivas = new Set(); export const tocando = () => vivas.size > 0;
// Secuenciador con anticipación: programa el audio antes de tiempo para que nunca se atrase.
export function secuencia({ bpm, pulso = 0.5, total = Infinity, bucle = false, swing = false, sonar, ver, fin }) {
  let i = 0, t = ahora() + 0.12, vivo = true; const tm = new Set();
  const o = { bpm, bucle, parar() { if (!vivo) return; vivo = false; clearInterval(r); tm.forEach(clearTimeout); vivas.delete(o); callar(); } };
  const luego = (f, a) => { const k = setTimeout(() => { tm.delete(k); if (vivo) f(); }, Math.max(0, (a - ctx.currentTime) * 1000)); tm.add(k); };
  const tick = () => {
    if (ctx.currentTime > t + 1) t = ctx.currentTime + 0.1; // pestaña dormida
    while (vivo && t < ctx.currentTime + 0.18) {
      if (i >= total) { if (o.bucle) i = 0; else { clearInterval(r); luego(() => { o.parar(); fin?.(); }, t); return; } }
      const d = 60 / o.bpm * pulso, tt = swing && i % 2 ? t + d / 3 : t, k = i;
      sonar?.(k, tt, d); if (ver) luego(() => ver(k), tt); i++; t += d;
    }
  };
  const r = setInterval(tick, 25); vivas.add(o); tick(); return o;
}
export const pararTodo = () => { [...vivas].forEach(s => s.parar()); if (ctx) callar(); };
