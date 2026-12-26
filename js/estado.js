// Progreso: puntos, racha, retos y logros. Se guarda en el navegador y, si existe, en la nube de Claude.
import { LECCIONES, NIVELES } from './curso.js';
const CLAVE = 'pua-progreso-v1';
export const hoy = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const nuevo = () => ({ v:1, epoca:0, pts:0, lec:{}, prueba:{}, dias:{}, rec:{}, falla:{}, logros:{}, meta:10, zurdo:false });
const num = (x, max = 1e7) => Math.min(max, Math.max(0, Number(x) || 0));
const LLAVE = /^[\w♯♭·>-]{1,40}$/;
const mapa = (o, f) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k]) => LLAVE.test(k)).map(([k, v]) => [k, f(v)]));

export function limpiar(o) { // nunca confiar en un archivo importado
  const e = nuevo(); if (!o || typeof o !== 'object') return e;
  e.epoca = num(o.epoca, 1e14); e.pts = num(o.pts); e.lec = mapa(o.lec, v => num(v, 3)); e.prueba = mapa(o.prueba, Boolean);
  e.dias = mapa(o.dias, d => ({ pts:num(d?.pts), seg:num(d?.seg, 86400), h:mapa(d?.h, v => num(v, 9999)) }));
  e.rec = mapa(o.rec, v => num(v, 99999)); e.falla = mapa(o.falla, v => num(v, 99)); e.logros = mapa(o.logros, v => String(v).slice(0, 10));
  e.meta = [5,10,20,30].includes(o.meta) ? o.meta : 10; e.zurdo = !!o.zurdo; return e;
}
const mayor = (a, b) => { const r = { ...a }; for (const k in b) r[k] = Math.max(r[k] || 0, b[k]); return r; };
export function unir(a, b) { // une dos dispositivos sin perder avances
  if (a.epoca !== b.epoca) return a.epoca > b.epoca ? a : b;
  const dias = { ...a.dias };
  for (const k in b.dias) { const x = dias[k] || { pts:0, seg:0, h:{} }, y = b.dias[k]; dias[k] = { pts:Math.max(x.pts,y.pts), seg:Math.max(x.seg,y.seg), h:mayor(x.h,y.h) }; }
  return { ...a, pts:Math.max(a.pts,b.pts), lec:mayor(a.lec,b.lec), prueba:{ ...b.prueba, ...a.prueba }, dias, rec:mayor(a.rec,b.rec), logros:{ ...a.logros, ...b.logros } };
}
export let E = nuevo();
try { E = limpiar(JSON.parse(localStorage.getItem(CLAVE))); } catch {}
let nube = null, reloj = 0; const oyentes = new Set();
export const alCambiar = f => oyentes.add(f);
export function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch {}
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
export const reiniciar = () => reemplazar({ meta:E.meta, zurdo:E.zurdo });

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
export const abierto = k => k === 0 || nivelListo(k-1) || !!E.prueba[k] || (k > 1 && Object.keys(E.prueba).some(x => +x > k));
export const siguiente = () => {
  const t = Math.max(0, ...NIVELES.map((_, k) => (abierto(k) ? k : 0)));
  return LECCIONES.find(l => l.nivel === t && !E.lec[l.id]) || LECCIONES.find(l => abierto(l.nivel) && !E.lec[l.id]) || null;
};

const RETOS = [
  { id:'leccion', n:'Completa una lección', m:1, ir:'ruta' }, { id:'rutina', n:'Termina la rutina de hoy', m:1, ir:'practica' },
  { id:'notas', n:'Acierta 10 en Caza notas', m:10, ir:'juegos' }, { id:'oido', n:'Acierta 6 de oído', m:6, ir:'juegos' },
  { id:'cambios', n:'Haz 30 cambios de acorde', m:30, ir:'juegos' }, { id:'tabs', n:'Toca 2 ejercicios completos', m:2, ir:'practica' },
  { id:'jam', n:'Improvisa sobre una pista', m:1, ir:'juegos' },
];
export function retos(f = hoy()) { const n = Math.floor(Date.parse(f + 'T12:00:00Z') / 864e5); return [0,2,4].map(k => RETOS[(n * 3 + k) % 7]); }

export const LOGROS = [
  ['primera','Primera cuerda','Completa tu primera lección', e => Object.keys(e.lec).length >= 1],
  ['tres','Tres seguidos','Racha de 3 días', () => racha() >= 3],
  ['siete','Semana de ensayo','Racha de 7 días', () => racha() >= 7],
  ['treinta','Mes de gira','Racha de 30 días', () => racha() >= 30],
  ['cambio30','Mano ágil','30 cambios en un minuto', e => Object.entries(e.rec).some(([k,v]) => k.startsWith('c>') && v >= 30)],
  ['cambio60','Mano invisible','60 cambios en un minuto', e => Object.entries(e.rec).some(([k,v]) => k.startsWith('c>') && v >= 60)],
  ['notas20','Mapa en la cabeza','20 aciertos en Caza notas', e => e.rec.notas >= 20],
  ['oido10','Oído fino','10 de 10 de oído', e => e.rec.oido >= 10],
  ['perfectas','Doce impecables','3 estrellas en 12 lecciones', e => Object.values(e.lec).filter(v => v === 3).length >= 12],
  ['n1','Primeros pasos','Completa el nivel 1', () => nivelListo(0)], ['n3','Con groove','Completa el nivel 3', () => nivelListo(2)],
  ['n6','Voz propia','Completa el nivel 6', () => nivelListo(5)],
];
// Suma puntos y devuelve lo que acaba de conseguirse, para celebrarlo.
export function sumar(pts, hechos = {}) {
  const d = dia(), antes = rango().k, r = retos(), listos = r.filter(x => (d.h[x.id]||0) >= x.m).length, nov = [];
  for (const k in hechos) d.h[k] = (d.h[k] || 0) + hechos[k];
  for (const x of r) if ((d.h[x.id]||0) >= x.m && !d.h['ok-'+x.id]) { d.h['ok-'+x.id] = 1; pts += 40; nov.push(`Reto cumplido: ${x.n.toLowerCase()} (+40)`); }
  if (listos < 3 && r.every(x => d.h['ok-'+x.id])) { pts += 60; nov.push('Los tres retos del día (+60)'); }
  E.pts += pts; d.pts += pts;
  if (rango().k > antes) nov.push(`Nuevo rango: ${rango().n}`);
  for (const [id, n,, f] of LOGROS) if (!E.logros[id] && f(E)) { E.logros[id] = hoy(); nov.push(`Logro: ${n}`); }
  guardar(); return { pts, nov };
}
export function terminarLeccion(id, est) {
  const a = E.lec[id] || 0; E.lec[id] = Math.max(a, est);
  return sumar(est > a ? (est - a) * 50 : 10, { leccion: 1 });
}
// Tope diario por juego para premiar la variedad y no la repetición.
export function puntosJuego(j, p) { const d = dia(), u = d.h['tope-'+j] || 0, x = Math.max(0, Math.min(p, 100 - u)); d.h['tope-'+j] = u + x; return x; }
export const record = (k, v) => { const mejor = v > (E.rec[k] || 0); if (mejor) E.rec[k] = v; return mejor; };
