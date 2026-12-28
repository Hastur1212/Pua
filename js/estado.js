// Progreso: puntos, racha, retos y logros. Se guarda en el navegador y, si existe, en la nube de Claude.
import { LECCIONES, NIVELES } from './curso.js'; import { costo, ACABADOS, GOLPEADORES } from './guitarra.js';
const CLAVE = 'pua-progreso-v1';
export const hoy = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const nuevo = () => ({ v:1, epoca:0, mod:0, pts:0, lec:{}, prueba:{}, dias:{}, rec:{}, falla:{}, logros:{}, canc:{}, meta:10, zurdo:false, tiene:{}, guit:{ c:'coral', g:'blanco' }, intro:false });
const num = (x, max = 1e7) => Math.min(max, Math.max(0, Number(x) || 0));
const LLAVE = /^[\w♯♭·>-]{1,40}$/;
const mapa = (o, f) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k]) => LLAVE.test(k)).map(([k, v]) => [k, f(v)]));

export function limpiar(o) { // nunca confiar en un archivo importado
  const e = nuevo(); if (!o || typeof o !== 'object') return e;
  e.epoca = num(o.epoca, 1e14); e.mod = num(o.mod, 1e14); e.pts = num(o.pts); e.lec = mapa(o.lec, v => num(v, 3)); e.prueba = mapa(o.prueba, Boolean);
  e.dias = mapa(o.dias, d => ({ pts:num(d?.pts), seg:num(d?.seg, 86400), h:mapa(d?.h, v => num(v, 9999)) }));
  e.rec = mapa(o.rec, v => num(v, 99999)); e.falla = mapa(o.falla, v => num(v, 99)); e.logros = mapa(o.logros, v => String(v).slice(0, 10));
  e.canc = mapa(o.canc, v => num(v, 1e14)); e.meta = [5,10,20,30].includes(o.meta) ? o.meta : 10; e.zurdo = !!o.zurdo; e.intro = !!o.intro;
  e.tiene = Object.fromEntries(Object.keys(mapa(o.tiene, Boolean)).filter(k => costo(k) > 0).map(k => [k, true]));
  if (Object.hasOwn(ACABADOS, o.guit?.c)) e.guit.c = o.guit.c; if (Object.hasOwn(GOLPEADORES, o.guit?.g)) e.guit.g = o.guit.g; return e;
}
const mayor = (a, b) => { const r = { ...a }; for (const k in b) r[k] = Math.max(r[k] || 0, b[k]); return r; };
export function unir(a, b) { // une dos dispositivos sin perder avances
  if (a.epoca !== b.epoca) return a.epoca > b.epoca ? a : b;
  const p = a.mod >= b.mod ? a : b; // el más reciente decide preferencias y preguntas por reforzar
  const dias = { ...a.dias };
  for (const k in b.dias) { const x = dias[k] || { pts:0, seg:0, h:{} }, y = b.dias[k]; dias[k] = { pts:Math.max(x.pts,y.pts), seg:Math.max(x.seg,y.seg), h:mayor(x.h,y.h) }; }
  return { ...a, mod:p.mod, meta:p.meta, zurdo:p.zurdo, falla:{ ...p.falla }, guit:{ ...p.guit }, pts:Math.max(a.pts, b.pts, Object.values(dias).reduce((t, d) => t + d.pts, 0)), lec:mayor(a.lec,b.lec), prueba:{ ...b.prueba, ...a.prueba }, dias, rec:mayor(a.rec,b.rec), canc:mayor(a.canc,b.canc), logros:{ ...a.logros, ...b.logros }, tiene:{ ...a.tiene, ...b.tiene }, intro:a.intro || b.intro };
}
export let E = nuevo();
try { E = limpiar(JSON.parse(localStorage.getItem(CLAVE))); } catch {}
let nube = null, reloj = 0, gancho = null, relojG = 0; const oyentes = new Set();
export const alCambiar = f => oyentes.add(f);
const local = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch {} };
export const enganchar = f => { gancho = f; clearTimeout(relojG); }; // perfil: avisa cuando hay algo nuevo que subir
export const poner = o => { E = o; local(); oyentes.forEach(f => f()); }; // llega de la nube: no vuelve a avisar
export function guardar() {
  E.mod = Date.now(); local(); if (gancho) { clearTimeout(relojG); relojG = setTimeout(gancho, 3000); }
  clearTimeout(reloj); if (nube) reloj = setTimeout(() => nube.set(JSON.parse(JSON.stringify(E))).catch(() => {}), 1500);
}
export async function conectarNube() {
  if (!globalThis.claude?.use) return;
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const doc = db.doc(`data/users/${id}/progreso`), s = await doc.get();
    if (s.exists) E = unir(E, limpiar(s.data())); else if (s.metadata?.fromCache) return;
    nube = doc; guardar(); oyentes.forEach(f => f());
  } catch {}
}
export const reemplazar = o => { E = { ...limpiar(o), epoca: Date.now() }; guardar(); };
export const reiniciar = () => reemplazar({ meta:E.meta, zurdo:E.zurdo, guit:{}, intro:true });

export const dia = () => (E.dias[hoy()] ||= { pts:0, seg:0, h:{} });
export const RANGOS = [[0,'Dedos nuevos'],[300,'Guitarra de cuarto'],[800,'Guitarra de fogata'],[1600,'Ensayo de garaje'],[3000,'Primera tarima'],[5000,'Guitarra rítmica'],[8000,'Guitarra líder'],[12000,'Cabeza de cartel']];
export function rango(p = E.pts) { let k = 0; while (RANGOS[k+1] && p >= RANGOS[k+1][0]) k++; const s = RANGOS[k+1]; return { k, n:RANGOS[k][1], sig:s, pct: s ? (p-RANGOS[k][0])/(s[0]-RANGOS[k][0])*100 : 100 }; }
// La racha cuenta días con práctica real y perdona un día de descanso cada siete.
export function racha(dias = E.dias, base = new Date()) {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate(), 12), ok = () => (dias[hoy(d)]?.pts || 0) > 0;
  if (!ok()) d.setDate(d.getDate() - 1);
  let n = 0, desc = 7;
  for (;;) {
    if (ok()) { n++; desc++; } else if (desc >= 7 && n) { desc = 0; } else break;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
export const nivelListo = k => NIVELES[k].l.every(l => E.lec[l.id]);
// Un nivel se abre con seis lecciones del anterior, con su prueba, o si ya hay avance de ahí en adelante.
export const PARA_ABRIR = 6;
export const abierto = k => k === 0 || NIVELES[k-1].l.filter(l => E.lec[l.id]).length >= PARA_ABRIR || Object.keys(E.prueba).some(x => +x >= k) || LECCIONES.some(l => l.nivel >= k && E.lec[l.id]);
export const siguiente = () => {
  const t = Math.max(0, ...Object.keys(E.prueba).map(Number)); // en orden, desde el nivel al que saltó con la prueba
  return LECCIONES.find(l => l.nivel >= t && abierto(l.nivel) && !E.lec[l.id]) || LECCIONES.find(l => abierto(l.nivel) && !E.lec[l.id]) || null;
};

const RETOS = [
  { id:'leccion', n:'Completa una lección', m:1, ir:'ruta' }, { id:'rutina', n:'Termina la rutina de hoy', m:1, ir:'practica' },
  { id:'notas', n:'Acierta 10 en Caza notas', m:10, ir:'juegos' }, { id:'oido', n:'Acierta 6 de oído', m:6, ir:'juegos' },
  { id:'cambios', n:'Haz 30 cambios de acorde', m:30, ir:'juegos' }, { id:'tabs', n:'Toca 2 ejercicios completos', m:2, ir:'practica' },
  { id:'jam', n:'Improvisa sobre una pista', m:1, ir:'juegos' },
];
export function retos(f = hoy()) { const n = Math.floor(Date.parse(f + 'T12:00:00Z') / 864e5); return [0,2,4].map(k => RETOS[(n * 3 + k) % 7]); }

const cambios = e => Math.max(0, ...Object.entries(e.rec).filter(([k]) => k.startsWith('c>')).map(([, v]) => v)), hechas = k => NIVELES[k].l.filter(l => E.lec[l.id]).length;
// id, nombre, descripción, icono, avance [llevas, meta]
export const LOGROS = [
  ['primera','Primera cuerda','Completa una lección','ruta', e => [Object.keys(e.lec).length, 1]], ['tres','Tres seguidos','Racha de 3 días','fuego', () => [racha(), 3]],
  ['siete','Semana de ensayo','Racha de 7 días','fuego', () => [racha(), 7]], ['treinta','Mes de gira','Racha de 30 días','fuego', () => [racha(), 30]],
  ['cambio30','Mano ágil','30 cambios en un minuto','practica', e => [cambios(e), 30]], ['cambio60','Mano invisible','60 cambios en un minuto','practica', e => [cambios(e), 60]],
  ['notas20','Mapa en la cabeza','20 aciertos en Caza notas','juegos', e => [e.rec.notas || 0, 20]], ['oido10','Oído fino','10 de 10 de oído','juegos', e => [e.rec.oido || 0, 10]],
  ['perfectas','Doce impecables','3 estrellas en 12 lecciones','estrella', e => [Object.values(e.lec).filter(v => v === 3).length, 12]],
  ['n1','Primeros pasos','Completa el nivel 1','ok', () => [hechas(0), NIVELES[0].l.length]], ['n3','Con groove','Completa el nivel 3','ok', () => [hechas(2), NIVELES[2].l.length]], ['n6','Voz propia','Completa el nivel 6','ok', () => [hechas(5), NIVELES[5].l.length]],
];
export const AREAS = { Acordes:['em','am','d','gc','cejilla','moviles','caged','jazz','triadas','color','septimas','voces'], Ritmo:['cambios','progresion','pulso','rasgueo','palm','blues','shuffle','funk','power','figuras','ternario','sincopa','forma','latino','impares'], Técnica:['postura','arana','legato','bend','country','armonica','pua','arpegio','dedos','dobles','octavas','armonicos','romance','velocidad'], Escalas:['penta','mayor','posiciones','modos','mezcla','modos2'], Teoría:['tele','afinar','tablatura','mapa','tonalidad','ampli','cuidado','capo','lectura','relativa','efectos','abiertas','prestamo'], 'Oído y creación':['oda','objetivo','improvisa','oreja','componer'] };
export const areaDe = id => Object.keys(AREAS).find(a => AREAS[a].includes(id));
export const dominio = a => AREAS[a].reduce((t, id) => t + (E.lec[id] || 0), 0) / (AREAS[a].length * 3);
// Las púas salen de los puntos (1 por cada 10) y se gastan en la guitarra. Se calculan, no se guardan: así dos dispositivos nunca se contradicen.
export const puas = () => Math.max(0, Math.floor(E.pts / 10) - Object.keys(E.tiene).reduce((t, k) => t + costo(k), 0));
export const esMio = k => costo(k) === 0 || !!E.tiene[k];
export function comprar(k) { if (esMio(k)) return true; if (puas() < costo(k)) return false; E.tiene[k] = true; guardar(); return true; }
// Suma puntos y devuelve lo que acaba de conseguirse, para celebrarlo.
export function sumar(pts, hechos = {}) {
  const d = dia(), antes = rango().k, r = retos(), listos = r.filter(x => (d.h[x.id]||0) >= x.m).length, nov = [];
  for (const k in hechos) d.h[k] = (d.h[k] || 0) + hechos[k];
  for (const x of r) if ((d.h[x.id]||0) >= x.m && !d.h['ok-'+x.id]) { d.h['ok-'+x.id] = 1; pts += 40; nov.push(`Reto cumplido: ${x.n.toLowerCase()} (+40)`); }
  if (listos < 3 && r.every(x => d.h['ok-'+x.id])) { pts += 60; nov.push('Los tres retos del día (+60)'); }
  E.pts += pts; d.pts += pts;
  if (rango().k > antes) nov.push(`Nuevo rango: ${rango().n}`);
  for (const [id, n,,, f] of LOGROS) if (!E.logros[id] && f(E)[0] >= f(E)[1]) { E.logros[id] = hoy(); nov.push(`Logro: ${n}`); }
  guardar(); return { pts, nov };
}
// Primera vez o mejora: suma lo ganado más 25 por estrella nueva. Repetir sin mejorar: 10.
export function terminarLeccion(id, est, ganado = 0) {
  const a = E.lec[id] || 0, sube = Math.max(0, est - a); E.lec[id] = Math.max(a, est);
  const base = a ? 10 : 20 + ganado; return { ...sumar(base + sube * 25, { leccion: 1 }), base, bono: sube * 25, primera: !a };
}
// Tope diario por juego para premiar la variedad y no la repetición.
export function puntosJuego(j, p) { const d = dia(), u = d.h['tope-'+j] || 0, x = Math.max(0, Math.min(p, 100 - u)); d.h['tope-'+j] = u + x; return x; }
export const record = (k, v) => { const mejor = v > (E.rec[k] || 0); if (mejor) E.rec[k] = v; return mejor; };
