// Canciones meta: qué pide cada parte y qué lecciones la preparan. No incluye tablaturas ni letras de las obras.
import { LECCIONES } from './curso.js'; import * as S from './estado.js';
export const CANCIONES = [
  { id:'gotas', n:'Gotas de agua dulce', a:'Juanes', c:'#0b6f78', d:'La más cercana: pocos acordes y mucho ritmo.', datos:['Si y La casi todo el tiempo','Alrededor de 155 bpm','Aire de reggae y rock latino'], p:[
    ['Los acordes','La canción gira entre Si y La, y suma otros como Do♯ menor 7. Con cejilla los tienes todos.',['am','cejilla','moviles','septimas']],
    ['El corte a contratiempo','Golpes cortos y secos, con silencio entre uno y otro.',['pulso','rasgueo','sincopa']],
    ['El sabor latino','Golpes apagados que rellenan sin estorbar a la voz.',['funk','latino']],
    ['De principio a fin','Cambios sin pausa y partes en orden, a tempo.',['cambios','forma']] ] },
  { id:'stairway', n:'Stairway to Heaven', a:'Led Zeppelin', c:'#8a4a12', d:'Empieza suave y termina a todo volumen.', datos:['La menor','De 70 a 104 bpm, va acelerando','El solo se grabó con una Telecaster'], p:[
    ['La intro con los dedos','Un arpegio mientras el bajo baja traste por traste.',['am','arpegio','dedos','romance']],
    ['Las estrofas','Acordes abiertos rasgueados, cada vez con más fuerza.',['gc','d','color','rasgueo']],
    ['El puente antes del solo','Acentos corridos y un compás que cambia. Cuenta en voz alta.',['sincopa','impares']],
    ['El solo','La menor pentatónica sobre La menor, Sol y Fa. La nota Fa, que no está en la escala, le da su color.',['penta','legato','bend','posiciones','objetivo']],
    ['El final','Acordes de potencia con la mano firme.',['power','palm']] ] },
  { id:'shine', n:'Shine On You Crazy Diamond', a:'Pink Floyd', c:'#4a3a92', d:'Pocas notas y mucha intención.', datos:['Sol menor','Unos 45 bpm en 12/8, muy lenta','Pastilla del mástil, sonido limpio'], p:[
    ['El arpegio de cuatro notas','Cuatro notas que se quedan sonando juntas.',['tele','arpegio','ternario']],
    ['El sonido','Limpio, con eco y sala. Menos efecto del que crees.',['ampli','efectos']],
    ['Los acordes','Sol menor y sus vecinos, con cejilla y en formas pequeñas.',['cejilla','moviles','triadas']],
    ['Los solos','Sol menor pentatónica, bends afinados y silencios largos.',['penta','bend','legato','posiciones']],
    ['Que la guitarra hable','Elige a qué nota llegas y deja espacio después.',['objetivo','improvisa']] ] },
];
const orden = Object.fromEntries(LECCIONES.map((l, i) => [l.id, i]));
export const lecciones = c => [...new Set(c.p.flatMap(p => p[2]))].sort((a, b) => orden[a] - orden[b]);
// Cuenta la lección hecha y también la de un nivel que se saltó con la prueba.
export const sabida = id => !!S.E.lec[id] || LECCIONES[orden[id]].nivel < Math.max(0, ...Object.keys(S.E.prueba).map(Number));
export const lista = p => p[2].every(sabida);
export function avance(c) { const l = lecciones(c), h = l.filter(sabida).length; return { h, m:l.length, pct:Math.round(h / l.length * 100) }; }
// Lo próximo que acerca a la canción. Si todo lo que falta está cerrado, la lección que ayuda a abrirlo.
export function proxima(c) {
  const f = lecciones(c).filter(id => !sabida(id)); if (!f.length) return null;
  const id = f.find(x => S.abierto(LECCIONES[orden[x]].nivel)); if (id) return { id };
  const s = S.siguiente(); return s ? { id:s.id, abre:LECCIONES[orden[f[0]]].nivel + 1 } : null;
}
export const tocada = (c, i) => (S.E.canc[`${c.id}-${i}`] || 0) % 2 === 1;
export const completa = c => c.p.every((_, i) => tocada(c, i));
// Guarda la hora del cambio: impar es «ya me sale», par es «todavía no». Al unir dispositivos gana la más reciente.
export function marcar(c, i, si) { const t = Math.floor(Date.now() / 2) * 2; S.E.canc[`${c.id}-${i}`] = t + (si ? 1 : 0); S.guardar(); }
export const usan = id => CANCIONES.filter(c => lecciones(c).includes(id));
// La más avanzada sin completar va primero en la portada.
export const cercana = () => CANCIONES.filter(c => !completa(c)).sort((a, b) => avance(b).pct - avance(a).pct)[0] || null;
// Vinilo: el surco claro crece y la aguja entra a medida que avanzas.
export function vinilo(c, pct) {
  const r = 55 - 31 * pct / 100, x = 62 + r * .82, y = 64 - r * .57;
  return `<svg viewBox="0 0 142 128" class="vin" aria-hidden="true"><circle cx="62" cy="64" r="60" fill="#1b1513"/>${pct ? `<circle cx="62" cy="64" r="${(55 + r) / 2}" fill="none" stroke="#fff" stroke-opacity=".42" stroke-width="${55 - r}"/>` : ''}${[52,47,42,37,32,27].map(k => `<circle cx="62" cy="64" r="${k}" fill="none" stroke="#1b1513" stroke-width="1.6"/><circle cx="62" cy="64" r="${k + 1.6}" fill="none" stroke="#fff" stroke-opacity=".12"/>`).join('')}<circle cx="62" cy="64" r="21" fill="#fff"/><circle cx="62" cy="64" r="17" fill="${c.c}"/><circle cx="62" cy="64" r="3" fill="#1b1513"/><path d="M130 16V58L${x} ${y}" fill="none" stroke="#e9e2dc" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="130" cy="16" r="9" fill="#e9e2dc"/><circle cx="130" cy="16" r="4" fill="#1b1513"/><circle cx="${x}" cy="${y}" r="5.500" fill="#e9e2dc"/></svg>`;
}
