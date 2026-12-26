// El audio se analiza en el dispositivo y nunca se graba ni se envía.
import { motor } from './audio.js';
import { detectarTono, cromas } from './teoria.js';
let flujo, onda, espec, src, buf, mag; export const mic = { on:false };
export async function abrir() {
  if (mic.on) return;
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('sin');
  flujo = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:false, noiseSuppression:false, autoGainControl:false } });
  const c = motor(); src = c.createMediaStreamSource(flujo);
  onda = c.createAnalyser(); onda.fftSize = 4096; espec = c.createAnalyser(); espec.fftSize = 16384; espec.smoothingTimeConstant = 0.35;
  src.connect(onda); src.connect(espec); buf = new Float32Array(4096); mag = new Float32Array(espec.frequencyBinCount); mic.on = true;
}
export function cerrar() { if (!mic.on) return; mic.on = false; src.disconnect(); flujo.getTracks().forEach(t => t.stop()); }
export function tono() { onda.getFloatTimeDomainData(buf); return detectarTono(buf, motor().sampleRate); }
export function nivel() { onda.getFloatTimeDomainData(buf); let e = 0; for (const v of buf) e += v * v; return Math.sqrt(e / buf.length); }
export function croma() { espec.getFloatFrequencyData(mag); return cromas(mag.map(d => (d < -95 ? 0 : 10 ** (d / 20))), motor().sampleRate, 16384); }
export const motivo = e => e?.name === 'NotFoundError' ? 'No encontré ningún micrófono conectado.' : 'El micrófono no está disponible aquí. Revisa el permiso del navegador; mientras tanto, todo lo demás funciona sin él.';
