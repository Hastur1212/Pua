import { NIVELES, LECCIONES, PREGUNTAS, TABS } from './curso.js'; import * as S from './estado.js'; import { E } from './estado.js';
import { P, $, $$, conAviso, limpiarPiezas, premiar, barajar, alPedirMic } from './piezas.js'; import { IC, estrellas, dibNeck } from './dibujos.js';
import { tocando, premio } from './audio.js'; import { mic } from './microfono.js';
const V = $('#vista'), C = $('#clase'); let nivel = null, soltar = null, abierta = false, ultimo = Date.now();
const RETOMA = 'pua-retoma';
// Instalación en el teléfono (solo en la web propia, no dentro de Claude)
let instalar = null; const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true, iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instalar = e; if (!abierta && !sub) pinta(true); });
addEventListener('appinstalled', () => { instalar = null; tostada('Púa quedó instalada'); if (!abierta && !sub) pinta(true); });
const tarjeta = () => window.claude || instalada() ? '' : `<section class="ancho sec inst"><div><h2>Lleva Púa en tu teléfono</h2><p>${instalar ? 'Se instala con su propio icono, abre a pantalla completa y funciona sin conexión.' : iOS ? 'En Safari, toca Compartir y luego «Agregar a inicio». Queda con su propio icono y funciona sin conexión.' : 'Ábrela en Chrome desde el teléfono, entra al menú ⋮ y elige «Instalar app» o «Agregar a pantalla principal».'}</p></div>${instalar ? '<button type="button" class="b rojo" id="inst"><span>Instalar app</span></button>' : ''}</section>`;
const conTarjeta = () => $('#inst')?.addEventListener('click', async () => { const e = instalar; instalar = null; await e.prompt(); pinta(true); });
// Evita que la pantalla se apague mientras practicas
let luz = null; const despierta = async () => { if (luz || document.hidden || !navigator.wakeLock) return; try { luz = await navigator.wakeLock.request('screen'); luz.addEventListener('release', () => (luz = null)); if (!abierta && !sub) luz.release(); } catch {} };

const cola = []; let mostrando = false;
function tostada(t) { cola.push(t); if (!mostrando) saca(); }
function saca() { const t = cola.shift(), e = $('#aviso'); mostrando = !!t; if (!t) return; e.textContent = t; e.classList.add('on'); setTimeout(() => { e.classList.remove('on'); setTimeout(saca, 250); }, 2400); }
conAviso(r => { r.nov.forEach(tostada); cabecera(); });

function cabecera() { $('#racha').textContent = S.racha(); $('#pts').textContent = E.pts.toLocaleString('es-CO'); }
const minutos = () => Math.floor((E.dias[S.hoy()]?.seg || 0) / 60);
const anillo = () => { const p = Math.min(1, (E.dias[S.hoy()]?.seg || 0) / 60 / E.meta); return `<svg viewBox="0 0 64 64" class="anillo" aria-hidden="true"><circle cx="32" cy="32" r="27"/><circle cx="32" cy="32" r="27" class="v" stroke-dasharray="${p * 169.6} 170"/></svg>`; };

const VIS = {
  ruta() {
    const sg = S.siguiente(), k = nivel ?? (sg ? sg.nivel : 5), n = NIVELES[k], ab = S.abierto(k), hechas = n.l.filter(l => E.lec[l.id]).length, C6 = [4,2,5,3,1,4], nuevo = !Object.keys(E.lec).length && !Object.keys(E.prueba).length;
    V.innerHTML = `<section class="banda"><div class="ancho"><div class="cab"><div><h1>${sg ? sg.n : 'Terminaste la ruta'}</h1><p>${sg ? (nuevo ? 'Tu primera lección. Si ya tocas algo, elige un nivel más alto y haz su prueba para saltar.' : `Tu siguiente lección, en el nivel ${sg.nivel + 1}.`) : 'Repite lecciones para llegar a tres estrellas o improvisa sobre una pista.'}</p>${sg ? `<button type="button" class="b blanco" id="sigue">${IC.play}<span>Empezar lección</span></button>` : ''}</div><div class="hoy">${anillo()}<div><b>${minutos()} de ${E.meta} min</b><span>practicados hoy</span></div></div></div></div>
    <div class="tabs scroll" role="tablist" aria-label="Niveles"><div class="ancho">${NIVELES.map((x, i) => `<button type="button" role="tab" id="niv${i}" aria-selected="${i === k}">${S.abierto(i) ? (S.nivelListo(i) ? IC.ok : '') : IC.candado}<span>${i + 1}. ${x.n}</span></button>`).join('')}</div></div>
    <div class="mastil ${ab ? '' : 'cerrado'}"><div class="ancho"><div class="trastes">${n.l.map((l, i) => { const e = E.lec[l.id] || 0, act = sg?.id === l.id; return `<button type="button" class="traste ${act ? 'act' : ''} ${e ? 'lista' : ''}" data-l="${l.id}" ${ab ? '' : 'disabled'} style="--c:${C6[i]}"><span class="mad">${i === 2 || i === 4 ? '<i class="inl"></i>' : ''}<i class="dedo">${e ? IC.ok : act ? IC.play : i + 1}</i></span><span class="tx"><b>${l.n}</b>${e ? estrellas(e) : `<small>${act ? 'Sigue aquí' : ab ? 'Disponible' : 'Bloqueada'}</small>`}</span></button>`; }).join('')}</div></div></div>
    <div class="ancho pie"><p>${n.d}. ${hechas} de 6 lecciones.</p>${ab ? '' : `<button type="button" class="b blanco" id="prueba"><span>Hacer la prueba y saltar aquí</span></button>`}</div></section>
    <section class="ancho sec"><h2>Retos de hoy</h2><div class="retos">${S.retos().map(r => { const h = Math.min(r.m, E.dias[S.hoy()]?.h[r.id] || 0); return `<a href="#${r.ir}" class="${h >= r.m ? 'ok' : ''}"><b>${r.n}</b><span class="bar"><i style="width:${h / r.m * 100}%"></i></span><small>${h >= r.m ? 'Cumplido' : `${h} de ${r.m}`}, 40 puntos</small></a>`; }).join('')}</div></section>
    <section class="ancho sec dos-col"><a class="gran" href="#practica"><h2>Rutina de 10 minutos</h2><p>Afinar, calentar, cambiar acordes, tocar e improvisar, según tu nivel.</p></a><a class="gran sua" href="#juegos"><h2>Juega un minuto</h2><p>Caza notas, oído y cambios de acorde para los ratos cortos.</p></a></section>${tarjeta()}`; conTarjeta();
    $('#sigue')?.addEventListener('click', () => leccion(sg.id)); $$('.traste').forEach(b => (b.onclick = () => leccion(b.dataset.l)));
    NIVELES.forEach((_, i) => ($('#niv' + i).onclick = () => { nivel = i; pinta(true); $('#niv' + i).focus({ preventScroll:true }); $('#niv' + i).scrollIntoView({ block:'nearest', inline:'center' }); })); $('#prueba')?.addEventListener('click', () => prueba(k));
  },
  practica() {
    const f = Object.entries(E.falla).filter(([, v]) => v > 0).length, ej = LECCIONES.filter(l => S.abierto(l.nivel)).flatMap(l => l.s.filter(s => s.t === 'tab' || s.t === 'ritmo').map(s => ({ s, l })));
    V.innerHTML = `<section class="ancho sec"><h1>Practicar</h1><div class="rut"><div><h2>Rutina de hoy</h2><ol>${rutina().map(s => `<li><b>${s.min}′</b> ${s.nom}</li>`).join('')}</ol></div><button type="button" class="b blanco" id="ru">${IC.play}<span>Empezar rutina</span></button></div>
    <div class="fila-b"><div><h2>Repaso</h2><p>${f ? `Tienes ${f} ${f === 1 ? 'pregunta' : 'preguntas'} por reforzar. Vuelven hasta que las aciertes.` : 'Cinco preguntas de lo que ya viste. Las que falles volverán hasta que las aciertes.'}</p></div><button type="button" class="b" id="re"><span>Repasar</span></button></div>
    <h2>Ejercicios</h2><p>De los niveles que tienes abiertos. Cambia el tempo, repite o activa «Escúchame».</p><ul class="lista">${ej.map((x, i) => `<li><button type="button" data-e="${i}"><b>${x.s.h}</b><span>Nivel ${x.l.nivel + 1}, ${x.s.t === 'tab' ? 'melodía o técnica' : 'ritmo'}</span><em>${x.s.bpm} bpm</em></button></li>`).join('')}</ul></section>`;
    $('#ru').onclick = () => clase({ n:'Rutina de hoy', s:rutina(), modo:'rutina' }); $('#re').onclick = repaso; $$('[data-e]').forEach(b => (b.onclick = () => clase({ n:ej[b.dataset.e].l.n, s:[{ ...ej[b.dataset.e].s }], modo:'suelto' })));
  },
  juegos() {
    const J = [['notas','Caza notas','Encuentra notas en el diapasón contra el reloj, en pantalla o con tu guitarra.', `Récord: ${E.rec.notas || 0}`],['oido','Oído','Reconoce acordes e intervalos sin mirar.', `Récord: ${E.rec.oido || 0} de 10`],['cambios','Cambios en un minuto','Elige dos acordes y mide tu velocidad.', `Mejor: ${Math.max(0, ...Object.entries(E.rec).filter(([k]) => k.startsWith('c>')).map(([, v]) => v))}`],['jam','Improvisa','Cinco pistas con batería y bajo, y la escala iluminada.', 'Sin nota: disfruta']];
    V.innerHTML = `<section class="ancho sec"><h1>Jugar</h1><p>Cada juego da hasta 100 puntos al día, así que conviene variar.</p><div class="juegos">${J.map(([k, n, d, r]) => `<button type="button" data-j="${k}"><span class="mini-n">${dibNeck({ de:0, a:4, dots: { notas:[[2,3,'?']], oido:[[3,2,''],[2,2,''],[1,2,'']], cambios:[[2,1,'C'],[1,3,'G']], jam:[[3,2,''],[2,1,''],[3,4,'',1]] }[k] })}</span><b>${n}</b><span>${d}</span><small>${r}</small></button>`).join('')}</div></section>`;
    $$('[data-j]').forEach(b => (b.onclick = () => ({ notas:() => clase({ n:'Caza notas', s:[{ t:'juegonota', seg:60 }], modo:'juego' }), oido:() => clase({ n:'Oído', s:[{ t:'oido' }], modo:'juego' }), jam:() => clase({ n:'Improvisa', s:[{ t:'jam', libre:1 }], modo:'juego' }), cambios:elegir }[b.dataset.j]())));
  },
  herramientas() {
    const T = { afinador:'Afinador', metronomo:'Metrónomo', acordes:'Acordes', escalas:'Escalas', tonos:'Tonos' }; let t = sub in T ? sub : 'afinador';
    V.innerHTML = `<div class="tabs2 scroll"><div class="ancho">${Object.entries(T).map(([k, n]) => `<a href="#${k}" ${k === t ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</div></div><section class="ancho sec pieza" id="pz"></section>`; soltar = P[t]($('#pz'), {}, () => {}); despierta();
  },
  perfil() {
    const r = S.rango(), ds = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return { d, m:Math.round((E.dias[S.hoy(d)]?.seg || 0) / 60) }; }), mx = Math.max(E.meta, ...ds.map(x => x.m)), tot = Math.round(Object.values(E.dias).reduce((a, d) => a + d.seg, 0) / 60);
    V.innerHTML = `<section class="banda plana"><div class="ancho"><h1>${r.n}</h1><p>${r.sig ? `${E.pts.toLocaleString('es-CO')} puntos. Faltan ${(r.sig[0] - E.pts).toLocaleString('es-CO')} para «${r.sig[1]}».` : `${E.pts.toLocaleString('es-CO')} puntos. Llegaste al rango más alto.`}</p><span class="bar"><i style="width:${r.pct}%"></i></span><dl><div><dt>Racha</dt><dd>${S.racha()} ${S.racha() === 1 ? 'día' : 'días'}</dd></div><div><dt>Lecciones</dt><dd>${Object.keys(E.lec).length} de 36</dd></div><div><dt>Estrellas</dt><dd>${Object.values(E.lec).reduce((a, b) => a + b, 0)} de 108</dd></div><div><dt>Tiempo total</dt><dd>${tot} min</dd></div></dl></div></section>
    <section class="ancho sec"><h2>Minutos en las últimas dos semanas</h2><div class="dias" style="--meta:${E.meta / mx}">${ds.map(x => `<div title="${x.m} min"><i class="${x.m >= E.meta ? 'ok' : ''}" style="height:${x.m / mx * 100}%"></i><small>${x.d.getDate()}</small></div>`).join('')}</div><p>La línea marca tu meta de ${E.meta} min. La racha cuenta los días en que ganas puntos y perdona un día de descanso cada siete.</p>
    <h2>Logros</h2><div class="logros">${S.LOGROS.map(([id, n, d]) => `<div class="${E.logros[id] ? 'si' : ''}">${IC.pua}<b>${n}</b><small>${d}</small></div>`).join('')}</div>
    <h2>Ajustes</h2><div class="aj"><label class="sel">Meta diaria <select id="meta">${[5,10,20,30].map(m => `<option ${m === E.meta ? 'selected' : ''} value="${m}">${m} minutos</option>`).join('')}</select></label><label class="int"><input type="checkbox" id="zur" ${E.zurdo ? 'checked' : ''}><span>Diagramas para zurdos</span></label></div>
    <details><summary>Copiar o restaurar mi progreso</summary><p>Copia este texto para llevar tu avance a otro navegador, o pega uno guardado y restáuralo.</p><textarea id="datos" rows="4" aria-label="Datos de progreso" spellcheck="false"></textarea><div class="fila"><button type="button" class="b" id="cop"><span>Copiar mi progreso</span></button><button type="button" class="b" id="res"><span>Restaurar lo pegado</span></button><button type="button" class="b" id="rei"><span>Empezar de cero</span></button></div><p class="msg" role="status" id="mdat"></p></details></section>`;
    $('#meta').onchange = e => { E.meta = +e.target.value; S.guardar(); pinta(true); }; $('#zur').onchange = e => { E.zurdo = e.target.checked; S.guardar(); };
    const ta = $('#datos'), m = $('#mdat'); $('#cop').onclick = async () => { ta.value = JSON.stringify(E); try { await navigator.clipboard.writeText(ta.value); m.textContent = 'Copiado.'; } catch { ta.select(); m.textContent = 'Selecciona el texto y cópialo.'; } };
    $('#res').onclick = () => { let o; try { o = JSON.parse(ta.value); } catch {} if (!o || typeof o !== 'object' || !('lec' in o)) { m.textContent = 'Ese texto no es un progreso válido.'; return; } S.reemplazar(o); cabecera(); pinta(); tostada('Progreso restaurado'); };
    let seg = false; $('#rei').onclick = () => { if (!seg) { seg = true; $('#rei span').textContent = 'Sí, borrar todo'; m.textContent = 'Esto borra puntos, estrellas y racha. Pulsa otra vez para confirmar.'; return; } S.reiniciar(); nivel = null; cabecera(); pinta(); tostada('Progreso reiniciado'); };
  },
};

function rutina() {
  const k = Math.max(0, ...NIVELES.map((_, i) => (S.abierto(i) ? i : 0))), de = t => LECCIONES.filter(l => l.nivel <= k && l.nivel >= k - 1).flatMap(l => l.s).filter(s => s.t === t), d = Math.floor(Date.now() / 864e5), hist = LECCIONES.filter(l => l.nivel <= Math.max(1, k)).flatMap(l => l.s).filter(s => s.t === 'cambio');
  const peor = [...hist].sort((a, b) => (E.rec['c>' + [a.a, a.b].sort().join('>')] || 0) / a.meta - (E.rec['c>' + [b.a, b.b].sort().join('>')] || 0) / b.meta)[0], tabs = de('tab'), rit = de('ritmo');
  return [{ t:'afinador', min:1, nom:'Afina la guitarra' }, { t:'tab', h:'Calentamiento: la araña', bpm:60 + k * 8, s:TABS.arana, tip:'Suave y parejo. Solo despierta los dedos.', min:2, nom:'Calentamiento' },
    { ...peor, min:2, nom:`Cambios ${peor.a} y ${peor.b}, tu pareja más floja` }, { ...(rit.length && d % 2 ? rit[d % rit.length] : tabs[d % tabs.length]), min:3, nom:'Ejercicio de tu nivel' }, { t:'jam', libre:1, id:k < 3 ? 'rock' : 'blues', min:2, nom:'Improvisa' }];
}
function repaso() {
  const vistas = PREGUNTAS.filter(q => E.lec[q.lec]), malas = PREGUNTAS.filter(q => E.falla[q.id] > 0), base = vistas.length >= 5 ? vistas : PREGUNTAS.filter(q => q.nivel === 0);
  clase({ n:'Repaso', s:[...new Set([...barajar(malas), ...barajar(base)])].slice(0, 5), modo:'repaso' });
}
const prueba = k => clase({ n:`Prueba para el nivel ${k + 1}`, s:barajar(PREGUNTAS.filter(q => q.nivel === k - 1)).slice(0, 6), modo:'prueba', k });
function elegir() {
  const L = ['Em','E','Am','A','Dm','D','G','C','Fmaj7','F','Bm','A7','D7','E7','B7','G5','D5'], o = s => L.map(c => `<option ${c === s ? 'selected' : ''}>${c}</option>`).join('');
  clase({ n:'Cambios en un minuto', s:[{ t:'_', f:(el, _, ok) => { el.innerHTML = `<h2>¿Qué acordes?</h2><p>Elige la pareja que más te cuesta: ahí se gana más.</p><div class="fila"><label class="sel">Primero <select id="ca">${o('G')}</select></label><label class="sel">Segundo <select id="cb">${o('C')}</select></label></div><p class="msg"></p><button type="button" class="b rojo"><span>Listo</span></button>`; $('.b', el).onclick = () => { const a = $('#ca').value, b = $('#cb').value; if (a === b) { $('.msg', el).textContent = 'Elige dos acordes distintos.'; return; } limpiarPiezas(); soltar?.(); soltar = P.cambio(el, { a, b }, ok); }; } }], modo:'juego' });
}
const leccion = (id, paso = 0) => { const l = LECCIONES.find(x => x.id === id); clase({ ...l, s:l.s.map((s, k) => ({ ...s, id:s.t === 'quiz' ? l.id + k : s.id })), modo:'leccion', lid:id }, paso); };

const PRAC = ['acorde','tab','ritmo','cambio','check','juegonota','oido','jam'];
function clase(l, paso = 0) {
  let i = paso, bien = 0, quiz = 0; const hechos = new Set(), foco = document.activeElement; abierta = true; pararVista(); C.hidden = false; document.body.classList.add('fija'); $('#app').inert = true; despierta();
  C.innerHTML = `<header><button type="button" class="cerrar" id="cie" aria-label="Salir">${IC.x}</button><div class="prog" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="${l.s.length}"><i></i></div><span id="cr"></span></header><div class="cuerpo"><div class="pieza" id="pc" tabindex="-1"></div></div><footer><div><button type="button" class="b" id="atr"><span>Atrás</span></button><button type="button" class="b rojo" id="con"><span>Continuar</span></button></div></footer>`;
  const pc = $('#pc'), con = $('#con'), atr = $('#atr'), uno = l.modo === 'suelto' || l.modo === 'juego'; $('footer', C).hidden = uno;
  const cierra = () => { limpiarPiezas(); clearInterval(tr); soltar?.(); soltar = null; alPedirMic(() => {}); abierta = false; luz?.release(); C.hidden = true; C.innerHTML = ''; document.body.classList.remove('fija'); $('#app').inert = false; cabecera(); pinta(true); foco?.isConnected && foco.focus({ preventScroll:true }); }; let tr;
  $('#cie').onclick = cierra; C.onkeydown = e => e.key === 'Escape' && cierra();
  if (l.modo === 'leccion') alPedirMic(() => { try { sessionStorage.setItem(RETOMA, JSON.stringify({ id:l.lid, k:i, t:Date.now() })); } catch {} });
  const ve = () => {
    limpiarPiezas(); clearInterval(tr); soltar?.(); const s = l.s[i]; $('.prog i', C).style.width = (i + 1) / l.s.length * 100 + '%'; $('.prog', C).setAttribute('aria-valuenow', i + 1); $('#cr').textContent = uno ? l.n : `${i + 1} de ${l.s.length}`;
    atr.hidden = i === 0 || l.modo === 'prueba' || l.modo === 'repaso'; const pr = PRAC.includes(s.t) && !hechos.has(i); con.disabled = s.t === 'quiz' && !hechos.has(i); $('span', con).textContent = i === l.s.length - 1 ? 'Terminar' : pr ? 'Saltar' : 'Continuar'; con.classList.toggle('rojo', !pr);
    pc.innerHTML = ''; soltar = (s.f || P[s.t])(pc, s, ok => { const ya = hechos.has(i); hechos.add(i); if (s.t === 'quiz' && !ya) { quiz++; if (ok) bien++; const f = E.falla[s.id] || 0; if (!ok) E.falla[s.id] = 2; else if (f) { if (f > 1) E.falla[s.id] = f - 1; else delete E.falla[s.id]; } S.guardar(); } con.disabled = false; $('span', con).textContent = i === l.s.length - 1 ? 'Terminar' : 'Continuar'; con.classList.add('rojo'); }) || null;
    $('.cuerpo', C).scrollTop = 0; pc.focus({ preventScroll:true });
    if (l.modo === 'rutina') { let q = s.min * 60; tr = setInterval(() => { if (q > 0) { q--; $('#cr').textContent = `${Math.floor(q / 60)}:${String(q % 60).padStart(2, '0')}`; if (!q) { hechos.add(i); $('span', con).textContent = i === l.s.length - 1 ? 'Terminar' : 'Siguiente'; con.classList.add('rojo'); } } }, 1000); }
  };
  atr.onclick = () => { i--; ve(); }; con.onclick = () => { if (++i < l.s.length) ve(); else fin(); };
  const fin = () => {
    limpiarPiezas(); clearInterval(tr); soltar?.(); soltar = null; const tq = l.s.filter(s => s.t === 'quiz').length, pr = l.s.map((s, k) => (PRAC.includes(s.t) ? k : -1)).filter(k => k >= 0), todo = pr.every(k => hechos.has(k)); let h, p, est = 0, r = { pts:0, nov:[] }, sig = null;
    if (l.modo === 'leccion') { est = 1 + (bien === tq) + todo; const antes = S.siguiente(); r = S.terminarLeccion(l.lid, est); sig = S.siguiente(); h = est === 3 ? 'Lección impecable' : 'Lección completa'; p = [bien < tq && 'Acierta todas las preguntas a la primera', !todo && 'completa todos los ejercicios'].filter(Boolean).join(' y '); p = p ? p[0].toUpperCase() + p.slice(1) + ' para llegar a tres estrellas.' : 'Preguntas y ejercicios, todo hecho.'; if (sig && antes && sig.nivel > antes.nivel) p = `Abriste el nivel ${sig.nivel + 1}: ${NIVELES[sig.nivel].n}. ` + p; nivel = null; }
    if (l.modo === 'prueba') { const ok = bien >= 5; if (ok) { E.prueba[l.k] = true; r = S.sumar(50); nivel = l.k; } h = ok ? `Nivel ${l.k + 1} abierto` : 'Todavía no'; p = `Acertaste ${bien} de 6; se necesitan 5. ` + (ok ? 'Los niveles anteriores siguen ahí por si quieres repasar.' : 'Repasa el nivel anterior y vuelve a intentarlo cuando quieras.'); }
    if (l.modo === 'repaso') { r = S.sumar(S.puntosJuego('repaso', bien * 5)); h = `${bien} de ${tq} correctas`; p = bien === tq ? 'Todo fresco en la memoria.' : 'Las que fallaste volverán en el próximo repaso.'; }
    if (l.modo === 'rutina') { const n = l.s.filter((_, k) => hechos.has(k)).length, ok = n >= 3; r = ok ? S.sumar(S.puntosJuego('rutina', 40), { rutina:1 }) : r; h = ok ? 'Rutina completa' : 'Rutina a medias'; p = ok ? `Hiciste ${n} de ${l.s.length} bloques.` : `Hiciste ${n} de ${l.s.length} bloques. Con 3 cuenta para tus puntos.`; }
    if (est || r.pts) premio(); r.nov.forEach(tostada); cabecera(); $('#cr').textContent = '';
    pc.innerHTML = `<div class="fin">${est ? estrellas(est) : IC.pua}<h2>${h}</h2><p>${p}</p>${r.pts ? `<p class="mas">+${r.pts} puntos</p>` : ''}</div>`; atr.hidden = false; $('span', atr).textContent = 'Volver'; atr.onclick = cierra; pc.focus({ preventScroll:true });
    if (l.modo === 'leccion' && sig) { $('span', con).textContent = 'Siguiente lección'; con.onclick = () => { cierra(); leccion(sig.id); }; } else con.hidden = true;
  };
  ve();
}
let sub = ''; const SUB = { afinador:1, metronomo:1, acordes:1, escalas:1, tonos:1 };
const pararVista = () => { limpiarPiezas(); soltar?.(); soltar = null; };
function pinta(quieta) {
  if (abierta) return; pararVista(); luz?.release(); const h = location.hash.slice(1); sub = SUB[h] ? h : ''; const v = sub ? 'herramientas' : VIS[h] ? h : 'ruta'; VIS[v]();
  $$('nav a').forEach(a => (a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'))); if (!quieta) scrollTo(0, 0);
}
$('.marca').insertAdjacentHTML('afterbegin', IC.pua); $$('nav a').forEach(a => a.insertAdjacentHTML('afterbegin', IC[a.getAttribute('href').slice(1)])); $('.ra').insertAdjacentHTML('afterbegin', IC.fuego); $('.pt').insertAdjacentHTML('afterbegin', IC.estrella);
addEventListener('hashchange', () => { if (abierta) $('#cie')?.click(); else pinta(); });
for (const e of ['pointerdown','keydown']) addEventListener(e, () => (ultimo = Date.now()), true);
let sg = 0; setInterval(() => { if (document.hidden || !(tocando() || mic.on || (abierta && Date.now() - ultimo < 120000))) return; S.dia().seg += 5; if (++sg % 6 === 0) S.guardar(); }, 5000);
document.addEventListener('visibilitychange', () => { if (document.hidden) S.guardar(); else if (abierta || sub) despierta(); });
S.alCambiar(() => { cabecera(); if (!abierta && !sub) pinta(true); });
cabecera(); pinta();
try { const r = JSON.parse(sessionStorage.getItem(RETOMA)); sessionStorage.removeItem(RETOMA); if (r && Date.now() - r.t < 60000 && LECCIONES.some(l => l.id === r.id)) leccion(r.id, r.k); } catch {}
S.conectarNube();
if ('serviceWorker' in navigator && !window.claude && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
