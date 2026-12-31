// Progreso: puntos, racha, retos y logros. Se guarda en el navegador y, si existe, en la nube de Claude.
import { LECCIONES, NIVELES } from './curso.js'; import { costo, ACABADOS, GOLPEADORES, MASTILES } from './guitarra.js'; export { costo };
const CLAVE = 'pua-progreso-v1';
export const hoy = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const nuevo = () => ({ v:1, epoca:0, mod:0, pts:0, lec:{}, prueba:{}, dias:{}, rec:{}, falla:{}, logros:{}, canc:{}, visto:{}, meta:10, zurdo:false, tiene:{}, guit:{ c:'coral', g:'blanco', m:'arce' }, intro:false });
const num = (x, max = 1e7) => Math.min(max, Math.max(0, Number(x) || 0));
const LLAVE = /^[\w♯♭·>-]{1,40}$/;
const mapa = (o, f) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k]) => LLAVE.test(k)).map(([k, v]) => [k, f(v)]));

export function limpiar(o) { // nunca confiar en un archivo importado
  const e = nuevo(); if (!o || typeof o !== 'object') return e;
  e.epoca = num(o.epoca, 1e14); e.mod = num(o.mod, 1e14); e.pts = num(o.pts); e.lec = mapa(o.lec, v => num(v, 3)); e.prueba = mapa(o.prueba, Boolean);
  e.dias = mapa(o.dias, d => ({ pts:num(d?.pts), seg:num(d?.seg, 86400), h:mapa(d?.h, v => num(v, 9999)) }));
  e.rec = mapa(o.rec, v => num(v, 99999)); e.falla = mapa(o.falla, v => num(v, 99)); e.logros = mapa(o.logros, v => String(v).slice(0, 10));
  e.canc = mapa(o.canc, v => num(v, 1e14)); e.visto = mapa(o.visto, v => num(v, 1e6)); e.meta = [5,10,20,30].includes(o.meta) ? o.meta : 10; e.zurdo = !!o.zurdo; e.intro = !!o.intro;
  e.tiene = Object.fromEntries(Object.keys(mapa(o.tiene, Boolean)).filter(k => costo(k) > 0).map(k => [k, true]));
  if (Object.hasOwn(ACABADOS, o.guit?.c)) e.guit.c = o.guit.c; if (Object.hasOwn(GOLPEADORES, o.guit?.g)) e.guit.g = o.guit.g; if (Object.hasOwn(MASTILES, o.guit?.m)) e.guit.m = o.guit.m; return e;
}
const mayor = (a, b) => { const r = { ...a }; for (const k in b) r[k] = Math.max(r[k] || 0, b[k]); return r; };
export function unir(a, b) { // une dos dispositivos sin perder avances
  if (a.epoca !== b.epoca) return a.epoca > b.epoca ? a : b;
  const p = a.mod >= b.mod ? a : b; // el más reciente decide preferencias y preguntas por reforzar
  const dias = { ...a.dias };
  for (const k in b.dias) { const x = dias[k] || { pts:0, seg:0, h:{} }, y = b.dias[k]; dias[k] = { pts:Math.max(x.pts,y.pts), seg:Math.max(x.seg,y.seg), h:mayor(x.h,y.h) }; }
  return { ...a, mod:p.mod, meta:p.meta, zurdo:p.zurdo, falla:{ ...p.falla }, guit:{ ...p.guit }, pts:Math.max(a.pts, b.pts, Object.values(dias).reduce((t, d) => t + d.pts, 0)), lec:mayor(a.lec,b.lec), prueba:{ ...b.prueba, ...a.prueba }, dias, rec:mayor(a.rec,b.rec), canc:mayor(a.canc,b.canc), visto:mayor(a.visto,b.visto), logros:{ ...a.logros, ...b.logros }, tiene:{ ...a.tiene, ...b.tiene }, intro:a.intro || b.intro };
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
export const RANGOS = [[0,'Dedos nuevos'],[300,'Guitarra de cuarto'],[800,'Guitarra de fogata'],[1600,'Ensayo de garaje'],[3000,'Primera tarima'],[5000,'Guitarra rítmica'],[8000,'Guitarra líder'],[12000,'Cabeza de cartel'],[17000,'Disco en vivo'],[23000,'Gira nacional'],[30000,'Músico de sesión'],[40000,'Teatro lleno'],[55000,'Gira mundial'],[75000,'Estadio'],[100000,'Referente'],[150000,'Leyenda de la Telecaster']];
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

// Un reto de cada grupo por día: rutina o lección, oído o mástil, y tocar algo.
const RETOS = [
  [{ id:'leccion', n:'Completa una lección', m:1, ir:'ruta' }, { id:'rutina', n:'Termina la setlist de hoy', m:1, ir:'practica' }, { id:'repaso', n:'Haz un repaso', m:1, ir:'practica' }],
  [{ id:'notas', n:'Acierta 10 en Caza notas', m:10, ir:'juegos' }, { id:'oido', n:'Acierta 6 de oído', m:6, ir:'juegos' }, { id:'cambios', n:'Haz 30 cambios de acorde', m:30, ir:'juegos' }, { id:'lectura', n:'Acierta 8 en Lectura', m:8, ir:'juegos' }],
  [{ id:'tabs', n:'Toca 2 ejercicios completos', m:2, ir:'practica' }, { id:'jam', n:'Improvisa sobre una pista', m:1, ir:'juegos' }, { id:'tempo', n:'Mejora tu tempo en un ejercicio', m:1, ir:'practica' }, { id:'tabs', n:'Toca 4 ejercicios completos', m:4, ir:'practica' }, { id:'jam', n:'Improvisa en 2 pistas', m:2, ir:'juegos' }],
];
export function retos(f = hoy()) { const n = Math.floor(Date.parse(f + 'T12:00:00Z') / 864e5); return RETOS.map(g => g[n % g.length]); }

export const AREAS = { Acordes:['em','am','d','gc','cejilla','moviles','caged','jazz','triadas','color','septimas','voces'], Ritmo:['cambios','progresion','pulso','rasgueo','palm','blues','shuffle','funk','power','figuras','ternario','sincopa','forma','latino','impares'], Técnica:['postura','arana','legato','bend','country','armonica','pua','arpegio','dedos','dobles','octavas','armonicos','romance','velocidad'], Escalas:['penta','mayor','posiciones','modos','mezcla','modos2'], Teoría:['numeros','tele','afinar','tablatura','mapa','tonalidad','ampli','cuidado','capo','lectura','relativa','efectos','abiertas','prestamo'], 'Oído y creación':['oda','objetivo','improvisa','oreja','componer'] };
export const areaDe = id => Object.keys(AREAS).find(a => AREAS[a].includes(id));
export const dominio = a => AREAS[a].reduce((t, id) => t + (E.lec[id] || 0), 0) / (AREAS[a].length * 3);
export const PREMIOS = [5,10,20,40,80]; // púas por medalla: bronce, plata, oro, platino, leyenda
const premioDe = k => PREMIOS[k.match(/-([0-4])$/)?.[1]] || 0;
// Las púas salen de los puntos (1 por cada 10) y de las medallas, y se gastan en la guitarra. Se calculan, no se guardan: así dos dispositivos nunca se contradicen.
export const puas = () => Math.max(0, Math.floor(E.pts / 10) - Object.keys(E.tiene).reduce((t, k) => t + costo(k), 0) + Object.keys(E.logros).reduce((t, k) => t + premioDe(k), 0));
export const esMio = k => costo(k) === 0 || !!E.tiene[k];
export function comprar(k) { if (esMio(k)) return true; if (puas() < costo(k)) return false; E.tiene[k] = true; guardar(); return true; }
let extra = null; export const alSumar = f => (extra = f); // logros.js: medallas y reto semanal
// Suma puntos y devuelve lo que acaba de conseguirse, para celebrarlo.
export function sumar(pts, hechos = {}) {
  const d = dia(), antes = rango().k, r = retos(), listos = r.filter(x => (d.h[x.id]||0) >= x.m).length, nov = [];
  const hr = new Date().getHours(); if (hr >= 22 || hr < 4) d.h.noche = 1; else if (hr >= 4 && hr < 7) d.h.alba = 1;
  for (const k in hechos) d.h[k] = (d.h[k] || 0) + hechos[k];
  for (const x of r) if ((d.h[x.id]||0) >= x.m && !d.h['ok-'+x.id]) { d.h['ok-'+x.id] = 1; pts += 40; nov.push(`Reto cumplido: ${x.n.toLowerCase()} (+40)`); }
  if (listos < 3 && r.every(x => d.h['ok-'+x.id])) { pts += 60; nov.push('Los tres retos del día (+60)'); }
  E.pts += pts; d.pts += pts; const x = extra?.(); if (x) { pts += x.pts; E.pts += x.pts; d.pts += x.pts; nov.push(...x.nov); }
  if (rango().k > antes) nov.push(`Nuevo rango: ${rango().n}`);
  const med = x ? x.revisar() : []; med.forEach(m => nov.push(`Medalla de ${m.metal === 'Secreta' ? 'oro secreta' : m.metal.toLowerCase()}: ${m.nom} (+${PREMIOS[m.k]} púas)`));
  guardar(); return { pts, nov, med };
}
// Primera vez o mejora: suma lo ganado más 25 por estrella nueva. Repetir sin mejorar: 10.
export const HOY = () => Math.floor(Date.now() / 864e5), ESPERA = [0,10,21,35]; // días antes de refrescar, según estrellas
export const frias = () => Object.keys(E.lec).filter(id => HOY() - (E.visto[id] ?? HOY()) >= ESPERA[E.lec[id]]).sort((a, b) => E.visto[a] - E.visto[b]);
export function terminarLeccion(id, est, ganado = 0) {
  const a = E.lec[id] || 0, sube = Math.max(0, est - a), fria = a && frias().includes(id); E.lec[id] = Math.max(a, est); E.visto[id] = HOY();
  const base = a ? (fria ? 30 : 10) : 20 + ganado; return { ...sumar(base + sube * 25, { leccion: 1 }), base, bono: sube * 25, primera: !a, fria };
}
// Tope diario por juego para premiar la variedad y no la repetición.
export function puntosJuego(j, p) { const d = dia(), u = d.h['tope-'+j] || 0, x = Math.max(0, Math.min(p, 100 - u)); d.h['tope-'+j] = u + x; return x; }
// Escalera de tempo de cada ejercicio: 60, 80, 100 y 120 % de la meta.
export const PASOS = [['Lento',.6],['Firme',.8],['Meta',1],['Sobrado',1.2]], tempoDe = (bpm, i) => Math.round(bpm * PASOS[i][1]);
export const paso = (k, bpm) => PASOS.filter((_, i) => (E.rec['t>' + k] || 0) >= tempoDe(bpm, i)).length;
export const inicio = (k, bpm) => { const r = E.rec['t>' + k] || 0; return Math.max(40, Math.min(200, !r ? tempoDe(bpm, 0) : r < tempoDe(bpm, 3) ? r + 4 : r)); };
export const record = (k, v) => { const mejor = v > (E.rec[k] || 0); if (mejor) E.rec[k] = v; return mejor; };
