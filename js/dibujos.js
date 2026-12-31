// Diagramas en SVG: acordes, mástil y tablatura.
import { ACORDES, ESCALAS, NOTAS, midiDe, pc, leerTab, deletrea, ver } from './teoria.js';
import { E } from './estado.js';
export function dibAcorde(n, { titulo = true } = {}) {
  const { t, d } = ACORDES[n], z = E.zurdo, mx = Math.max(...t), base = mx > 4 ? Math.min(...t.filter(x => x > 0)) : 1;
  const X = i => 24 + (z ? 5 - i : i) * 17, Y = f => 34 + (f - base + 0.5) * 22; let s = '';
  for (let i = 0; i < 6; i++) s += `<line x1="${X(i)}" x2="${X(i)}" y1="34" y2="122" class="cu" stroke-width="${2.6 - i * 0.3}"/>`;
  for (let f = 0; f < 5; f++) s += `<line x1="24" x2="109" y1="${34 + f * 22}" y2="${34 + f * 22}" class="${f === 0 && base === 1 ? 'cej' : 'tr'}"/>`;
  if (base > 1) s += `<text x="${z ? 126 : 7}" y="49" class="mini">${base}</text>`;
  for (const k of new Set(d.filter(Boolean))) { // cejillas: mismo dedo y mismo traste en varias cuerdas
    const q = d.map((v, i) => (v === k ? i : -1)).filter(i => i >= 0);
    if (q.length > 1 && q.every(i => t[i] === t[q[0]])) s += `<line x1="${X(q[0])}" x2="${X(q.at(-1))}" y1="${Y(t[q[0]])}" y2="${Y(t[q[0]])}" class="barra"/>`;
  }
  t.forEach((f, i) => { s += f < 0 ? `<text x="${X(i)}" y="27" class="mini">×</text>` : f === 0 ? `<circle cx="${X(i)}" cy="23" r="4.5" class="aire"/>` : `<circle cx="${X(i)}" cy="${Y(f)}" r="8.6" class="ded"/><text x="${X(i)}" y="${Y(f) + 4}" class="num">${d[i]}</text>`; });
  return `<figure class="acorde">${titulo ? `<figcaption>${ver(n)}</figcaption>` : ''}<svg viewBox="0 0 133 128" role="img" aria-label="Diagrama de ${ver(n)}">${s}</svg></figure>`;
}
export function dibNeck({ dots = [], esc, raiz, de = 0, a = 12, activo = false, tonos = null }) {
  const W = 62, H = 27, z = E.zurdo, ini = Math.max(de, 1), nc = a - ini + 1, izq = de === 0 ? 44 : 14, w = izq + nc * W + 12, alto = 6 * H + 26, fx = x => (z ? w - x : x);
  const cx = f => fx(f === 0 ? 20 : izq + (f - ini + 0.5) * W), cy = c => 6 + (c - 0.5) * H;
  let s = `<rect x="${z ? w - izq - nc * W : izq}" y="2" width="${nc * W}" height="${6 * H + 8}" rx="3" class="mad"/>`;
  for (let f = ini; f <= a; f++) {
    if ([3,5,7,9,15].includes(f)) s += `<circle cx="${cx(f)}" cy="${6 + 3 * H}" r="6" class="inc"/>`;
    if (f === 12) s += `<circle cx="${cx(f)}" cy="${6 + 2 * H}" r="6" class="inc"/><circle cx="${cx(f)}" cy="${6 + 4 * H}" r="6" class="inc"/>`;
    s += `<text x="${cx(f)}" y="${alto - 3}" class="mini">${f}</text><line x1="${fx(izq + (f - ini + 1) * W)}" x2="${fx(izq + (f - ini + 1) * W)}" y1="2" y2="${6 * H + 10}" class="metal"/>`;
  }
  s += `<line x1="${fx(izq)}" x2="${fx(izq)}" y1="2" y2="${6 * H + 10}" class="${de === 0 ? 'hueso' : 'metal'}"/>`;
  for (let c = 1; c <= 6; c++) s += `<line x1="${fx(de === 0 ? 34 : izq)}" x2="${fx(izq + nc * W + 6)}" y1="${cy(c)}" y2="${cy(c)}" class="cue" stroke-width="${0.9 + c * 0.35}"/>`;
  const nom = esc && deletrea(raiz, esc); if (esc) for (let c = 6; c >= 1; c--) for (let f = de; f <= a; f++) { const p = pc(midiDe(c, f)), k = ESCALAS[esc].i.indexOf(pc(p - raiz)); if (k >= 0) dots = [...dots, [c, f, nom[k], k === 0]]; }
  for (const [c, f, tx, r] of dots) s += `<g class="p ${r ? 'raiz' : ''} ${tonos?.includes(pc(midiDe(c, f))) ? 'tono' : ''}"><circle cx="${cx(f)}" cy="${cy(c)}" r="12.4"/><text x="${cx(f)}" y="${cy(c) + 4}" class="${tx.length > 3 ? 'ch' : ''}">${tx}</text></g>`;
  if (activo) for (let c = 1; c <= 6; c++) for (let f = de; f <= a; f++) s += `<rect data-c="${c}" data-f="${f}" x="${cx(f) - (f ? W / 2 : 20)}" y="${cy(c) - H / 2}" width="${f ? W : 36}" height="${H}" class="toca" tabindex="0" role="button" aria-label="Cuerda ${c}, traste ${f}"/>`;
  return `<div class="scroll"><svg class="neck" viewBox="0 0 ${w} ${alto}" style="width:100%;max-width:${w * 1.9}px;min-width:${Math.min(w, 330 + Math.max(0, nc - 5) * 44)}px" role="img" aria-label="Diapasón, de la 1.ª cuerda arriba a la 6.ª abajo">${s}</svg></div>`;
}
export const PXT = 34;
// Pentagrama en clave de sol. La guitarra se escribe una octava arriba de como suena.
const DIA = [0,0,1,1,2,3,3,4,4,5,5,6];
export function dibPenta(ms, nombres = true) {
  const w = 74 + ms.length * 46, y = p => 74 - p * 6; let s = '';
  for (let l = 0; l < 5; l++) s += `<line x1="6" x2="${w - 6}" y1="${y(l * 2)}" y2="${y(l * 2)}" class="lt"/>`;
  s += '<path class="clave" d="M33 62c-6 0-8-8-1-9 9-1 12 13 1 15-13 1-16-14-7-23 7-7 11-12 9-20-1-5-6-3-7 4-1 9 6 34 7 47 0 8-9 8-9 3"/>';
  ms.forEach((m, i) => { const p = Math.floor((m + 12) / 12) * 7 + DIA[pc(m)] - 37, x = 78 + i * 46; for (let l = -2; l >= p; l -= 2) s += `<line x1="${x - 13}" x2="${x + 13}" y1="${y(l)}" y2="${y(l)}" class="lt"/>`; for (let l = 10; l <= p; l += 2) s += `<line x1="${x - 13}" x2="${x + 13}" y1="${y(l)}" y2="${y(l)}" class="lt"/>`;
    s += `<ellipse cx="${x}" cy="${y(p)}" rx="7.600" ry="5.600" transform="rotate(-18 ${x} ${y(p)})" class="cab"/><path d="${p < 4 ? `M${x + 7} ${y(p) - 2}v-34` : `M${x - 7} ${y(p) + 2}v34`}" class="pla"/>${nombres ? `<text x="${x}" y="122" class="mini">${NOTAS[pc(m)]}</text>` : ''}`; });
  return `<svg class="penta" viewBox="0 0 ${w} ${nombres ? 128 : 112}" style="max-width:${w * 1.5}px" role="img" aria-label="Pentagrama">${s}</svg>`;
}
export const dibFiguras = () => { const N = (x, h) => `<ellipse cx="${x}" cy="30" rx="8" ry="6" transform="rotate(-18 ${x} 30)" class="${h ? 'hue' : 'cab'}"/>`, L = [['Redonda',4,N(20,1)],['Blanca',2,N(20,1) + '<path d="M27.500 28V4" class="pla"/>'],['Negra',1,N(20) + '<path d="M27.500 28V4" class="pla"/>'],['Corchea',.5,N(20) + '<path d="M27.500 28V4c2 8 9 8 8 17" class="pla"/>']];
  return `<div class="figs">${L.map(([n, d, g]) => `<div><svg viewBox="0 0 42 40" aria-hidden="true">${g}</svg><b>${n}</b><span><i style="width:${d * 25}%"></i></span><small>${d === .5 ? 'medio pulso' : d === 1 ? '1 pulso' : d + ' pulsos'}</small></div>`).join('')}</div>`; };
export function dibTab(txt, cp = 8) {
  const ev = leerTab(txt), tot = ev.at(-1).ini + ev.at(-1).dur, w = tot * PXT + 46, y = c => 16 + (c - 1) * 19; let s = '';
  for (let c = 1; c <= 6; c++) s += `<line x1="26" x2="${w}" y1="${y(c)}" y2="${y(c)}" class="lt"/><text x="11" y="${y(c) + 4}" class="mini">${'eBGDAE'[c - 1]}</text>`;
  for (let b = 0; b <= tot; b += cp) s += `<line x1="${26 + b * PXT}" x2="${26 + b * PXT}" y1="16" y2="111" class="bar"/>`;
  s += `<rect class="cursor" x="28" y="6" width="${PXT - 4}" height="115" rx="6"/>`;
  ev.forEach((e, k) => { const x = 26 + e.ini * PXT + PXT / 2; s += `<g class="nt" data-k="${k}">` + (e.notas.length ? '' : `<text x="${x}" y="${y(3) + 14}" class="sil">–</text>`) + e.notas.map(n => `<rect x="${x - 10}" y="${y(n.c) - 9}" width="20" height="18" rx="6"/><text x="${x}" y="${y(n.c) + 5}">${n.t}</text>`).join('') + (e.notas[0]?.x ? `<text x="${x}" y="137" class="tec">${{ b:'bend', h:'h', p:'p', s:'slide', m:'P.M.', n:'arm.', t:'T' }[e.notas[0].x]}</text>` : '') + '</g>'; });
  return `<div class="scroll tab"><svg viewBox="0 0 ${w} 142" style="width:${w}px;max-width:none" role="img" aria-label="Tablatura">${s}</svg></div>`;
}
const trazo = d => `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true">${d}</svg>`;
export const IC = {
  pua: '<svg viewBox="0 0 40 44" class="logo" aria-hidden="true"><path d="M20 43C13 43 1 20 1 11 1 4 10 1 20 1s19 3 19 10c0 9-12 32-19 32Z"/><path d="M12 12v9M17.300 9v17M22.700 9v17M28 12v9" class="r"/></svg>',
  ruta: trazo('<path d="M3 8h18M3 16h18M8 4v16M16 4v16"/><circle cx="12" cy="8" r="2.200" class="f"/>'), practica: trazo('<circle cx="12" cy="13" r="8"/><path d="M12 13V8.500M9.500 2.500h5"/>'),
  juegos: trazo('<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500" class="f"/><circle cx="17.500" cy="16" r="2.500" class="f"/>'), herramientas: trazo('<path d="M12 13v8M7 3v5a5 5 0 0 0 10 0V3"/>'),
  perfil: trazo('<path d="M12 3l2.700 5.600 6.200.8-4.500 4.300 1.100 6.100L12 16.900 6.500 19.800l1.100-6.100L3.100 9.400l6.200-.8z"/>'), play: trazo('<path d="M7 4.500v15l13-7.500z" class="f"/>'), alto: trazo('<rect x="6" y="6" width="12" height="12" rx="2" class="f"/>'),
  mic: trazo('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'), x: trazo('<path d="M6 6l12 12M18 6L6 18"/>'), ok: trazo('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),
  candado: trazo('<rect x="5" y="11" width="14" height="9" rx="2" class="f"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'), fuego: trazo('<path d="M12 3c1 4 5.500 5.500 5.500 11a5.500 5.500 0 0 1-11 0c0-2.500 1.500-3.500 2-5.500 1.500.8 2 2 2 3C12 9.500 12.500 6.500 12 3Z" class="f"/>'),
  estrella: trazo('<path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.300l-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.9z" class="f"/>'),
};
IC.puas = '<svg viewBox="0 0 40 44" class="ic pu" aria-hidden="true"><path d="M20 43C13 43 1 20 1 11 1 4 10 1 20 1s19 3 19 10c0 9-12 32-19 32Z" class="f"/></svg>';
IC.flecha = trazo('<path d="M12 5v14M6 13l6 6 6-6"/>'); IC.libro = trazo('<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>'); IC.duda = trazo('<path d="M8.500 9a3.500 3.500 0 1 1 5 3.200c-1 .5-1.500 1.200-1.500 2.300M12 18.500v.1"/>');
export const estrellas = n => `<span class="est" aria-label="${n} de 3 estrellas">${[1,2,3].map(k => `<i class="${k <= n ? 'si' : ''}">${IC.estrella}</i>`).join('')}</span>`;

// Cuenta desde la raíz: una casilla por nota, con las que forman el acorde resaltadas.
export const dibCuenta = ({ n, on, nueva }) => `<ol class="conteo">${n.split(' ').map((x, i) => `<li class="${on.includes(i + 1) ? 'on' : ''} ${nueva === i + 1 ? 'nueva' : ''}"><b>${i + 1}</b><span>${x}</span></li>`).join('')}</ol>`;
