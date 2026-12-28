// Ejercicios y herramientas. Cada pieza recibe un elemento, sus datos y avisa con listo().
import * as T from './teoria.js'; import * as A from './audio.js'; import * as M from './microfono.js';
import { mic } from './microfono.js'; import { JAMS } from './curso.js'; import { E, sumar, puntosJuego, record, guardar } from './estado.js';
import { dibGuitarra } from './guitarra.js'; import { dibAcorde, dibNeck, dibTab, dibPenta, dibFiguras, PXT, IC } from './dibujos.js';
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const azar = l => l[Math.floor(Math.random() * l.length)];
export const barajar = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
let aviso = () => {}; export const conAviso = f => (aviso = f);
export const premiar = (p, h) => { const r = sumar(p, h); aviso(r); return r; };
const pag = new Set(); // bucles de lectura del micrófono
const cada = f => { let v = true; const o = { parar() { v = false; pag.delete(o); } }; pag.add(o); (function g() { if (!v) return; f(); requestAnimationFrame(g); })(); return o; };
let turno = 0; export const limpiarPiezas = () => { turno++; pag.forEach(o => o.parar()); A.pararTodo(); M.cerrar(); clearInterval(limpiarPiezas.r); };
const reloj = (seg, ver, fin) => { clearInterval(limpiarPiezas.r); const f = Date.now() + seg * 1000; ver(seg); limpiarPiezas.r = setInterval(() => { const q = Math.ceil((f - Date.now()) / 1000); if (q <= 0) { clearInterval(limpiarPiezas.r); ver(0); fin(); } else ver(q); }, 200); };
let antesDeMic = () => {}; export const alPedirMic = f => (antesDeMic = f);
async function pedirMic(msg) { const k = turno; antesDeMic(); try { await M.abrir(); if (k !== turno) { M.cerrar(); return false; } return true; } catch (e) { if (msg) msg.textContent = M.motivo(e); return false; } }
const btn = (id, ic, tx, c = '') => `<button type="button" class="b ${c}" data-b="${id}">${ic || ''}<span>${tx}</span></button>`;
const pon = (b, ic, tx) => { b.innerHTML = `${ic || ''}<span>${tx}</span>`; };
const tempo = (v, a = 40, z = 200) => `<label class="tempo"><span><output>${v}</output> bpm</span><input type="range" min="${a}" max="${z}" value="${v}" aria-label="Tempo"></label>`;
const conTempo = (el, f) => { const r = $('.tempo input', el), o = $('.tempo output', el); r.oninput = () => { o.textContent = r.value; f(+r.value); }; };

export const P = {};
P.info = (el, s) => {
  el.innerHTML = `<div class="lee"><h2>${s.h}</h2>${s.p.map(x => `<p>${x}</p>`).join('')}</div><div class="dib"></div>`; el.classList.add('info'); const d = $('.dib', el), g = s.d; if (!g) return d.remove();
  if (g.acorde || g.acordes) { d.className = 'dib fila'; d.innerHTML = (g.acordes || [g.acorde]).map(c => `<button type="button" class="ca" data-c="${c}" aria-label="Escuchar ${c}">${dibAcorde(c)}</button>`).join(''); $$('.ca', d).forEach(b => (b.onclick = () => A.acorde(b.dataset.c))); }
  else if (g.neck) d.innerHTML = dibNeck(g.neck); else if (g.tab) d.innerHTML = dibTab(g.tab); else if (g.partes) d.innerHTML = guitarra(); else if (g.penta) d.innerHTML = dibPenta(g.penta); else if (g.figuras) d.innerHTML = dibFiguras();
};
const guitarra = () => `<svg class="partes" viewBox="-150 -120 700 640" role="img" aria-label="Partes de tu guitarra">${dibGuitarra(E.guit, { mastil:110 }).replace('<svg class="guit"', '<svg x="0" y="-110" width="400" height="620"')}${[[152,-60,-20,-60,'Trastes'],[146,185,-20,185,'Pastilla del mástil'],[160,338,-20,338,'Pastilla del puente'],[290,250,420,250,'Golpeador'],[311,350,420,330,'Selector'],[319,390,420,390,'Volumen'],[325,428,420,450,'Tono']].map(([x, y, a, b, t]) => { const iz = a < 0, w = t.split(' del '); return `<path d="M${x} ${y}L${a} ${b}" class="gui-l"/><circle cx="${x}" cy="${y}" r="4"/>${w.map((q, i) => `<text x="${iz ? a - 6 : a + 6}" y="${b + 6 + i * 22 - (w.length - 1) * 11}" text-anchor="${iz ? 'end' : 'start'}">${i ? 'del ' + q : q}</text>`).join('')}`; }).join('')}</svg>`;
P.selector = (el) => {
  const I = { puente:['Puente','Brillante y cortante. Country, riffs y rock and roll.'], medio:['Medio: las dos juntas','Claro y con aire. Arpegios, funk y pop.'], mastil:['Mástil','Redondo y cálido. Blues, jazz y solos suaves.'] };
  el.innerHTML = `<h2>Escucha las tres posiciones</h2><p>Es una simulación con el sonido de la app: sirve para reconocer el carácter. Después repítelo en tu guitarra.</p><div class="ops">${Object.entries(I).map(([k, [n, d]]) => `<button type="button" data-k="${k}"><b>${n}</b><small>${d}</small></button>`).join('')}</div>`;
  $$('[data-k]', el).forEach(b => (b.onclick = () => { A.callar(); $$('[data-k]', el).forEach(x => x.classList.toggle('sel', x === b)); A.pastilla(b.dataset.k); const t = A.ahora() + .03; [45,49,52,55,57,55,52,49].forEach((m, i) => A.nota(m + 0, t + i * .2)); }));
  return () => A.pastilla('normal');
};
P.quiz = (el, s, listo) => {
  el.innerHTML = `<h2>${s.p}</h2><div class="ops">${barajar(s.o.map((t, k) => [t, k])).map(([t, k], i) => `<button type="button" data-k="${k}"><kbd>${i + 1}</kbd><span>${t}</span></button>`).join('')}</div>`;
  $$('[data-k]', el).forEach(b => (b.onclick = () => { const ok = b.dataset.k === '0'; $$('[data-k]', el).forEach(q => { q.disabled = true; if (q.dataset.k === '0') q.classList.add('bien'); }); if (!ok) b.classList.add('mal'); listo(ok); }));
};
P.check = (el, s, listo) => {
  el.innerHTML = `<h2>${s.h}</h2><p>Ninguna app puede ver tu postura. Toma la guitarra y sé honesto contigo.</p><div class="chk">${s.l.map((t, k) => `<label><input type="checkbox" id="chk${k}"><span>${t}</span></label>`).join('')}</div>`;
  el.onchange = () => $$('input', el).every(i => i.checked) && listo(true); return () => (el.onchange = null);
};
P.acorde = (el, s, listo) => {
  el.innerHTML = `<h2>${s.c} <small>${T.nombreAcorde(s.c)}</small></h2><div class="dib">${dibAcorde(s.c, { titulo:false })}</div>${s.tip ? `<p>${s.tip}</p>` : ''}<div class="fila">${btn('o', IC.play, 'Escuchar')}${btn('n', '', 'Nota por nota')}${btn('m', IC.mic, 'Comprobar con micrófono')}</div><p class="msg" role="status"></p><div class="fila">${btn('y', IC.ok, 'Me suena limpio', 'verde')}</div>`;
  const msg = $('.msg', el), b = k => $(`[data-b=${k}]`, el);
  b('o').onclick = () => A.acorde(s.c); b('n').onclick = () => { const t = A.ahora() + .03; T.midisAcorde(s.c).forEach((m, i) => A.nota(m, t + i * .42)); };
  b('y').onclick = () => { listo(true); b('y').classList.add('hecho'); };
  b('m').onclick = async () => {
    if (!await pedirMic(msg)) return; msg.textContent = 'Rasguea y deja sonar…'; const ns = T.notasAcorde(s.c); let ac = new Float32Array(12), n = 0;
    const c = cada(() => { if (M.nivel() < .012) return; const v = M.croma(); ac = ac.map((x, i) => x + v[i]); if (++n < 45) return; c.parar(); M.cerrar();
      const mx = Math.max(...ac), falta = ns.filter(x => ac[x] < mx * .16), p = T.parecido(ac, ns);
      if (p > .8 && !falta.length) { msg.textContent = 'Suena a ' + s.c + '. Se escuchan todas las notas.'; listo(true); } else msg.textContent = falta.length && p > .6 ? `Casi. Apenas se escucha ${falta.map(x => T.NOTAS[x]).join(' y ')}: revisa el dedo que la toca.` : 'Se cuelan otras notas. Revisa la forma y que la guitarra esté afinada.'; });
  };
};
P.tab = (el, s, listo) => {
  const ev = T.leerTab(s.s), tot = ev.at(-1).ini + ev.at(-1).dur, sub = s.sub || 2, cp = s.cp || 8, son = n => T.midiNota(n, s.af); let sec, oye, bien; // sub: notas por pulso; cp: notas por compás
  el.innerHTML = `<h2>${s.h}</h2>${s.tip ? `<p>${s.tip}</p>` : ''}${dibTab(s.s, cp)}<div class="ctl">${btn('p', IC.play, 'Tocar', 'rojo')}${tempo(s.bpm)}</div><div class="fila chips"><label><input type="checkbox" id="tg" checked><span>Guitarra guía</span></label><label><input type="checkbox" id="tm" checked><span>Metrónomo</span></label><label><input type="checkbox" id="tb"><span>Repetir</span></label><label><input type="checkbox" id="te"><span>Escúchame</span></label></div><p class="msg" role="status">Meta: ${s.bpm} bpm. Empieza más lento si lo necesitas.</p>`;
  const cu = $('.cursor', el), sc = $('.tab', el), msg = $('.msg', el), bp = $('[data-b=p]', el), g = $$('.nt', el), C = id => $('#' + id, el);
  const alto = () => { sec?.parar(); sec = null; oye?.parar(); oye = null; cu.style.opacity = 0; pon(bp, IC.play, 'Tocar'); };
  conTempo(el, v => sec && (sec.bpm = v)); C('tb').onchange = () => sec && (sec.bucle = C('tb').checked);
  C('te').onchange = async () => { if (!C('te').checked) { M.cerrar(); return; } if (await pedirMic(msg)) { C('tg').checked = false; msg.textContent = 'Te escucho. Usa audífonos para que no se cuele el metrónomo.'; } else C('te').checked = false; };
  bp.onclick = () => {
    if (sec) return alto(); const E8 = cp; bien = new Set(); let act = -1; g.forEach(x => x.classList.remove('si', 'no')); pon(bp, IC.alto, 'Parar');
    if (mic.on) oye = cada(() => { if (act < 0) return; const f = M.tono(); if (!f) return; const m = T.midiDeHz(f); for (const k of [act, act - 1]) { const e = ev[k]; if (e?.notas.some(n => { const o = son(n); return e.notas.length > 1 ? Math.abs(((m - o + 18) % 12) - 6) < .6 : Math.abs(m - o) < (n.x ? 2.6 : .6); })) { bien.add(k); g[k].classList.remove('no'); g[k].classList.add('si'); break; } } });
    const vuelta = primera => { sec = A.secuencia({ bpm:+$('.tempo input', el).value, pulso:1 / sub, total: tot + (primera ? E8 : 0), swing:s.swing,
      sonar: (i, t, d) => { const k = primera ? i - E8 : i; if ((i % cp) % sub === 0 && (k < 0 || C('tm').checked)) A.clic(t, i % cp === 0); if (k >= 0 && C('tg').checked) ev.filter(e => e.ini === k).forEach(e => e.notas.forEach(n => A.nota(son(n), t, { vol: e.notas.length > 1 ? .36 : .5, dur: e.dur * d * .95, x:n.x }))); },
      ver: i => { const k = primera ? i - E8 : i; if (k < 0) { msg.textContent = 'Entrada: ' + (Math.floor(i / sub) + 1); return; } if (k === 0) msg.textContent = 'Toca con el cursor.'; const n = ev.findIndex(e => e.ini <= k && k < e.ini + e.dur); if (n !== act) { if (oye && act > 0 && ev[act - 1].notas.length && !bien.has(act - 1)) g[act - 1].classList.add('no'); act = n; }
        cu.style.opacity = 1; cu.setAttribute('x', 28 + k * PXT); if (k % 4 === 0) sc.scrollTo({ left: Math.max(0, k * PXT - sc.clientWidth * .3), behavior:'smooth' }); },
      fin: () => { const son = ev.filter(e => e.notas.length).length; if (oye) { const p = Math.round(bien.size / son * 100); msg.textContent = `Acertaste el ${p} % de las notas. ${p >= 85 ? 'Sube 4 bpm.' : 'Baja 10 bpm y repite.'}`; } else msg.textContent = 'Completo. ¿Salió limpio? Sube 4 bpm; si no, baja 10.'; if (!s._ya) { s._ya = 1; premiar(5, { tabs:1 }); } if (s.k && record('t>' + s.k, sec?.bpm || +$('.tempo input', el).value)) msg.textContent += ' Tu mejor tempo hasta ahora.'; listo(true); if (C('tb').checked) { bien.clear(); act = -1; g.forEach(x => x.classList.remove('si', 'no')); vuelta(false); } else alto(); } }); };
    vuelta(true);
  };
};
P.ritmo = (el, s, listo) => {
  const n = s.pat.length, cmp = s.comp || 4, np = n / cmp, fu = q => cmp === 4 ? q === np || q === 3 * np : q > 0 && q % np === 0, U = { D:'↓', U:'↑', x:'×', '-':'·' }; let sec;
  el.innerHTML = `<h2>${s.h}</h2>${s.tip ? `<p>${s.tip}</p>` : ''}<div class="fila acs">${[...new Set(s.ch)].map(c => `<div data-c="${c}">${dibAcorde(c)}</div>`).join('')}</div><p class="comp" aria-live="off">Compás <b>1</b> de ${s.ch.length}: <b>${s.ch[0]}</b></p><div class="pat p${n}" style="${cmp === 4 ? '' : `grid-template-columns:repeat(${n},1fr)`}">${[...s.pat].map((c, i) => `<span class="${c}"><b>${U[c]}</b><small>${np === 2 ? (i % 2 ? 'y' : i / 2 + 1) : (i % 4 ? 'eya'[i % 4 - 1] : i / 4 + 1)}</small></span>`).join('')}</div><div class="ctl">${btn('p', IC.play, 'Tocar', 'rojo')}${tempo(s.bpm)}</div><div class="fila chips"><label><input type="checkbox" id="rg" checked><span>Guitarra guía</span></label><label><input type="checkbox" id="rb" checked><span>Batería</span></label></div>`;
  const bp = $('[data-b=p]', el), sp = $$('.pat span', el), co = $('.comp', el); conTempo(el, v => sec && (sec.bpm = v));
  const marca = (c, k) => { $$('.acs>div', el).forEach(d => d.classList.toggle('on', d.dataset.c === c)); co.innerHTML = `Compás <b>${k + 1}</b> de ${s.ch.length}: <b>${c}</b>`; }; marca(s.ch[0], 0);
  bp.onclick = () => { if (sec) { sec.parar(); sec = null; pon(bp, IC.play, 'Tocar'); sp.forEach(x => x.classList.remove('on')); return; } pon(bp, IC.alto, 'Parar'); let v = 0;
    sec = A.secuencia({ bpm:+$('.tempo input', el).value, pulso:cmp / n, sonar: (i, t, d) => { const k = i - n, q = ((i % n) + n) % n, neg = np; if (k < 0) { if (q % neg === 0) A.clic(t, q === 0); return; }
      if ($('#rb', el).checked) { if (q % (np / 2) === 0) A.bat.H(t); if (q === 0 || (cmp === 4 && q === n / 2)) A.bat.K(t); if (fu(q)) A.bat.S(t); }
      const c = s.pat[q]; if ($('#rg', el).checked) { if (c === 'x') A.apagado(t); else if (c !== '-') { let j = 1; while (q + j < n && s.pat[q + j] === '-') j++; A.acorde(s.ch[Math.floor(k / n) % s.ch.length], t, { dir:c, vol: (cmp === 4 ? fu(q) : q === 0) ? .33 : .25, dur: d * j * .97 }); } } },
      ver: i => { const k = i - n, q = i % n; sp.forEach((x, j) => x.classList.toggle('on', j === q)); if (k < 0) { co.textContent = 'Entrada…'; return; } if (q === 0) { const b = Math.floor(k / n); marca(s.ch[b % s.ch.length], b % s.ch.length); if (b === s.ch.length && !v++) listo(true); } } }); };
};
P.cambio = (el, s, listo) => {
  const k = 'c>' + [s.a, s.b].sort().join('>'); let n = 0, vivo = false, obj, solto = 0;
  el.innerHTML = `<h2>Cambios en un minuto</h2><div class="fila acs"><div data-c="${s.a}">${dibAcorde(s.a)}</div><div data-c="${s.b}">${dibAcorde(s.b)}</div></div><p>Alterna los dos acordes. Toca el contador, usa la barra espaciadora o deja que el micrófono cuente por ti.${s.meta ? ` Meta: <b>${s.meta}</b>.` : ''}</p><button type="button" class="cuenta" disabled><b>0</b><span>60 s</span></button><div class="fila">${btn('p', IC.play, 'Empezar', 'rojo')}${btn('m', IC.mic, 'Contar con micrófono')}</div><p class="msg" role="status">Tu récord: ${E.rec[k] || 0}</p>`;
  const cu = $('.cuenta', el), msg = $('.msg', el), bp = $('[data-b=p]', el);
  const suma = () => { if (!vivo) return; n++; $('b', cu).textContent = n; obj = obj === s.a ? s.b : s.a; marca(); }, marca = () => $$('.acs>div', el).forEach(d => d.classList.toggle('on', d.dataset.c === obj));
  cu.onclick = suma; const tec = e => { if (e.code === 'Space' && vivo) { e.preventDefault(); if (!e.repeat) suma(); } }; document.addEventListener('keydown', tec);
  $('[data-b=m]', el).onclick = async () => { if (await pedirMic(msg)) msg.textContent = 'Micrófono listo. Rasguea fuerte y claro en cada cambio.'; };
  bp.onclick = () => { bp.disabled = true; n = 0; $('b', cu).textContent = 0; let c = 3; msg.textContent = 'Prepárate…';
    reloj(3, q => { $('span', cu).textContent = q ? 'Empieza en ' + q : '¡Ya!'; if (q && q !== c + 1) A.clic(A.ahora() + .01, false); c = q; }, () => { vivo = true; cu.disabled = false; cu.focus({ preventScroll:true }); obj = s.b; marca(); msg.textContent = 'Cuenta solo los que suenan bien.'; let oye;
      if (mic.on) oye = cada(() => { if (M.nivel() < .012) return; const v = M.croma(), o = obj === s.a ? s.b : s.a, d = T.parecido(v, T.notasAcorde(obj)) - T.parecido(v, T.notasAcorde(o)); solto = d > .05 ? solto + 1 : 0; if (solto > 5) { solto = 0; suma(); } });
      reloj(60, q => ($('span', cu).textContent = q + ' s'), () => { vivo = false; cu.disabled = true; bp.disabled = false; pon(bp, IC.play, 'Otra vez'); oye?.parar(); const r = record(k, n); A.premio(); const p = puntosJuego('cambios', n); premiar(p, { cambios:n }); msg.textContent = `${n} cambios, +${p} puntos.${r ? ' Nuevo récord.' : ` Tu récord: ${E.rec[k]}.`}${s.meta ? (n >= s.meta ? ' Meta superada.' : ` Te faltan ${s.meta - n} para la meta.`) : ''}`; listo(true); }); }); };
  return () => document.removeEventListener('keydown', tec);
};
P.juegonota = (el, s, listo) => { // s.n = cantidad (lección) o s.seg = contrarreloj
  let r, seg = 0, pts = 0, err = 0, quedan = s.n, rango = 5, vivo = false;
  const cl = s.penta ? 'lectura' : 'notas'; el.innerHTML = `<h2>${s.penta ? 'Lectura a primera vista' : 'Caza notas'}</h2>${s.seg ? `<div class="fila chips"><label><input type="radio" name="rg" id="g5" checked><span>Trastes 0–5</span></label><label><input type="radio" name="rg" id="g12"><span>Trastes 0–12</span></label></div>` : ''}<div class="hud" ${s.seg ? '' : 'hidden'}><span class="bar"><i style="width:100%"></i></span><b class="ac">0</b><span class="sg"></span></div><p class="pide" role="status">Encuentra la nota que te pido en el diapasón. También puedes tocarla en tu guitarra.</p><div class="mapa"></div><div class="fila">${btn('p', IC.play, 'Empezar', 'rojo')}${btn('m', IC.mic, 'Responder con mi guitarra')}</div><p class="msg" role="status">${s.seg ? `Tu récord: ${E.rec[cl] || 0}` : ''}</p>`; if (s.penta) $('.fila.chips', el)?.remove();
  const mp = $('.mapa', el), pd = $('.pide', el), msg = $('.msg', el), bp = $('[data-b=p]', el), pinta = (d = []) => { mp.innerHTML = dibNeck({ dots:d, de:0, a:rango, activo:true }); $$('.toca', mp).forEach(q => { q.onclick = () => responde(+q.dataset.c, +q.dataset.f); q.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(), q.onclick(); } }; }); };
  if (s.seg && !s.penta) { $('#g5', el).onchange = () => { rango = 5; pinta(); }; $('#g12', el).onchange = () => { rango = 12; pinta(); }; }
  const nueva = () => { let q; if (s.penta) { do { const [c, f] = azar([[6,0],[6,1],[6,3],[5,0],[5,2],[5,3],[4,0],[4,2],[4,3],[3,0],[3,2],[2,0],[2,1],[2,3],[1,0],[1,1],[1,3]]); q = { c, f, p:T.pc(T.midiDe(c, f)) }; } while (r && q.c === r.c && q.f === r.f); r = q; pd.innerHTML = dibPenta([T.midiDe(r.c, r.f)], false); return; } do { const c = azar(s.cuerdas || [1,2,3,4,5,6]), f = Math.floor(Math.random() * (Math.min(rango, 11) + 1)); q = { c, f, p:T.pc(T.midiDe(c, f)) }; } while ([1,3,6,8,10].includes(q.p) || (r && q.p === r.p && q.c === r.c)); r = q; pd.innerHTML = `Busca <b>${T.NOTAS[r.p]}</b> en la <b>${r.c}.ª cuerda</b>`; };
  const fin = () => { vivo = false; bp.disabled = false; pon(bp, IC.play, 'Otra vez'); A.premio(); const m = s.seg && record(cl, pts), p = puntosJuego(cl, pts * 3); premiar(p, { [cl]:pts }); pd.textContent = 'Terminado'; msg.textContent = `${pts} aciertos y ${err} errores, +${p} puntos.${m ? ' Nuevo récord.' : ''}`; listo(true); };
  let pausa = false; const responde = (c, f) => { A.nota(T.midiDe(c, f)); if (!vivo || pausa) return; const ok = s.penta ? T.midiDe(c, f) === T.midiDe(r.c, r.f) : c === r.c && T.pc(T.midiDe(c, f)) === r.p; ok ? (pts++, seg++, A.acierto(seg)) : (err++, seg = 0); $('.ac', el).textContent = pts; $('.sg', el).textContent = seg > 2 ? seg + ' seguidas' : ''; pausa = true;
    pinta(ok ? [[c, f, T.NOTAS[r.p]]] : [[c, f, T.NOTAS[T.pc(T.midiDe(c, f))], true], [r.c, r.f, T.NOTAS[r.p]]]); msg.textContent = `${pts} aciertos`; if (!ok) pd.innerHTML = `Eso es ${T.NOTAS[T.pc(T.midiDe(c, f))]} en la ${c}.ª. <b>${T.NOTAS[r.p]}</b> estaba en el traste ${r.f}.`;
    const k = turno; setTimeout(() => { pausa = false; if (k !== turno || !vivo) return; if (s.n && --quedan <= 0) return fin(); pinta(); nueva(); }, ok ? 450 : 1500); };
  $('[data-b=m]', el).onclick = async () => { if (!await pedirMic(msg)) return; msg.textContent = 'Te escucho: toca la nota en tu guitarra.'; let ig = 0; cada(() => { if (!vivo || pausa) { ig = 0; return; } const f = M.tono(); if (!f) { ig = 0; return; } const m = T.midiDeHz(f), o = T.midiDe(r.c, r.f); ig = Math.abs(m - o) < .5 ? ig + 1 : 0; if (ig > 6) { ig = 0; responde(r.c, r.f); } }); };
  bp.onclick = () => { bp.disabled = true; pts = err = seg = 0; quedan = s.n; vivo = true; pinta(); nueva(); if (s.seg) reloj(s.seg, q => { pon(bp, '', q + ' s'); $('.hud i', el).style.width = q / s.seg * 100 + '%'; }, fin); }; pinta();
};
P.oido = (el, s, listo) => {
  const MO = { intervalos:{ n:'Intervalos', o:[['Tercera menor',3],['Tercera mayor',4],['Cuarta',5],['Quinta',7],['Octava',12]] }, acordes:{ n:'Tipo de acorde', o:[['Mayor',''],['Menor','m'],['Séptima','7'],['Mayor séptima','maj7']] } };
  let mo = s.modo || 'acordes', r, k = 0, ok = 0; const N = s.n || 10;
  const suena = () => { const t = A.ahora() + .03; if (mo === 'intervalos') { A.nota(r.b, t, { dur:.7 }); A.nota(r.b + r.v, t + .75, { dur:1.4 }); A.nota(r.b, t + 1.6); A.nota(r.b + r.v, t + 1.6); } else T.FORMULAS[r.v].concat(12).sort((a, b) => a - b).forEach((x, i) => A.nota(r.b + x, t + i * .03, { vol:.32 })); };
  const marco = () => { el.innerHTML = `<h2>${MO[mo].n} de oído</h2>${s.modo ? '' : `<div class="fila chips">${Object.keys(MO).map(m => `<label><input type="radio" name="mo" id="mo-${m}" ${m === mo ? 'checked' : ''}><span>${MO[m].n}</span></label>`).join('')}</div>`}<p>Escucha y elige. Truco: canta la nota de abajo y después la de arriba.</p><div class="fila">${btn('p', IC.play, 'Empezar', 'rojo')}</div><div class="ops dos">${MO[mo].o.map(([t], i) => `<button type="button" data-i="${i}" disabled>${t}</button>`).join('')}</div><p class="msg" role="status"></p>`;
    if (!s.modo) Object.keys(MO).forEach(m => ($('#mo-' + m, el).onchange = () => { mo = m; k = ok = 0; marco(); }));
    const bp = $('[data-b=p]', el), msg = $('.msg', el), bs = $$('[data-i]', el); let en = false;
    const sig = () => { const [n, v] = azar(MO[mo].o); r = { n, v, b:50 + Math.floor(Math.random() * 10) }; bs.forEach(b => { b.disabled = false; b.className = ''; }); suena(); };
    bp.onclick = () => { if (en) return suena(); en = true; k = ok = 0; pon(bp, IC.play, 'Repetir sonido'); msg.textContent = `1 de ${N}`; sig(); };
    bs.forEach((b, i) => (b.onclick = () => { const o = MO[mo].o[i], bien = o[0] === r.n; if (bien) { ok++; A.acierto(ok); } k++; bs.forEach((q, j) => { q.disabled = true; if (MO[mo].o[j][0] === r.n) q.className = 'bien'; }); if (!bien) b.className = 'mal'; msg.textContent = bien ? 'Correcto.' : `Era ${r.n.toLowerCase()}. Escúchala otra vez.`; if (!bien) suena(); const tu = turno;
      setTimeout(() => { if (tu !== turno || !en) return; if (k >= N) { en = false; if (N === 10) record('oido', ok); const p = puntosJuego('oido', ok * 4); premiar(p, { oido:ok }); pon(bp, IC.play, 'Otra vez'); msg.textContent = `${ok} de ${N}, +${p} puntos.`; listo(true); } else { msg.textContent = `${k + 1} de ${N}`; sig(); } }, bien ? 900 : 2600); })); };
  marco();
};
// Eco: escucha una frase de la pentatónica y repítela en el mástil o con tu guitarra.
P.eco = (el, s, listo) => {
  const CJ = [[6,5],[6,8],[5,5],[5,7],[4,5],[4,7],[3,5],[3,7],[2,5],[2,8],[1,5],[1,8]]; let fr = [], pos = 0, k = 0, ok = 0, lg = s.largo || 3, en = false, pausa = false, falla = false; const N = s.n || 8;
  el.innerHTML = `<h2>Eco</h2><p>Escucha la frase y repítela en el mástil o con tu guitarra. La primera nota va marcada.</p><div class="puntos-e"></div><div class="mapa"></div><div class="fila">${btn('p', IC.play, 'Empezar', 'rojo')}${btn('m', IC.mic, 'Responder con mi guitarra')}</div><p class="msg" role="status">${s.n ? '' : `Tu récord: ${E.rec.eco || 0} de 8`}</p>`;
  const mp = $('.mapa', el), msg = $('.msg', el), bp = $('[data-b=p]', el), pt = $('.puntos-e', el), m = i => T.midiDe(...CJ[i]);
  const pinta = (i, mal) => { mp.innerHTML = dibNeck({ dots:i == null ? [] : [[...CJ[i], T.NOTAS[T.pc(m(i))], mal]], de:5, a:8, activo:true }); $$('.toca', mp).forEach(q => { q.onclick = () => toca(T.midiDe(+q.dataset.c, +q.dataset.f)); q.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(), q.onclick(); } }; }); }, marca = () => (pt.innerHTML = fr.map((_, i) => `<i class="${i < pos ? 'si' : ''}"></i>`).join(''));
  const suena = () => { A.callar(); const t = A.ahora() + .1; fr.forEach((i, j) => A.nota(m(i), t + j * .5, { dur:.6 })); };
  const nueva = () => { fr = [Math.floor(Math.random() * 6) + 2]; while (fr.length < lg) { const u = fr.at(-1), v = Math.max(0, Math.min(11, u + azar([-2,-1,-1,1,1,2]))); if (v !== u) fr.push(v); } pos = 0; falla = false; pausa = false; pinta(fr[0]); marca(); msg.textContent = `${k + 1} de ${N}`; suena(); };
  const toca = (x, mudo) => { if (!mudo) A.nota(x, undefined, { dur:.8 }); if (!en || pausa) return; if (x === m(fr[pos])) { pinta(fr[pos]); pos++; marca(); if (pos === fr.length) { pausa = true; k++; if (!falla) { ok++; if (!s.n && ok % 3 === 0) lg = Math.min(6, lg + 1); } msg.textContent = falla ? 'Ahí está.' : 'Perfecto, a la primera.'; const tu = turno; setTimeout(() => { if (tu !== turno) return; A.acierto(ok); setTimeout(() => { if (tu !== turno) return; k >= N ? fin() : nueva(); }, 800); }, 500); } } else { falla = true; pos = 0; marca(); msg.textContent = 'Esa no. Escúchala otra vez y empieza desde la primera.'; pausa = true; const tu = turno; setTimeout(() => { if (tu !== turno) return; pinta(fr[0]); suena(); pausa = false; }, 700); } };
  const fin = () => { en = false; pon(bp, IC.play, 'Otra vez'); if (!s.n) record('eco', ok); const p = puntosJuego('eco', ok * 6); premiar(p, { oido:ok }); msg.textContent = `${ok} de ${N} a la primera, +${p} puntos.`; listo(true); };
  bp.onclick = () => { if (en) return suena(); en = true; k = ok = 0; lg = s.largo || 3; pon(bp, IC.play, 'Repetir frase'); nueva(); };
  $('[data-b=m]', el).onclick = async () => { if (!await pedirMic(msg)) return; msg.textContent = 'Te escucho. Espera a que termine la frase y tócala.'; let ig = 0, ult = 0; cada(() => { if (!en || pausa || A.sonando()) { ig = 0; ult = 0; return; } const f = M.tono(); if (!f) { ig = 0; ult = 0; return; } const x = Math.round(T.midiDeHz(f)); if (x === ult) { if (++ig === 7) toca(x, true); } else { ult = x; ig = 0; } }); };
  pinta();
};
P.jam = (el, s, listo) => {
  let id = s.id || 'blues', sec, j; const D = { shuffle:['K--SK--S'], rock:['K-S-KKS-'], funk:['K--KS-K---K-S--K'], balada:['K-S---S-'], bossa:['K--KK--K'] };
  const marco = () => { j = JAMS[id]; el.innerHTML = `<h2>${s.libre ? 'Improvisa' : 'Improvisa: ' + j.n}</h2>${s.libre ? `<label class="sel">Pista <select id="pista">${Object.entries(JAMS).map(([k, v]) => `<option value="${k}" ${k === id ? 'selected' : ''}>${v.n}</option>`).join('')}</select></label>` : ''}<p>${T.ESCALAS[j.esc[0]].n} de ${T.NOTAS[j.esc[1]]}. ${j.tip} Las notas con aro pertenecen al acorde que suena.</p><div class="vuelta">${j.c.map(c => `<span>${c}</span>`).join('')}</div><div class="mapa"></div><div class="ctl">${btn('p', IC.play, 'Iniciar pista', 'rojo')}${tempo(j.bpm)}</div>`;
    const mp = $('.mapa', el), vs = $$('.vuelta span', el), pinta = c => (mp.innerHTML = dibNeck({ esc:j.esc[0], raiz:j.esc[1], de:j.de, a:j.a, tonos:T.notasAcorde(c) })), bp = $('[data-b=p]', el); pinta(j.c[0]); conTempo(el, v => sec && (sec.bpm = v));
    if (s.libre) $('#pista', el).onchange = e => { sec?.parar(); sec = null; id = e.target.value; marco(); };
    bp.onclick = () => { if (sec) { sec.parar(); sec = null; pon(bp, IC.play, 'Iniciar pista'); return; } pon(bp, IC.alto, 'Parar'); let hecho = false; const f = j.feel, n = f === 'funk' ? 16 : f === 'shuffle' ? 8 : 8, pat = f === 'shuffle' ? 'K-S-K-S-' : D[f][0], jj = j;
      sec = A.secuencia({ bpm:+$('.tempo input', el).value, pulso:4 / n, swing:f === 'shuffle', sonar: (i, t, d) => { const k = i - n, q = i % n; if (k < 0) { if (q % (n / 4) === 0) A.clic(t, q === 0); return; } const c = jj.c[Math.floor(k / n) % jj.c.length], rz = T.leerAcorde(c).raiz, b = 28 + T.pc(rz - 4);
        if (pat[q] === 'K') A.bat.K(t); if (pat[q] === 'S') A.bat.S(t); if (f !== 'balada' || q % 2 === 0) A.bat.H(t);
        const fm = T.FORMULAS[T.leerAcorde(c).tipo], ter = fm[fm.length > 4 ? 2 : 1];
        if (f === 'shuffle') { if (q % 2 === 0) A.bajo(b + [0, ter, 7, 9][q / 2], t, d * 1.7); if (q === 3 || q === 7) A.acorde(c, t, { vol:.15, dur:.12 }); }
        if (f === 'rock') { A.bajo(b, t, d * .8); if (q === 0 || q === 3) A.acorde(c, t, { vol:.16, dur:d * 2.6 }); }
        if (f === 'funk') { if ([0,3,6,10].includes(q)) A.bajo(b + (q === 6 ? 12 : q === 10 ? 7 : 0), t, d * 1.3); if ([4,7,12,14].includes(q)) A.acorde(c, t, { vol:.14, dur:.07, dir:'U' }); }
        if (f === 'bossa') { if (q === 0 || q === 3) A.bajo(b, t, d * .9); if (q === 4 || q === 7) A.bajo(b + 7, t, d * .9); if ([0,2,5].includes(q)) A.acorde(c, t, { vol:.13, dur:d * 1.2 }); }
        if (f === 'balada') { if (q === 0 || q === 5) A.bajo(b, t, d * 2.4); if (q % 2 === 0) { const m = T.midisAcorde(c); A.nota(m[[0, 2, 3, 2][q / 2] % m.length], t, { vol:.2 }); } } },
        ver: i => { const k = i - n; if (k < 0 || k % n) return; const b = k / n; vs.forEach((x, q) => x.classList.toggle('on', q === b % jj.c.length)); pinta(jj.c[b % jj.c.length]); if (b === Math.max(jj.c.length, 8) && !hecho) { hecho = true; premiar(puntosJuego('jam', 15), { jam:1 }); listo(true); } } }); }; };
  marco();
};
P.afinador = (el, s, listo = () => {}) => {
  let af = 'estandar', fija = -1, his = [], oye, quieto = 0, tuvo = 0;
  el.innerHTML = `<h2>Afinador</h2><label class="sel">Afinación <select id="afi">${Object.entries(T.AFINACIONES).map(([k, v]) => `<option value="${k}">${v.n}</option>`).join('')}</select></label><div class="afi"><svg viewBox="0 0 320 168" class="arco" aria-hidden="true">${[...Array(41)].map((_, i) => { const a = (-60 + i * 3) * Math.PI / 180, r = i % 10 ? 138 : 128, c = Math.abs(i - 20) <= 1 ? 'cen' : ''; return `<line class="${c}" x1="${160 + r * Math.sin(a)}" y1="${164 - r * Math.cos(a)}" x2="${160 + 152 * Math.sin(a)}" y2="${164 - 152 * Math.cos(a)}"/>`; }).join('')}<path class="agu" d="M160 164L158 34h4z"/></svg><div class="nota">–</div><p class="msg" role="status">Activa el micrófono o toca una cuerda para oír su referencia.</p></div><div class="cds"></div><div class="fila">${btn('m', IC.mic, 'Activar micrófono', 'rojo')}</div><p class="nota-p">El sonido se analiza en tu dispositivo; no se graba ni se envía.</p>`;
  const no = $('.nota', el), ag = $('.agu', el), cj = $('.afi', el), msg = $('.msg', el), cds = $('.cds', el), bm = $('[data-b=m]', el);
  const cuerdas = () => { cds.innerHTML = T.AFINACIONES[af].m.map((m, i) => `<button type="button" data-i="${i}" aria-pressed="${fija === i}"><b>${T.NOTAS[T.pc(m)]}</b><small>${6 - i}.ª</small></button>`).join(''); $$('button', cds).forEach(b => (b.onclick = () => { const i = +b.dataset.i; fija = fija === i && mic.on ? -1 : i; if (!mic.on) A.nota(T.AFINACIONES[af].m[i], undefined, { dur:2.3 }); his = []; cuerdas(); msg.textContent = mic.on ? (fija < 0 ? 'Detección automática de cuerda.' : `Fijada la ${6 - i}.ª cuerda.`) : 'Iguala tu cuerda con este tono.'; })); }; cuerdas();
  $('#afi', el).onchange = e => { af = e.target.value; fija = -1; his = []; cuerdas(); };
  bm.onclick = async () => { if (mic.on) { oye?.parar(); M.cerrar(); pon(bm, IC.mic, 'Activar micrófono'); cj.className = 'afi'; no.textContent = '–'; return; } if (!await pedirMic(msg)) return; fija = -1; cuerdas(); pon(bm, IC.alto, 'Apagar micrófono'); msg.textContent = 'Toca una cuerda y déjala sonar.'; let f = 0;
    oye = cada(() => { if (++f % 3) return; const h = M.tono(); if (!h) { if (++quieto > 40) { his = []; } return; } quieto = 0; const m = T.midiDeHz(h); if (his.length && Math.abs(m - his.at(-1)) > 1) his = []; his.push(m); if (his.length > 7) his.shift(); if (his.length < 3) return;
      const x = [...his].sort((a, b) => a - b)[his.length >> 1], ms = T.AFINACIONES[af].m, i = fija >= 0 ? fija : ms.reduce((a, v, q) => (Math.abs(v - x) < Math.abs(ms[a] - x) ? q : a), 0), c = Math.round((x - ms[i]) * 100), ok = Math.abs(c) <= 4;
      no.textContent = T.NOTAS[T.pc(ms[i])]; ag.style.transform = `rotate(${Math.max(-50, Math.min(50, c)) * 1.2}deg)`; cj.className = 'afi on' + (ok ? ' ok' : ''); msg.textContent = ok ? 'Afinada' : `${Math.abs(c)} cents ${c < 0 ? 'abajo: tensa la cuerda' : 'arriba: afloja la cuerda'}`; $$('button', cds).forEach((b, q) => { b.classList.toggle('on', q === i); if (ok && q === i && ++tuvo > 6) { b.classList.add('ok'); tuvo = 0; } }); if ($$('.ok', cds).length === 6) listo(true); }); };
};
P.metronomo = el => {
  let bpm = E.rec.bpm || 80, comp = 4, sec, toques = [];
  el.innerHTML = `<h2>Metrónomo</h2><div class="pulsos"></div>${tempo(bpm, 40, 220)}<div class="fila">${btn('-', '', '−4')}${btn('t', '', 'Marcar tempo')}${btn('+', '', '+4')}</div><div class="fila chips">${[2,3,4,6].map(c => `<label><input type="radio" name="cp" id="cp${c}" ${c === 4 ? 'checked' : ''}><span>${c === 6 ? '6/8' : c + '/4'}</span></label>`).join('')}<label><input type="checkbox" id="sube"><span>Subir 4 bpm cada 4 compases</span></label></div><div class="fila">${btn('p', IC.play, 'Iniciar', 'rojo')}</div>`;
  const pu = $('.pulsos', el), r = $('.tempo input', el), o = $('.tempo output', el), pinta = () => (pu.innerHTML = '<i></i>'.repeat(comp)), pone = v => { bpm = Math.max(40, Math.min(220, Math.round(v))); r.value = bpm; o.textContent = bpm; if (sec) sec.bpm = bpm; E.rec.bpm = bpm; }; pinta(); r.oninput = () => pone(+r.value); r.onchange = guardar;
  $('[data-b="-"]', el).onclick = () => pone(bpm - 4); $('[data-b="+"]', el).onclick = () => pone(bpm + 4);
  $('[data-b=t]', el).onclick = () => { const t = performance.now(); if (t - toques.at(-1) > 2000) toques = []; toques.push(t); if (toques.length > 5) toques.shift(); if (toques.length > 1) pone(60000 * (toques.length - 1) / (t - toques[0])); };
  const bp = $('[data-b=p]', el), va = () => { if (sec) { sec.parar(); sec = null; pon(bp, IC.play, 'Iniciar'); return; } pon(bp, IC.alto, 'Parar'); const c = comp; sec = A.secuencia({ bpm, pulso: c === 6 ? .5 : 1, sonar: (i, t) => A.clic(t, i % c === 0 || (c === 6 && i % 6 === 3)), ver: i => { $$('i', pu).forEach((x, k) => x.classList.toggle('on', k === i % c)); if (i && i % (c * 4) === 0 && $('#sube', el).checked) pone(bpm + 4); } }); }; bp.onclick = va;
  [2,3,4,6].forEach(c => ($('#cp' + c, el).onchange = () => { comp = c; pinta(); if (sec) { va(); va(); } }));
};
P.acordes = el => {
  const F = { Todos:() => 1, Mayores:t => t === '', Menores:t => t === 'm', Séptimas:t => ['7','m7','maj7'].includes(t), 'Power chords':t => t === '5', Color:t => ['add9','sus4','sus2','m7♭5','9','7♯9'].includes(t) }; let f = 'Todos';
  el.innerHTML = `<h2>Acordes</h2><p>Toca un diagrama para escucharlo.</p><div class="fila chips">${Object.keys(F).map((k, i) => `<label><input type="radio" name="fa" id="fa${i}" value="${k}" ${i ? '' : 'checked'}><span>${k}</span></label>`).join('')}</div><div class="rej"></div>`;
  const pinta = () => { $('.rej', el).innerHTML = Object.keys(T.ACORDES).filter(c => F[f](T.leerAcorde(c).tipo)).map(c => `<button type="button" class="ca" data-c="${c}">${dibAcorde(c)}<small>${c.includes('·') ? 'Forma de ' + c.split('·')[1] : T.nombreAcorde(c)}</small></button>`).join(''); $$('.ca', el).forEach(b => (b.onclick = () => A.acorde(b.dataset.c))); }; $$('[name=fa]', el).forEach(i => (i.onchange = () => { f = i.value; pinta(); })); pinta();
};
P.escalas = el => {
  let r = 9, e = 'pentam'; el.innerHTML = `<h2>Escalas</h2><div class="fila"><label class="sel">Raíz <select id="er">${T.NOTAS.map((n, i) => `<option value="${i}" ${i === r ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label class="sel">Escala <select id="ee">${Object.entries(T.ESCALAS).map(([k, v]) => `<option value="${k}" ${k === e ? 'selected' : ''}>${v.n}</option>`).join('')}</select></label>${btn('p', IC.play, 'Escuchar')}</div><p class="msg"></p><div class="mapa"></div>`;
  const pinta = () => { $('.msg', el).textContent = 'Notas: ' + T.ESCALAS[e].i.map(i => T.NOTAS[T.pc(r + i)]).join(', ') + '. La raíz está en rojo.'; $('.mapa', el).innerHTML = dibNeck({ esc:e, raiz:r, de:0, a:12 }); };
  $('#er', el).onchange = x => { r = +x.target.value; pinta(); }; $('#ee', el).onchange = x => { e = x.target.value; pinta(); }; $('[data-b=p]', el).onclick = () => { A.callar(); const t = A.ahora() + .03, b = 45 + T.pc(r - 9); [...T.ESCALAS[e].i, 12].forEach((i, k) => A.nota(b + i, t + k * .28)); }; pinta();
};
P.tonos = el => {
  const L = [['Country','Puente',10,8,'Limpio, un poco de compresión y eco corto'],['Rock and roll','Puente',8,6,'Saturación ligera: que ensucie al atacar fuerte'],['Indie y pop','Medio',9,8,'Limpio con reverberación amplia'],['Funk','Medio',8,9,'Muy limpio, graves bajos'],['Blues','Mástil',7,7,'Al borde de la saturación'],['Jazz','Mástil',7,3,'Limpio y oscuro, sin efectos'],['Rock pesado','Puente',10,5,'Más ganancia y medios; recorta agudos si chilla']];
  el.innerHTML = `<h2>Tonos para tu Telecaster</h2><p>Puntos de partida con el selector de tres posiciones. Los números van de 0 a 10; ajusta con el oído.</p><div class="tonos">${L.map(([g, p, v, t, a]) => `<div><h3>${g}</h3><div class="sl" aria-label="Selector: ${p}">${['Puente','Medio','Mástil'].map(x => `<span class="${x === p ? 'on' : ''}">${x}</span>`).join('')}</div>${[['Volumen', v], ['Tono', t]].map(([n, k]) => `<div class="pe"><span>${n}</span><i><b style="width:${k * 10}%"></b></i><span>${k}</span></div>`).join('')}<p>${a}</p></div>`).join('')}</div>`;
};
