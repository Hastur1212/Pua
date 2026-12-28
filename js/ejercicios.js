// Gimnasio: todos los ejercicios por área, qué conviene tocar hoy y sesiones a medida.
import { LECCIONES } from './curso.js'; import * as S from './estado.js';
const T = (k, a, nivel, h, bpm, s, tip, x) => ({ k:'x-' + k, a, nivel:nivel - 1, s:{ t:'tab', h, bpm, s, tip, ...x } }), R = (k, a, nivel, h, bpm, pat, ch, tip, x) => ({ k:'x-' + k, a, nivel:nivel - 1, s:{ t:'ritmo', h, bpm, pat, ch, tip, ...x } });
export const EXTRA = [
  R('dos','Acordes',2,'Dos acordes, dos golpes',70,'D---D---',['Em','Am','Em','Am'],'Los dedos viajan juntos y cerca de las cuerdas.'),
  R('cuatro','Acordes',2,'Cuatro acordes abiertos',80,'D-D-D-U-',['C','Am','Dm','G'],'Entre Do y La menor el índice y el medio no se mueven.'),
  T('arpcam','Acordes',2,'Arpegia y cambia',70,'5:3 4:2 3:0 2:1 1:0 2:1 3:0 4:2 5:0 4:2 3:2 2:1 1:0 2:1 3:2 4:2 4:0 3:2 2:3 1:1 2:3 3:2 4:0 3:2 6:3 5:2 4:0 3:0 2:0 3:0 4:0 5:2','Prepara el acorde completo antes de tocar su primera nota.'),
  R('sept','Acordes',3,'Séptimas abiertas',88,'D-DU-UD-',['A7','D7','E7','A7'],'Pocos dedos, mucho sabor a blues.'),
  R('fa','Acordes',4,'Cejilla que descansa',66,'D---D-D-',['F','C','Dm','B♭'],'Afloja la mano en Do y en Re menor: ahí recuperas fuerza.'),
  R('menores','Acordes',4,'Cejillas con golpe apagado',76,'D-xUD-xU',['F♯m','Bm','E','A'],'La x sale de soltar la presión, no de levantar la mano.'),
  T('triam','Acordes',5,'La menor en tres lugares',72,'3:2+2:1+1:0*4 3:5+2:5+1:5*4 3:9+2:10+1:8*4 3:5+2:5+1:5*4','Mira cuál dedo queda más cerca de la forma siguiente.'),
  R('vuelta','Acordes',6,'Vuelta con color',84,'D--UD-U-',['Cmaj7','Am7','Dm7','G7'],'Rasguea suave: estos acordes se embarran con fuerza.'),
  T('pregunta','Oído y creación',1,'Pregunta y respuesta',72,'2:1*2 2:3*2 1:0*4 1:0*2 2:3*2 2:1*4','Cántala antes de tocarla. La segunda mitad contesta a la primera.'),
  T('martin','Oído y creación',2,'Martinillo',84,'2:1*2 2:3*2 1:0*2 2:1*2 2:1*2 2:3*2 1:0*2 2:1*2 1:0*2 1:1*2 1:3*4 1:0*2 1:1*2 1:3*4 1:3 1:5 1:3 1:1 1:0*2 2:1*2 1:3 1:5 1:3 1:1 1:0*2 2:1*2 2:1*2 3:0*2 2:1*4 2:1*2 3:0*2 2:1*4','Ya la conoces: intenta sacar la primera frase sin mirar.'),
  T('motivo','Oído y creación',3,'Un motivo que camina',80,'4:7 3:5 3:7*2 3:5 4:7 4:5*2 4:5 4:7 3:5*2 4:7 4:5 5:7*2 4:7 3:5 3:7*2 2:5 3:7 3:5*2 4:7*8','El mismo ritmo con otras notas: así nace una melodía.'),
  T('espacio','Oído y creación',4,'Deja espacio',76,'3:7*2 2:5*2 -*4 2:8 2:5 3:7*2 -*4 3:5*2 3:7*2 -*4 4:7*8','No rellenes los silencios. Cuéntalos.'),
  T('baja','Oído y creación',5,'Secuencia que baja',84,'1:3 1:1 1:0*2 1:1 1:0 2:3*2 1:0 2:3 2:1*2 2:3 2:1 2:0*2 2:1*8','Una idea de tres notas, un escalón más abajo cada vez.'),
  T('tension','Oído y creación',6,'Tensión y llegada',72,'2:5 2:6 2:9*2 1:5*4 1:7 1:8 1:7 1:5 2:9*4 2:6 2:5 3:7*2 3:9*4 1:4*2 1:5*6','El Sol♯ pide a gritos resolver en La.'),
  T('domay','Escalas',2,'Do mayor, primera posición',70,'5:3 4:0 4:2 4:3 3:0 3:2 2:0 2:1 2:1 2:0 3:2 3:0 4:3 4:2 4:0 5:3','Di el nombre de cada nota en voz alta.'),
  T('solmay','Escalas',3,'Sol mayor, primera posición',72,'6:3 5:0 5:2 5:3 4:0 4:2 4:4 3:0 3:0 4:4 4:2 4:0 5:3 5:2 5:0 6:3','El Fa♯ está en la 4.ª cuerda, traste 4.'),
  T('tresillo','Escalas',4,'Pentatónica de tres en tres',66,'6:5 6:8 5:5 6:8 5:5 5:7 5:5 5:7 4:5 5:7 4:5 4:7 4:5 4:7 3:5 4:7 3:5 3:7 3:5 3:7 2:5 3:7 2:5 2:8','Avanza tres, retrocede una. Acentúa la primera de cada grupo.',{ sub:3, cp:12 }),
  T('terceras','Escalas',5,'Do mayor por terceras',72,'5:3 4:2 4:0 4:3 4:2 3:0 4:3 3:2 3:0 2:0 3:2 2:1 2:0 2:3 2:1*2','Salta una nota y vuelve. Suena a melodía, no a escala.'),
  T('lamenor','Escalas',5,'La menor, dos octavas',80,'6:5 6:7 6:8 5:5 5:7 5:8 4:5 4:7 4:9 3:5 3:7 3:9 2:6 2:8 1:5*2','Tres notas por cuerda hasta la 3.ª. Cuida el estiramiento al traste 9.'),
  T('lamixo','Escalas',6,'La mixolidio',88,'5:0 5:2 5:4 4:0 4:2 4:4 3:0 3:2 3:2 3:0 4:4 4:2 4:0 5:4 5:2 5:0','Es La mayor con el Sol natural: rock y blues.'),
  T('diagonal','Técnica',1,'Araña en diagonal',60,'6:5 5:6 4:7 3:8 5:5 4:6 3:7 2:8 4:5 3:6 2:7 1:8 1:8 2:7 3:6 4:5','Un dedo por cuerda. Deja cada dedo puesto hasta que le toque moverse.'),
  T('saltos','Técnica',2,'Saltar cuerdas al aire',80,'6:0 4:0 5:0 3:0 4:0 2:0 3:0 1:0 1:0 3:0 2:0 4:0 3:0 5:0 4:0 6:0','Solo la mano derecha. Mira lo menos posible.'),
  T('trinos','Técnica',4,'Trinos cortos',72,'3:5 3:7h 3:5p 3:7h 3:5p 3:7h 3:5p*2 2:5 2:8h 2:5p 2:8h 2:5p 2:8h 2:5p*2','La púa toca solo la primera nota de cada cuerda.'),
  T('llegan','Técnica',4,'Slides que llegan a tiempo',70,'3:5*2 3:7s*2 3:9s*4 2:8*2 2:10s*2 2:5*4','No sueltes la presión mientras viajas.'),
  T('semis','Técnica',5,'Semicorcheas parejas',66,'6:5 6:5 6:8 6:8 5:5 5:5 5:7 5:7 4:5 4:5 4:7 4:7 3:5 3:5 3:7 3:7 2:5 2:5 2:8 2:8 1:5 1:5 1:8 1:8 1:5*8','Púa alternada estricta: abajo, arriba, abajo, arriba.',{ sub:4, cp:16 }),
  T('aire','Teoría',1,'Las seis cuerdas al aire',80,'6:0*2 5:0*2 4:0*2 3:0*2 2:0*2 1:0*2 2:0*2 3:0*2','Mi, La, Re, Sol, Si, Mi. Nómbralas mientras suenan.'),
  T('leer','Teoría',2,'Leer en las cuerdas del medio',72,'4:2*2 4:3*2 3:0*4 3:2*2 3:0*2 4:3*2 4:2*2','Lee dos notas por delante de la que tocas.'),
  R('grados','Teoría',5,'I – IV – V en Sol',84,'D-DU-UDU',['G','C','D','G'],'Di el grado, no el nombre: uno, cuatro, cinco, uno.'),
  R('negras','Ritmo',2,'Negras y corcheas',72,'D-D-DUDU',['Em','G','Em','A'],'La mano no acelera en la segunda mitad: solo toca más veces.'),
  R('suaves','Ritmo',4,'Semicorcheas suaves',70,'D-DUD-DUD-DUDUDU',['Am','F','C','G'],'Movimiento pequeño desde la muñeca.'),
];
export const TODOS = [...LECCIONES.flatMap(l => l.s.map((s, i) => ({ k:l.id + i, a:S.areaDe(l.id), nivel:l.nivel, s })).filter(x => x.s.t === 'tab' || x.s.t === 'ritmo')), ...EXTRA].map(x => ({ ...x, s:{ ...x.s, k:x.k } })).sort((a, b) => a.nivel - b.nivel);
export const GRUPOS = { acordes:['Acordes','Formas, cambios y tríadas'], ritmo:['Ritmo','Rasgueos, pulso y groove'], tecnica:['Técnica','Púa, dedos, ligados y bends'], escalas:['Escalas','Posiciones y secuencias'], teoria:['Teoría','Lectura, grados y afinaciones'], oido:['Oído y creación','Melodías, frases y silencios'] };
export const abiertos = a => TODOS.filter(x => S.abierto(x.nivel) && (!a || x.a === a));
export const rec = x => S.E.rec['t>' + x.k] || 0, logrado = x => rec(x) >= x.s.bpm;
export const hace = x => { const v = S.E.visto['e-' + x.k]; return v ? S.HOY() - v : null; };
const flojas = () => Object.keys(S.AREAS).map(a => { const l = abiertos(a); return [a, l.length ? l.reduce((t, x) => t + Math.min(1, rec(x) / x.s.bpm), 0) / l.length : 9]; }).sort((a, b) => a[1] - b[1]).map(x => x[0]);
// Tres razones distintas: casi lo logras, tu área más floja y algo que conviene no olvidar.
export function convienen() {
  const l = abiertos(), r = [], pon = (x, porque) => x && !r.some(y => y.x.k === x.k) && r.push({ x, porque }), top = Math.max(0, ...l.map(x => x.nivel)), fl = flojas();
  const casi = l.filter(x => rec(x) && !logrado(x)).sort((a, b) => rec(b) / b.s.bpm - rec(a) / a.s.bpm)[0]; if (casi) pon(casi, `Te faltan ${casi.s.bpm - rec(casi)} bpm`);
  const viejo = l.filter(x => logrado(x) && hace(x) >= 7).sort((a, b) => hace(b) - hace(a))[0]; if (viejo) pon(viejo, `Hace ${hace(viejo)} días no lo tocas`);
  for (const a of fl) { if (r.length >= 3) break; const n = l.filter(x => x.a === a && !rec(x)).sort((p, q) => Math.abs(p.nivel - top + 1) - Math.abs(q.nivel - top + 1))[0]; pon(n, a === fl[0] ? `${a}: tu área con menos avance` : `Nuevo para ti en ${a}`); }
  for (const x of l.filter(x => !logrado(x))) { if (r.length >= 3) break; pon(x, 'Sigue subiendo el tempo'); }
  for (const x of l.filter(x => rec(x) < x.s.bpm * 1.2)) { if (r.length >= 3) break; pon(x, 'Llévalo por encima de la meta'); }
  for (let i = 0; r.length < 3 && i < l.length; i++) pon(l[(S.HOY() * 7 + i) % l.length], 'Mantenlo en forma');
  return r.slice(0, 3);
}
// Sesión a medida: afinar y después lo que más falta hace en el área elegida.
export function sesion(a, min) {
  const n = { 5:2, 10:3, 20:5 }[min], cada = Math.floor((min - 1) / n), l = abiertos(a), pr = a ? [] : convienen().map(c => c.x), peso = x => { const r = rec(x) / x.s.bpm; return (r >= 1 ? 2 : r > 0 ? 0 : 1) + r * .5 - Math.min(20, hace(x) || 0) * .02 - x.nivel * .05; };
  const el = [...pr, ...[...l].sort((x, y) => peso(x) - peso(y))].filter((x, i, t) => t.findIndex(y => y.k === x.k) === i).slice(0, n);
  return [{ t:'afinador', min:1, nom:'Afina la guitarra' }, ...el.map((x, i) => ({ ...x.s, ini:S.inicio(x.k, x.s.bpm), nom:x.s.h, min:cada + (i < min - 1 - cada * n ? 1 : 0) }))];
}
// Miniatura: el dibujo de las primeras notas o golpes.
export function mini(s, leerTab) {
  if (s.t === 'ritmo') { const n = s.pat.length, w = 96 / n; return `<svg viewBox="0 0 96 48" class="mini-e" aria-hidden="true">${[...s.pat].map((c, i) => { const x = w * (i + .5), g = Math.min(6, w * .55); return c === 'D' ? `<rect x="${x - g / 2}" y="7" width="${g}" height="34" rx="${g / 2}"/>` : c === 'U' ? `<rect x="${x - g / 2}" y="17" width="${g}" height="24" rx="${g / 2}" opacity=".6"/>` : c === 'x' ? `<path d="M${x - 2.500} 27l5 5m0-5l-5 5" stroke="currentColor" stroke-width="2"/>` : `<circle cx="${x}" cy="39" r="1.500" opacity=".5"/>`; }).join('')}</svg>`; }
  const ev = leerTab(s.s), lim = (s.cp || 8) * (s.cp === 16 || s.cp === 12 ? 1 : 2), w = 92 / lim; return `<svg viewBox="0 0 96 48" class="mini-e" aria-hidden="true">${[1,2,3,4,5,6].map(c => `<path d="M0 ${c * 7.500 - 2}H96" stroke="currentColor" opacity=".22"/>`).join('')}${ev.filter(e => e.ini < lim).flatMap(e => e.notas.map(n => `<rect x="${2 + e.ini * w}" y="${n.c * 7.500 - 4.500}" width="${Math.max(4, Math.min(lim - e.ini, e.dur) * w - 1.500)}" height="5" rx="2.500"/>`)).join('')}</svg>`;
}
