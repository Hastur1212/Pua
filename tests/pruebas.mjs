// node tests/pruebas.mjs
import assert from 'node:assert/strict';
import * as T from '../js/teoria.js';
import { NIVELES, LECCIONES, PREGUNTAS, JAMS, TABS } from '../js/curso.js';
import * as S from '../js/estado.js'; import * as K from '../js/canciones.js'; import * as J from '../js/ejercicios.js'; import { GLOSARIO, enlaza } from '../js/glosario.js'; import * as G from '../js/logros.js'; import * as L from '../js/guitarra.js';
let n = 0; const ok = (d, f) => { f(); n++; console.log('✓', d); };
ok('cada acorde contiene solo notas de su fórmula, y su raíz y tercera', () => {
  for (const c in T.ACORDES) {
    const s = new Set(T.midisAcorde(c).map(T.pc)), f = T.notasAcorde(c);
    for (const x of s) assert(f.includes(x), `${c}: sobra ${T.NOTAS[x]}`);
    for (const x of f) if (!s.has(x)) assert.equal(x, T.pc(f[0] + 7), `${c}: falta ${T.NOTAS[x]}`);
    T.ACORDES[c].t.forEach((t, i) => assert.equal(t > 0, T.ACORDES[c].d[i] > 0, `${c}: dedo en cuerda ${6-i}`));
  }
});
ok('el curso es coherente', () => {
  assert.equal(NIVELES.length, 6); assert.equal(new Set(LECCIONES.map(l => l.id)).size, 66);
  for (const l of LECCIONES) for (const s of l.s) {
    if (s.t === 'tab') { const e = T.leerTab(s.s), n = e.reduce((a, v) => a + v.dur, 0), cp = s.cp || 8; if (n % cp) console.log('  compás incompleto', l.id, s.h, n, cp); e.forEach(v => v.notas.forEach(x => assert(Number.isFinite(T.midiNota(x, s.af)), l.id))); }
    if (s.d?.tab) T.leerTab(s.d.tab);
    for (const c of [s.c, s.a, s.b, s.d?.acorde, ...(s.ch||[]), ...(s.d?.acordes||[])].filter(x => typeof x === 'string')) assert(T.ACORDES[c], l.id + ' ' + c);
    if (s.t === 'ritmo') { const np = s.pat.length / (s.comp || 4); assert(np === 2 || np === 4, l.id + ' patrón ' + s.pat.length); }
    if (s.t === 'jam') assert(JAMS[s.id]);
  }
  for (let k = 0; k < 6; k++) assert(PREGUNTAS.filter(q => q.nivel === k).length >= 6);
  for (const j of Object.values(JAMS)) j.c.forEach(c => assert(T.ACORDES[c]));
});
ok('los ejercicios de escala no se salen de su escala', () => {
  const dentro = (s, r, e) => T.leerTab(s).forEach(v => v.notas.forEach(x => assert(T.ESCALAS[e].i.includes(T.pc(T.midiDe(x.c, x.t) - r)), `${e} ${x.c}:${x.t}`)));
  const de = id => LECCIONES.find(l => l.id === id).s.filter(s => s.t === 'tab');
  dentro(TABS.penta, 9, 'pentam'); dentro(TABS.oda, 0, 'mayor'); dentro(TABS.santos, 7, 'mayor');
  dentro(de('mayor')[0].s, 0, 'mayor'); de('posiciones').forEach(t => dentro(t.s, 9, 'pentam')); dentro(de('modos')[0].s, 2, 'dorico');
  dentro(de('armonica')[0].s, 9, 'armonica'); dentro(de('country')[0].s, 9, 'mayor'); dentro(de('legato')[0].s, 9, 'pentam'); dentro(de('mezcla')[0].s, 9, 'blues'); dentro(de('mezcla')[1].s, 9, 'pentaM'); dentro(de('dobles')[0].s, 9, 'pentam'); dentro(de('modos2')[0].s, 4, 'frigio'); dentro(de('octavas')[0].s, 9, 'pentam'); dentro(de('lectura')[0].s, 0, 'mayor'); dentro(de('romance')[0].s, 4, 'menor'); de('velocidad').forEach(t => dentro(t.s, 9, 'menor'));
  assert.equal(T.leerTab(TABS.shuffle).reduce((a, v) => a + v.dur, 0), 96);
  assert.equal(T.leerTab(TABS.oda).reduce((a, v) => a + v.dur, 0), 64);
  console.log('  santos', T.leerTab(TABS.santos).reduce((a, v) => a + v.dur, 0) / 8, 'compases');
});
ok('afinador: error menor a 4 cents en todas las cuerdas, a 44,1 y 48 kHz', () => {
  let peor = 0;
  for (const sr of [44100, 48000]) for (const a of Object.values(T.AFINACIONES)) for (const m of a.m) for (const des of [-30, 0, 20]) {
    const f = T.hz(m + des / 100), b = T.pulsar(f, sr).slice(9000, 9000 + 4096), d = T.detectarTono(b, sr), c = 1200 * Math.log2(d / f);
    peor = Math.max(peor, Math.abs(c)); assert(Math.abs(c) < 4, `midi ${m}${des} → ${d.toFixed(2)} (${c.toFixed(1)})`);
  }
  console.log('  peor error', peor.toFixed(2), 'cents');
  for (let m = 40; m <= 76; m++) { const f = T.hz(m), d = T.detectarTono(T.pulsar(f, 48000).slice(6000, 10096), 48000); assert(Math.abs(1200*Math.log2(d/f)) < 12, m + ' ' + d); }
  assert.equal(T.detectarTono(new Float32Array(4096), 48000), 0);
});
function espectro(x) { // DFT por bins hasta 1100 Hz (suficiente para la prueba)
  const N = x.length, K = Math.ceil(1100 / 48000 * N), mag = new Float32Array(K);
  for (let k = 1; k < K; k++) { const w = 2*Math.PI*k/N, c = 2*Math.cos(w); let a = 0, b = 0; for (let i = 0; i < N; i++) { const h = .5-.5*Math.cos(2*Math.PI*i/N), s = x[i]*h + c*a - b; b = a; a = s; } mag[k] = Math.sqrt(a*a+b*b-c*a*b); }
  return mag;
}
ok('contador de cambios: distingue los dos acordes de cada pareja', () => {
  const memo = {}, cr = c => memo[c] ||= (() => { const x = new Float32Array(16384); for (const m of T.midisAcorde(c)) T.pulsar(T.hz(m), 48000).slice(4000, 4000+16384).forEach((v, i) => x[i] += v); return T.cromas(espectro(x), 48000, 16384); })();
  for (const s of LECCIONES.flatMap(l => l.s).filter(s => s.t === 'cambio')) for (const [a, b] of [[s.a, s.b],[s.b, s.a]]) {
    const v = cr(a), d = T.parecido(v, T.notasAcorde(a)) - T.parecido(v, T.notasAcorde(b)); assert(d > 0.03, `${a} vs ${b}: ${d.toFixed(3)}`);
  }
});
ok('racha con día de descanso', () => {
  const b = new Date(2026, 11, 26), D = (...l) => Object.fromEntries(l.map(x => [S.hoy(new Date(2026, 11, 26 - x)), { pts: 10 }]));
  assert.equal(S.racha({}, b), 0); assert.equal(S.racha(D(0,1,2), b), 3); assert.equal(S.racha(D(1,2), b), 2);
  assert.equal(S.racha(D(0,2,3), b), 3); assert.equal(S.racha(D(0,2,4), b), 2); assert.equal(S.racha(D(5,6), b), 0);
});
ok('puntos, estrellas, unión entre dispositivos e importación segura', () => {
  S.terminarLeccion('tele', 2, 30); const p = S.E.pts; assert(p >= 100); S.terminarLeccion('tele', 3); assert.equal(S.E.lec.tele, 3); assert(S.E.pts >= p + 35); const q = S.E.pts; S.terminarLeccion('tele', 1, 500); assert(S.E.pts <= q + 10 + 100);
  const a = S.nuevo(), b = S.nuevo(); a.lec.x = 3; b.lec.y = 1; b.pts = 9; const u = S.unir(a, b); assert.deepEqual(u.lec, { x:3, y:1 }); assert.equal(u.pts, 9);
  const s = S.limpiar({ pts:'<img>', lec:{ '<b>':3, tele:99 }, dias:5 }); assert.equal(s.pts, 0); assert.deepEqual(s.lec, { tele:3 });
  assert(!S.abierto(3)); { const g = S.E.lec; S.E.lec = { tele:1, postura:1, afinar:1, tablatura:1, arana:1, oda:1 }; assert(S.abierto(1) && !S.abierto(2)); assert.equal(S.siguiente().id, 'ampli'); S.E.lec = g; } S.E.prueba[3] = true; assert(S.abierto(3) && S.abierto(2)); 
  assert.equal(new Set(S.retos('2026-12-26').map(r => r.id)).size, 3);
});
ok('púas, guitarra y áreas', () => {
  assert.deepEqual(Object.values(S.AREAS).flat().sort(), LECCIONES.map(l => l.id).sort());
  S.reemplazar({ pts: 500 }); assert.equal(S.puas(), 50); assert(!S.comprar('noche')); assert(S.comprar('menta')); assert.equal(S.puas(), 10); assert(S.comprar('menta')); assert.equal(S.puas(), 10); assert(S.esMio('coral'));
  const c = S.limpiar({ guit: { c: 'constructor', g: '<b>' }, tiene: { menta: 1, zzz: 1 } }); assert.equal(c.guit.c, 'coral'); assert.deepEqual(c.tiene, { menta: true });
});
ok('unir dispositivos: nada se pierde y manda lo más reciente', () => {
  const a = { ...S.nuevo(), mod: 5, falla: {}, meta: 20, pts: 100, dias: { '2026-12-26': { pts: 100, seg: 60, h: {} } }, lec: { tele: 2 } }, b = { ...S.nuevo(), mod: 9, falla: { tele3: 2 }, meta: 5, pts: 50, dias: { '2026-12-27': { pts: 50, seg: 30, h: {} } }, lec: { oda: 3 } };
  for (const u of [S.unir(a, b), S.unir(b, a)]) { assert.deepEqual(u.lec, { tele: 2, oda: 3 }); assert.equal(u.pts, 150); assert.equal(u.meta, 5); assert.deepEqual(u.falla, { tele3: 2 }); }
});
ok('mis canciones: lecciones válidas, avance, próximo paso y unión', () => {
  const ids = new Set(LECCIONES.map(l => l.id)); for (const c of K.CANCIONES) { assert(c.p.every(p => p[2].length && p[2].every(x => ids.has(x)))); assert(!ids.has(c.id)); }
  S.reemplazar({}); const [g, st] = K.CANCIONES; assert.equal(K.avance(g).pct, 0); assert.deepEqual(K.proxima(g), { id:'tele', abre:2 });
  S.E.prueba[1] = true; assert.equal(K.proxima(g).id, 'am'); S.terminarLeccion('am', 1); assert.equal(K.avance(g).h, 1); assert.equal(K.avance(st).h, 1); assert.equal(K.proxima(g).id, 'cambios');
  S.E.prueba[4] = true; assert(!K.sabida('funk') && K.sabida('penta')); K.lecciones(g).forEach(x => (S.E.lec[x] = 1)); assert.equal(K.avance(g).pct, 100); assert.equal(K.proxima(g), null);
  g.p.forEach((_, i) => K.marcar(g, i, true)); assert(K.completa(g)); assert(K.cercana().id !== g.id); const a = S.limpiar(JSON.parse(JSON.stringify(S.E))); assert.deepEqual(a.canc, S.E.canc);
  const b = S.limpiar(a); b.canc['gotas-0'] += 9; for (const u of [S.unir(a, b), S.unir(b, a)]) assert.equal(u.canc['gotas-0'], b.canc['gotas-0']);
});
ok('estudios de canciones: compases completos, acordes válidos y notas en su escala', () => {
  for (const c of K.CANCIONES) c.p.forEach((_, i) => { const s = K.estudio(c, i), id = `${c.id}-${i}`; assert(s.h && s.bpm && s.tip, id);
    if (s.t === 'ritmo') { s.ch.forEach(x => assert(T.ACORDES[x], id + x)); assert([2, 4].includes(s.pat.length / (s.comp || 4)), id); return; }
    const cp = s.cp || 8, ev = T.leerTab(s.s), tot = ev.at(-1).ini + ev.at(-1).dur; assert.equal(tot % cp, 0, id + ' ' + tot); for (let b = 0; b < tot; b += cp) assert(ev.some(e => e.ini === b), `${id} compás ${b / cp + 1}`); });
  const den = (id, i, r, e) => T.leerTab(K.estudio(K.CANCIONES.find(c => c.id === id), i).s).forEach(v => v.notas.forEach(x => assert(T.ESCALAS[e].i.includes(T.pc(T.midiDe(x.c, x.t) - r)), `${id}${i} ${x.c}:${x.t}`)));
  den('shine', 1, 7, 'pentam'); den('shine', 3, 7, 'pentam'); den('shine', 4, 7, 'menor'); den('shine', 0, 7, 'menor'); den('stairway', 3, 9, 'menor');
});
ok('medallas, reto semanal, rangos y lecciones por refrescar', () => {
  assert(G.TOTAL >= 100); assert.equal(new Set(G.FAMILIAS.map(f => f.id)).size, G.FAMILIAS.length); G.FAMILIAS.forEach(f => assert(f.metas.every((m, i) => !i || m > f.metas[i-1]), f.id));
  const dd = (...x) => Object.fromEntries(x.map(k => [k, { pts:5, seg:0, h:{} }])); assert.equal(G.mejorRacha(dd('2026-01-01','2026-01-02','2026-01-04','2026-01-05','2026-01-20')), 4); assert.equal(G.mejorRacha({}), 0);
  S.reemplazar({}); const r = S.terminarLeccion('tele', 3, 30); assert(r.med.some(m => m.nom === 'Recorrer el mástil')); assert(G.ganada('ruta', 0)); assert.equal(S.terminarLeccion('tele', 3).med.length, 0);
  assert.equal(S.puas(), Math.floor(S.E.pts / 10) + Object.keys(S.E.logros).reduce((t, k) => t + (S.PREMIOS[k.match(/-([0-4])$/)?.[1]] || 0), 0));
  assert.deepEqual(S.frias(), []); S.E.visto.tele -= 40; assert.deepEqual(S.frias(), ['tele']); assert.equal(S.terminarLeccion('tele', 3).base, 30); assert.deepEqual(S.frias(), []);
  for (let i = 0; i < 5; i++) { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7 + i); const x = (S.E.dias[S.hoy(d)] ||= { pts:0, seg:0, h:{} }); x.seg = 1e4; x.pts = 5; x.h.cambios = 100; x.h.rutina = 2; x.h.oido = 20; x.h.tabs = 5; x.h.jam = 3; x.h['ok-a'] = x.h['ok-b'] = 1; }
  const p = S.E.pts; S.sumar(1); assert(G.semanal().ok); assert(S.E.pts >= p + 151); const q = S.E.pts; S.sumar(1); assert.equal(S.E.pts, q + 1);
  assert(S.RANGOS.length === 16 && S.RANGOS.every((x, i) => !i || x[0] > S.RANGOS[i-1][0])); for (let d = 1; d < 29; d++) assert.equal(new Set(S.retos(`2027-02-${String(d).padStart(2, '0')}`).map(r => r.id)).size, 3);
  const lum = h => { const c = [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }; for (const k in L.ACABADOS) assert(1.05 / (lum(L.ACABADOS[k][3]) + .05) >= 4.5, k);
  assert.equal(S.costo('m-ebano'), 700); assert.equal(S.costo('g-perla'), 220); assert.equal(S.limpiar({ guit:{ m:'ebano' } }).guit.m, 'ebano');
});
ok('gimnasio: ejercicios completos, en su escala, recomendados y sesiones', () => {
  assert.equal(new Set(J.TODOS.map(x => x.k)).size, J.TODOS.length); for (const [a] of Object.values(J.GRUPOS)) assert(J.TODOS.filter(x => x.a === a).length >= 8, a); assert.deepEqual(Object.values(J.GRUPOS).map(g => g[0]).sort(), Object.keys(S.AREAS).sort());
  for (const { k, s } of J.EXTRA) { assert(s.h && s.tip && s.bpm, k); if (s.t === 'ritmo') { s.ch.forEach(c => assert(T.ACORDES[c], k + c)); assert([2,4].includes(s.pat.length / 4), k); continue; } const cp = s.cp || 8, ev = T.leerTab(s.s), tot = ev.at(-1).ini + ev.at(-1).dur; assert.equal(tot % cp, 0, `${k} ${tot}`); for (let b = 0; b < tot; b += cp) assert(ev.some(e => e.ini === b), k); assert(J.mini(s, T.leerTab).includes('<rect')); }
  const den = (k, r, i) => T.leerTab(J.EXTRA.find(x => x.k === 'x-' + k).s.s).forEach(e => e.notas.forEach(n => assert(i.includes(T.pc(T.midiDe(n.c, n.t) - r)), `${k} ${n.c}:${n.t}`))), Z = T.ESCALAS;
  for (const k of ['pregunta','martin','baja','domay','terceras','leer']) den(k, 0, Z.mayor.i); den('solmay', 7, Z.mayor.i); for (const k of ['motivo','espacio','tresillo','trinos','semis']) den(k, 9, Z.pentam.i); den('tension', 9, Z.armonica.i); den('lamenor', 9, Z.menor.i); den('lamixo', 9, Z.mixo.i); den('triam', 9, [0,3,7]);
  S.reemplazar({}); assert.equal(J.convienen().length, 3); assert.equal(new Set(J.convienen().map(c => c.x.a)).size, 3); const x = J.abiertos()[0]; assert.equal(S.inicio(x.k, 100), 60); S.E.rec['t>' + x.k] = x.s.bpm - 4; assert.equal(J.convienen()[0].x.k, x.k); assert.equal(S.paso(x.k, x.s.bpm), 2); S.E.rec['t>' + x.k] = x.s.bpm; assert.equal(S.paso(x.k, x.s.bpm), 3); S.E.visto['e-' + x.k] = S.HOY() - 9; assert(J.convienen().some(c => c.x.k === x.k)); assert.deepEqual(S.frias(), []);
  S.E.prueba[5] = true; for (const a of ['', ...Object.keys(S.AREAS)]) for (const m of [5,10,20]) { const s = J.sesion(a, m); assert.equal(s.reduce((t, y) => t + y.min, 0), m, a + m); assert(s.length >= 3); assert.equal(new Set(s.map(y => y.nom)).size, s.length); } J.TODOS.forEach(y => (S.E.rec['t>' + y.k] = 200)); assert.equal(J.convienen().length, 3);
});
ok('conceptos: comparaciones, nombres de notas, claves fijas y glosario', () => {
  const p = c => T.notasDe(c).map(x => x.g + x.n).join(' '); assert.equal(p('Cadd9'), '1Do 3Mi 5Sol 9Re'); assert.equal(p('C7'), '1Do 3Mi 7Si♭'); assert.equal(p('Csus2'), '1Do 2Re 5Sol'); assert.equal(p('F♯m'), '1Fa♯ 3La 5Do♯'); assert.equal(p('E7♯9'), '1Mi 3Sol♯ 7Re 9Fa♯♯'); assert.equal(p('Cm'), '1Do 3Mi♭ 5Sol');
  for (const l of LECCIONES) for (const s of l.s) { if (s.t === 'compara') for (const [c, t] of s.l) assert.equal(t.split(' ').filter(x => !x.endsWith('-')).map(x => x.replace(/[+]$/, '')).join(' '), p(c), c); if (s.d?.cuenta) assert(s.d.cuenta.on.every(x => x <= s.d.cuenta.n.split(' ').length)); }
  assert.equal(T.deletrea(9, 'blues').join(' '), 'La Do Re Mi♭ Mi Sol'); assert.equal(T.deletrea(2, 'armonica').join(' '), 'Re Mi Fa Sol La Si♭ Do♯'); assert.equal(T.deletrea(7, 'pentam').join(' '), 'Sol Si♭ Do Re Fa'); assert.equal(T.deletrea(10, 'mayor')[0], 'Si♭');
  for (const e in T.ESCALAS) for (let r = 0; r < 12; r++) assert.equal(T.deletrea(r, e).length, T.ESCALAS[e].i.length);
  const ks = LECCIONES.flatMap(l => l.s.map(s => s.k)); assert.equal(new Set(ks).size, ks.length); const de = (id, h) => LECCIONES.find(l => l.id === id).s.find(s => (s.h || s.p) === h).k; assert.equal(de('color', 'Re que se mueve'), 'color3'); assert.equal(de('progresion', 'Tócala entera'), 'progresion1'); assert.equal(de('blues', 'La vuelta completa'), 'blues4');
  const h = enlaza('La tercera y la quinta disminuida. Otra tercera. La tercera parte.'); assert.equal((h.match(/data-gl/g) || []).length, 2); assert(h.includes('data-gl="quintadis">quinta disminuida')); assert(!enlaza('contraraíz').includes('data-gl'));
  assert(Object.values(GLOSARIO).every(v => v[0] && v[1]));
});
console.log(n + ' pruebas correctas');
