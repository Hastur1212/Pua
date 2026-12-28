// Medallas por familias, medallas secretas y reto de la semana. Todo se calcula de lo que ya se guarda: nada se pierde al unir dispositivos.
import { LECCIONES, NIVELES } from './curso.js'; import * as S from './estado.js'; import { ACABADOS, GOLPEADORES, MASTILES } from './guitarra.js';
const vals = (o, p) => Object.entries(o).filter(([k]) => k.startsWith(p)).map(([, v]) => v), DIA = 864e5, num = f => Math.round(Date.parse(f + 'T12:00:00Z') / DIA);
export const EJERCICIOS = LECCIONES.flatMap(l => l.s.map((s, i) => ({ k:l.id + i, bpm:s.bpm, t:s.t })).filter(s => s.t === 'tab' || s.t === 'ritmo'));
// La racha más larga de la historia, con la misma regla de la racha actual: un descanso cada siete días.
export function mejorRacha(dias) {
  const d = Object.keys(dias).filter(k => dias[k].pts > 0).map(num).sort((a, b) => a - b); let n = 0, desc = 7, m = 0, u = null;
  for (const x of d) { if (u !== null && x - u === 1) { n++; desc++; } else if (u !== null && x - u === 2 && desc >= 7) { n++; desc = 1; } else { n = 1; desc = 7; } u = x; m = Math.max(m, n); }
  return m;
}
export function sumas(dias) { const h = {}; let seg = 0, n = 0, ok = 0; for (const d of Object.values(dias)) { seg += d.seg; if (d.pts > 0) n++; for (const k in d.h) if (k.startsWith('ok-')) ok++; else h[k] = (h[k] || 0) + d.h[k]; } return { h, min:Math.floor(seg / 60), dias:n, ok }; }
const PIEZAS = [...Object.keys(ACABADOS), ...Object.keys(GOLPEADORES).map(k => 'g-' + k), ...Object.keys(MASTILES).map(k => 'm-' + k)].filter(k => S.costo(k) > 0).length;
export function datos(e = S.E) { const s = sumas(e.dias), c = vals(e.rec, 'c>'), l = Object.values(e.lec); return { ...s, e, racha:mejorRacha(e.dias), cambio:Math.max(0, ...c), parejas:c.filter(v => v >= 30).length, lec:l.length, tres:l.filter(v => v === 3).length, niv:NIVELES.filter(n => n.l.every(x => e.lec[x.id])).length, tempo:EJERCICIOS.filter(x => (e.rec['t>' + x.k] || 0) >= x.bpm).length, est:vals(e.rec, 't>est-').filter(v => v > 0).length, tiene:Object.keys(e.tiene).length }; }
const n = (u, p) => m => `${m.toLocaleString('es-CO')} ${m === 1 ? u : p}`;
// id, nombre, icono, qué se cuenta, metas, cómo se dice cada meta
export const FAMILIAS = [
  ['racha','Sin apagar el amplificador','fuego', d => d.racha, [3,7,30,100,365], n('día de racha','días de racha')],
  ['horas','Horas de vuelo','practica', d => d.min, [60,300,1500,6000,30000], m => m === 60 ? '1 hora con la guitarra' : `${m / 60} horas con la guitarra`],
  ['dias','Siempre vuelves','ok', d => d.dias, [5,25,100,250,500], n('día de práctica','días de práctica')],
  ['ruta','Recorrer el mástil','ruta', d => d.lec, [1,10,25,45,LECCIONES.length], n('lección completa','lecciones completas')],
  ['tres','Impecable','estrella', d => d.tres, [3,12,30,50,LECCIONES.length], n('lección con 3 estrellas','lecciones con 3 estrellas')],
  ['nivel','Nivel cerrado','libro', d => d.niv, [1,2,3,5,6], n('nivel completo','niveles completos')],
  ['mano','Mano ágil','practica', d => d.cambio, [20,30,45,60,80], n('cambio en un minuto','cambios en un minuto')],
  ['pareja','Parejas de acordes','ruta', d => d.parejas, [1,3,6,10,15], m => `30 cambios por minuto con ${m} ${m === 1 ? 'pareja' : 'parejas'}`],
  ['total','Mil vueltas','practica', d => d.h.cambios || 0, [100,500,2000,5000,20000], n('cambio de acorde','cambios de acorde')],
  ['tempo','A tempo','play', d => d.tempo, [3,10,25,50,EJERCICIOS.length], n('ejercicio en su tempo meta','ejercicios en su tempo meta')],
  ['mapa','Mapa en la cabeza','juegos', d => d.e.rec.notas || 0, [8,15,22,30,38], n('acierto en Caza notas','aciertos en Caza notas')],
  ['lee','Lee y toca','libro', d => d.e.rec.lectura || 0, [6,12,18,25,32], n('acierto en Lectura','aciertos en Lectura')],
  ['fino','Oído fino','juegos', d => d.e.rec.oido || 0, [6,8,10], m => `${m} de 10 en Oído`],
  ['oye','Oreja entrenada','mic', d => d.h.oido || 0, [20,100,400,1200,3000], n('acierto de oído en total','aciertos de oído en total')],
  ['eco','Eco exacto','juegos', d => d.e.rec.eco || 0, [3,5,7,8], m => `${m} de 8 frases a la primera`],
  ['jam','Improvisar sin miedo','juegos', d => d.h.jam || 0, [1,10,30,75,150], n('pista improvisada','pistas improvisadas')],
  ['set','Ensayo serio','libro', d => d.h.rutina || 0, [1,10,40,100,250], n('setlist completa','setlists completas')],
  ['reto','Retos cumplidos','ok', d => d.ok, [3,25,100,300,750], n('reto diario','retos diarios')],
  ['semana','Semana redonda','estrella', d => d.h.semana || 0, [1,4,12,26,52], n('reto semanal','retos semanales')],
  ['estudio','Camino a tus canciones','juegos', d => d.est, [1,4,8,14], n('estudio de canción','estudios de canción')],
  ['taller','Taller de lutería','perfil', d => d.tiene, [1,4,8,14,PIEZAS], n('pieza estrenada','piezas estrenadas')],
].map(([id, nom, ic, val, metas, dice]) => ({ id, nom, ic, val, metas, dice }));
export const METALES = ['Bronce','Plata','Oro','Platino','Leyenda'];
const hay = (d, f) => Object.values(d.e.dias).some(f);
export const SECRETAS = [
  ['noche','Noctámbulo','Practicaste después de las 10 de la noche', d => hay(d, x => x.h.noche)], ['alba','Antes que el sol','Practicaste antes de las 7 de la mañana', d => hay(d, x => x.h.alba)],
  ['maraton','Bis tras bis','Una hora de guitarra en un solo día', d => hay(d, x => x.seg >= 3600)], ['tresdia','Triple','Tres lecciones en un día', d => hay(d, x => x.h.leccion >= 3)],
  ['festival','Festival','Cuatro juegos distintos en un día', d => hay(d, x => ['notas','oido','eco','lectura','cambios','jam'].filter(j => x.h['tope-' + j]).length >= 4)],
  ['vuelta','La gira de regreso','Volviste después de una semana o más sin tocar', d => { const k = Object.keys(d.e.dias).filter(x => d.e.dias[x].pts > 0).map(num).sort((a, b) => a - b); return k.some((x, i) => i && x - k[i-1] > 7); }],
].map(([id, nom, d, f]) => ({ id, nom, d, f }));
export const TOTAL = FAMILIAS.reduce((t, f) => t + f.metas.length, 0) + SECRETAS.length;
export const ganada = (id, k) => !!S.E.logros[`${id}-${k}`];
export const cuantas = () => FAMILIAS.reduce((t, f) => t + f.metas.filter((_, k) => ganada(f.id, k)).length, 0) + SECRETAS.filter(s => ganada('sec-' + s.id, 2)).length;
export function estado(f, d) { const v = f.val(d), k = f.metas.findIndex((_, i) => !ganada(f.id, i)); return { v, k:k < 0 ? f.metas.length : k, meta:f.metas[k], pct:k < 0 ? 100 : Math.min(100, v / f.metas[k] * 100) }; }
// Anota las medallas nuevas y las devuelve.
export function revisar() {
  const d = datos(), nuevas = [];
  for (const f of FAMILIAS) { const v = f.val(d); f.metas.forEach((m, k) => { if (v >= m && !ganada(f.id, k)) { S.E.logros[`${f.id}-${k}`] = S.hoy(); nuevas.push({ nom:f.nom, metal:METALES[k], k, ic:f.ic, d:f.dice(m) }); } }); }
  for (const s of SECRETAS) if (!ganada('sec-' + s.id, 2) && s.f(d)) { S.E.logros[`sec-${s.id}-2`] = S.hoy(); nuevas.push({ nom:s.nom, metal:'Secreta', k:2, ic:'estrella', d:s.d }); }
  return nuevas;
}
// Reto de la semana, de lunes a domingo. Se cobra una vez.
const SEMANAS = [['Practica 60 minutos', s => s.min, 60,'ruta'],['Toca 5 días distintos', s => s.dias, 5,'practica'],['Haz 150 cambios de acorde', s => s.h.cambios || 0, 150,'juegos'],['Termina 3 setlists', s => s.h.rutina || 0, 3,'practica'],['Acierta 40 de oído', s => s.h.oido || 0, 40,'juegos'],['Toca 10 ejercicios completos', s => s.h.tabs || 0, 10,'practica'],['Improvisa en 4 pistas', s => s.h.jam || 0, 4,'juegos'],['Cumple 9 retos diarios', s => s.ok, 9,'ruta']];
export function semanal(base = new Date()) {
  const l = new Date(base.getFullYear(), base.getMonth(), base.getDate() - (base.getDay() + 6) % 7, 12), dias = {}; for (let i = 0; i < 7; i++) { const k = S.hoy(new Date(l.getFullYear(), l.getMonth(), l.getDate() + i, 12)); if (S.E.dias[k]) dias[k] = S.E.dias[k]; }
  const w = Math.floor((num(S.hoy(l)) + 3) / 7), [nom, f, m, ir] = SEMANAS[w % SEMANAS.length], s = sumas(dias); return { nom, m, ir, v:Math.min(m, f(s)), ok:!!s.h.semana, quedan:7 - (base.getDay() + 6) % 7 };
}
S.alSumar(() => { const w = semanal(), nov = []; let pts = 0; if (!w.ok && w.v >= w.m) { S.dia().h.semana = 1; pts = 150; nov.push('Reto de la semana cumplido (+150)'); } return { pts, nov, revisar }; });
