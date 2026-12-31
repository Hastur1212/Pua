// Teoría musical y procesamiento de señal. Sin DOM: se puede probar con Node.
export const NOTAS = ['Do','Do♯','Re','Re♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'];
export const CIFRADO = ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
export const AFINACIONES = {
  estandar: { n: 'Estándar', m: [40,45,50,55,59,64] },
  medio: { n: 'Medio tono abajo', m: [39,44,49,54,58,63] },
  dropd: { n: 'Drop D', m: [38,45,50,55,59,64] },
  solabierto: { n: 'Sol abierto', m: [38,43,50,55,59,62] },
  dadgad: { n: 'DADGAD', m: [38,45,50,55,57,62] },
};
const EST = AFINACIONES.estandar.m;
export const midiDe = (cuerda, traste) => EST[6 - cuerda] + traste; // cuerda 6 = Mi grave
const ARM = { 12:12, 7:19, 5:24 };
export const midiNota = (n, af = 'estandar') => AFINACIONES[af].m[6 - n.c] + (n.x === 'n' ? ARM[n.t] : n.t); // nota de una tablatura
export const hz = m => 440 * 2 ** ((m - 69) / 12);
export const midiDeHz = f => 69 + 12 * Math.log2(f / 440);
export const pc = m => ((m % 12) + 12) % 12;

// Trastes y dedos de la 6.ª a la 1.ª cuerda. x = no suena.
const A = (t, d) => ({ t: t.split(' ').map(x => (x === 'x' ? -1 : +x)), d: d.split('').map(Number) });
export const ACORDES = {
  'E': A('0 2 2 1 0 0','023100'), 'Em': A('0 2 2 0 0 0','023000'), 'A': A('x 0 2 2 2 0','001230'),
  'Am': A('x 0 2 2 1 0','002310'), 'D': A('x x 0 2 3 2','000132'), 'Dm': A('x x 0 2 3 1','000231'),
  'G': A('3 2 0 0 0 3','210003'), 'C': A('x 3 2 0 1 0','032010'),
  'Fmaj7': A('x x 3 2 1 0','003210'), 'F': A('1 3 3 2 1 1','134211'), 'Fm': A('1 3 3 1 1 1','134111'),
  'Bm': A('x 2 4 4 3 2','013421'), 'B': A('x 2 4 4 4 2','012341'), 'B♭': A('x 1 3 3 3 1','012341'),
  'F♯m': A('2 4 4 2 2 2','134111'), 'Gm': A('3 5 5 3 3 3','134111'), 'Cm': A('x 3 5 5 4 3','013421'),
  'E7': A('0 2 0 1 0 0','020100'), 'A7': A('x 0 2 0 2 0','002030'), 'D7': A('x x 0 2 1 2','000213'),
  'G7': A('3 2 0 0 0 1','320001'), 'C7': A('x 3 2 3 1 0','032410'), 'B7': A('x 2 1 2 0 2','021304'),
  'Em7': A('0 2 2 0 3 0','012030'), 'Am7': A('x 0 2 0 1 0','002010'), 'Dm7': A('x x 0 2 1 1','000211'),
  'Cmaj7': A('x 3 2 0 0 0','032000'), 'Gmaj7': A('3 2 0 0 0 2','320001'), 'Dmaj7': A('x x 0 2 2 2','000111'),
  'Cadd9': A('x 3 2 0 3 0','021030'), 'Dsus4': A('x x 0 2 3 3','000134'), 'Dsus2': A('x x 0 2 3 0','000130'),
  'Asus2': A('x 0 2 2 0 0','001200'), 'Amaj7': A('x 0 2 1 2 0','002130'), 'Csus2': A('x 3 0 0 1 3','030014'), 'G·ancla': A('3 2 0 0 3 3','210034'), 'Cadd9·ancla': A('x 3 2 0 3 3','021034'), 'Bm7♭5': A('x 2 3 2 3 x','013240'),
  'F7': A('1 3 1 2 1 1','131211'), 'Gm7': A('3 5 3 3 3 3','131111'), 'Bm7': A('x 2 4 2 3 2','013121'),
  'E5': A('0 2 2 x x x','013000'), 'A5': A('x 0 2 2 x x','001300'), 'G5': A('3 5 5 x x x','134000'),
  'C5': A('x 3 5 5 x x','013400'), 'D5': A('x 5 7 7 x x','013400'),
  'E9': A('x 7 6 7 7 x','021330'), 'D9': A('x 5 4 5 5 x','021330'), 'E7♯9': A('x 7 6 7 8 x','021340'),
  'C·A': A('x 3 5 5 5 3','013331'), 'C·G': A('8 7 5 5 5 8','321114'), 'C·E': A('8 10 10 9 8 8','134211'),
  'C·D': A('x x 10 12 13 12','001243'),
};
export const FORMULAS = { '':[0,4,7], 'm':[0,3,7], '7':[0,4,7,10], 'm7':[0,3,7,10], 'maj7':[0,4,7,11], '5':[0,7],
  'add9':[0,2,4,7], 'sus4':[0,5,7], 'sus2':[0,2,7], 'm7♭5':[0,3,6,10], '9':[0,2,4,7,10], '7♯9':[0,3,4,7,10] };
export const TIPOS = { '':'mayor','m':'menor','7':'séptima','m7':'menor séptima','maj7':'mayor séptima','5':'power chord',
  'add9':'con novena agregada','sus4':'suspendido con cuarta','sus2':'suspendido con segunda','m7♭5':'semidisminuido','9':'séptima con novena','7♯9':'séptima con novena aumentada' };
// Número de cada nota de la fórmula, contando desde la raíz.
const GRADOS = { '':[1,3,5], 'm':[1,3,5], '7':[1,3,5,7], 'm7':[1,3,5,7], 'maj7':[1,3,5,7], '5':[1,5], 'add9':[1,9,3,5], 'sus4':[1,4,5], 'sus2':[1,2,5], 'm7♭5':[1,3,5,7], '9':[1,9,3,5,7], '7♯9':[1,9,3,5,7] };
const LET = ['Do','Re','Mi','Fa','Sol','La','Si'], LP = [0,2,4,5,7,9,11];
// Escribe una nota con la letra que le toca: en La blues la quinta disminuida es Mi♭, no Re♯.
const escribe = (l, alt, semis, g) => { const i = (l + g - 1) % 7, d = (pc(LP[l] + alt + semis) - LP[i] + 18) % 12 - 6; return LET[i] + (d > 0 ? '♯'.repeat(d) : '♭'.repeat(-d)); };
export const ver = c => c.replace('·ancla', ''); // nombre que se muestra
const LETRA = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };
export function leerAcorde(n) {
  const m = n.split('·')[0].match(/^([A-G])([♯♭]?)(.*)$/);
  return { raiz: pc(LETRA[m[1]] + (m[2] === '♯' ? 1 : m[2] === '♭' ? -1 : 0)), tipo: m[3], alt: m[2] };
}
export const nombreAcorde = n => {
  const { raiz, tipo, alt } = leerAcorde(n);
  return (alt === '♭' ? NOTAS[pc(raiz + 1)] + '♭' : NOTAS[raiz]) + ' ' + TIPOS[tipo];
};
export const notasAcorde = n => { const { raiz, tipo } = leerAcorde(n); return FORMULAS[tipo].map(i => pc(raiz + i)); };
// Notas que suenan en un acorde, con su número: Cadd9 → 1 Do, 3 Mi, 5 Sol, 9 Re.
export const notasDe = n => { const { raiz, tipo, alt } = leerAcorde(n), l = 'CDEFGAB'.indexOf(n[0]), a = alt === '♯' ? 1 : alt === '♭' ? -1 : 0, s = new Set(midisAcorde(n).map(pc)); return FORMULAS[tipo].map((x, i) => ({ g:GRADOS[tipo][i], n:escribe(l, a, x, GRADOS[tipo][i]), p:pc(raiz + x) })).filter(x => s.has(x.p)).sort((p, q) => p.g - q.g); };
export const midisAcorde = n => ACORDES[n].t.map((t, i) => (t < 0 ? null : EST[i] + t)).filter(x => x !== null);

export const ESCALAS = {
  pentam: { n:'Pentatónica menor', i:[0,3,5,7,10], g:[1,3,4,5,7] }, pentaM: { n:'Pentatónica mayor', i:[0,2,4,7,9], g:[1,2,3,5,6] },
  blues: { n:'Blues', i:[0,3,5,6,7,10], g:[1,3,4,5,5,7] }, mayor: { n:'Mayor', i:[0,2,4,5,7,9,11] },
  menor: { n:'Menor natural', i:[0,2,3,5,7,8,10] }, dorico: { n:'Dórico', i:[0,2,3,5,7,9,10] },
  mixo: { n:'Mixolidio', i:[0,2,4,5,7,9,10] }, armonica: { n:'Menor armónica', i:[0,2,3,5,7,8,11] },
  lidio: { n:'Lidio', i:[0,2,4,6,7,9,11] }, frigio: { n:'Frigio', i:[0,1,3,5,7,8,10] },
};

// Nombres de una escala con la raíz (♯ o ♭) que necesite menos alteraciones.
export const deletrea = (raiz, esc) => { const { i, g } = ESCALAS[esc]; return LP.flatMap((p, l) => [0, 1, -1].filter(a => pc(p + a) === pc(raiz)).map(a => i.map((x, k) => escribe(l, a, x, g ? g[k] : k + 1)))).sort((a, b) => a.join('').replace(/[^♯♭]/g, '').length - b.join('').replace(/[^♯♭]/g, '').length)[0]; };

// "6:0 5:2h*2 6:0+5:2*4 -*2" → notas con inicio y duración en corcheas.
// Sufijos: n armónico natural, t tapping, b bending, h ligado ascendente, p ligado descendente, s slide, m palm mute
export function leerTab(s) {
  let ini = 0;
  return s.trim().split(/\s+/).filter(x => x !== '|').map(tok => {
    const [cuerpo, d] = tok.split('*'), dur = +(d || 1), ev = { ini, dur, notas: [] };
    ini += dur;
    if (cuerpo !== '-') ev.notas = cuerpo.split('+').map(n => {
      const m = n.match(/^([1-6]):(\d+)([bhpsmnt]?)$/);
      if (!m) throw new Error('Tab inválida: ' + n);
      return { c: +m[1], t: +m[2], x: m[3] };
    });
    return ev;
  });
}

// Cuerda pulsada (Karplus-Strong) con afinación fraccional.
export function pulsar(f, sr, dur = 2.4) {
  const N = Math.floor(sr * dur), y = new Float32Array(N), D = sr / f - 0.5, i = Math.floor(D), fr = D - i;
  const g = 0.5 ** (1 / (f * (f < 150 ? 1.1 : f < 350 ? 0.8 : 0.5)));
  let lp = 0, s = 1234567;
  for (let n = 0; n < i; n++) { s = (s * 16807) % 2147483647; lp += 0.55 * ((s / 1073741823.5 - 1) - lp); y[n] = lp; }
  let med = 0; for (let n = 0; n < i; n++) med += y[n] / i;
  for (let n = 0; n < i; n++) y[n] -= med;
  for (let n = i; n < N; n++) {
    const a = y[n - i], b = n > i ? y[n - i - 1] : 0, c = n > i + 1 ? y[n - i - 2] : 0;
    y[n] = g * 0.5 * ((1 - fr) * a + b + fr * c);
  }
  let mx = 0; for (const v of y) mx = Math.max(mx, Math.abs(v));
  const fin = Math.floor(sr * 0.05);
  for (let n = 0; n < N; n++) y[n] *= 0.9 / mx * Math.min(1, (N - n) / fin);
  return y;
}

// Detección de tono (YIN). Devuelve Hz o 0.
export function detectarTono(b, sr, min = 65, max = 1100) {
  let e = 0; for (const v of b) e += v * v;
  if (Math.sqrt(e / b.length) < 0.006) return 0;
  const T = Math.min(Math.floor(sr / min), b.length >> 1), W = b.length - T, d = new Float32Array(T + 1), t0 = Math.floor(sr / max);
  let suma = 0; d[0] = 1;
  const c = new Float32Array(T + 1); c[0] = 1;
  for (let t = 1; t <= T; t++) {
    let s = 0; for (let j = 0; j < W; j += 2) { const q = b[j] - b[j + t]; s += q * q; }
    d[t] = s; suma += s; c[t] = suma ? s * t / suma : 1;
  }
  let t = t0;
  while (t < T && c[t] > 0.15) t++;
  if (t >= T) return 0;
  while (t + 1 < T && c[t + 1] < c[t]) t++;
  const a = d[t - 1], m = d[t], z = d[t + 1], den = a + z - 2 * m;
  return sr / (t + (den ? (a - z) / (2 * den) : 0));
}

// Energía por nota (12 clases) a partir de magnitudes de FFT.
export function cromas(mag, sr, fft) {
  const v = new Float32Array(12), df = sr / fft;
  for (let k = Math.ceil(75 / df); k * df < 1000 && k < mag.length - 1; k++) {
    if (mag[k] < mag[k - 1] || mag[k] < mag[k + 1]) continue;
    const m = midiDeHz(k * df), r = Math.round(m);
    if (Math.abs(m - r) < 0.4) v[pc(r)] += Math.sqrt(mag[k]);
  }
  return v;
}
export function parecido(v, notas) {
  let en = 0, tot = 0; v.forEach((x, i) => { tot += x * x; if (notas.includes(i)) en += x; });
  return tot ? en / Math.sqrt(tot * notas.length) : 0;
}
