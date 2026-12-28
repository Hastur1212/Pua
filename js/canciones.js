// Canciones meta: qué pide cada parte y qué lecciones la preparan. No incluye tablaturas ni letras de las obras.
import { LECCIONES } from './curso.js'; import * as S from './estado.js';
// Estudios: piezas compuestas para Púa que entrenan la dificultad de cada parte. No son fragmentos de las canciones.
const B = (h, bpm, s, tip, x) => ({ t:'tab', h, bpm, s, tip, ...x }), R = (h, bpm, pat, ch, tip, x) => ({ t:'ritmo', h, bpm, pat, ch, tip, ...x });
export const CANCIONES = [
  { id:'gotas', n:'Gotas de agua dulce', a:'Juanes', c:'#0b6f78', d:'La más cercana: pocos acordes y mucho ritmo.', datos:['Si y La casi todo el tiempo','Alrededor de 155 bpm','Aire de reggae y rock latino'], p:[
    ['Los acordes','La canción gira entre Si y La, y suma otros como Do♯ menor 7. Con cejilla los tienes todos.',['am','cejilla','moviles','septimas'], R('Cejilla que viaja', 84, 'D---D-DU', ['E','F♯m','B','A'], 'Suelta la presión al moverte, sin despegar los dedos.')],
    ['El corte a contratiempo','Golpes cortos y secos, con silencio entre uno y otro.',['pulso','rasgueo','sincopa'], R('Solo en las «y»', 96, '-U-U-U-U', ['A','F♯m','Bm','E'], 'El pie marca el número; la guitarra responde en la «y». Corta cada acorde enseguida.')],
    ['El sabor latino','Golpes apagados que rellenan sin estorbar a la voz.',['funk','latino'], R('Relleno apagado', 80, 'D-xxU-xDx-Uxx-xU', ['Bm','A','Em','F♯m'], 'Las x son golpes con la mano izquierda floja.')],
    ['De principio a fin','Cambios sin pausa y partes en orden, a tempo.',['cambios','forma'], R('Ocho compases sin parar', 132, 'D-DU-UDU', ['E','B','F♯m','A','E','B','A','B'], 'Si fallas un acorde, sigue. Lo que importa es llegar al 1 del siguiente.')] ] },
  { id:'stairway', n:'Stairway to Heaven', a:'Led Zeppelin', c:'#8a4a12', d:'Empieza suave y termina a todo volumen.', datos:['La menor','De 70 a 104 bpm, va acelerando','El solo se grabó con una Telecaster'], p:[
    ['La intro con los dedos','Un arpegio mientras el bajo baja traste por traste.',['am','arpegio','dedos','romance'], B('Bajo que baja la escalera', 72, '6:0 3:0 2:0 1:0 2:0 3:0 4:2 3:0 4:0 3:2 2:3 1:2 2:3 3:2 4:0 3:2 5:3 3:0 2:1 1:0 2:1 3:0 4:2 3:0 5:2 3:2 2:0 1:2 2:0 3:2 4:1 3:2', 'El pulgar toca Mi, Re, Do y Si. Los demás dedos no cambian de cuerda.')],
    ['Las estrofas','Acordes abiertos rasgueados, cada vez con más fuerza.',['gc','d','color','rasgueo'], R('De suave a fuerte', 88, 'D-DUD-DU', ['C','G','Dm','Am','C','G','F','F'], 'Empieza casi en silencio y crece un poco en cada acorde.')],
    ['El puente antes del solo','Acentos corridos y un compás que cambia. Cuenta en voz alta.',['sincopa','impares'], B('Golpes de siete', 92, '4:0+3:2+2:3*2 4:0+3:2+2:3 5:0+4:2+3:2*2 5:0+4:2+3:2*2 5:3+4:2+3:0*2 5:3+4:2+3:0 6:3+5:2+4:0*2 6:3+5:2+4:0*2 4:0+3:2+2:3*2 4:0+3:2+2:3 5:0+4:2+3:2*2 5:0+4:2+3:2*2 5:3+4:2+3:0*3 4:0+3:2+2:3*4', 'Cuenta «uno-dos, tres, cuatro-cinco, seis-siete».', { cp:7 })],
    ['El solo','La menor pentatónica sobre La menor, Sol y Fa. La nota Fa, que no está en la escala, le da su color.',['penta','legato','bend','posiciones','objetivo'], B('Solo propio en La menor', 80, '4:7*2 3:5 3:7b*3 2:5 1:5 2:8 2:5 3:7 3:5h 3:7 2:5*3 1:8*2 1:5 2:6*3 2:5 3:7 4:7 3:5 3:7p 3:5 4:7*4', 'El Fa del tercer compás está fuera de la pentatónica: déjalo sonar.')],
    ['El final','Acordes de potencia con la mano firme.',['power','palm'], B('Pared de sonido', 100, '5:0+4:2*2 5:0m 5:0m 5:0m 5:0m 5:0+4:2*2 6:3+5:5*2 6:3m 6:3m 6:3m 6:3m 6:3+5:5*2 5:5+4:7*2 5:5m 5:5m 5:5m 5:5m 5:5+4:7*2 5:0+4:2*8', 'Las notas del medio, apagadas con la palma. Los acordes, abiertos.')] ] },
  { id:'shine', n:'Shine On You Crazy Diamond', a:'Pink Floyd', c:'#4a3a92', d:'Pocas notas y mucha intención.', datos:['Sol menor','Unos 45 bpm en 12/8, muy lenta','Pastilla del mástil, sonido limpio'], p:[
    ['El arpegio de cuatro notas','Cuatro notas que se quedan sonando juntas.',['tele','arpegio','ternario'], B('Campanas en 6/8', 50, '5:3 4:5 3:5 2:4*3 6:3 4:5 3:3 2:3*3 5:5 4:7 3:7 2:6*3 6:3 5:5 4:5 3:3*3', 'No levantes ningún dedo hasta el cambio: las cuatro notas suenan juntas.', { sub:3, cp:6 })],
    ['El sonido','Limpio, con eco y sala. Menos efecto del que crees.',['ampli','efectos'], B('Notas y silencio', 60, '3:5*4 -*4 2:6*3 3:5 3:3*4 -*4 4:5*4 3:3*8', 'Pastilla del mástil y volumen en 7. Escucha cómo se apaga cada nota.')],
    ['Los acordes','Sol menor y sus vecinos, con cejilla y en formas pequeñas.',['cejilla','moviles','triadas'], R('Menores en tres', 60, 'D--DU-', ['Gm','Cm','Dm','Gm'], 'Deja sonar el primer golpe casi todo el compás.', { comp:3 })],
    ['Los solos','Sol menor pentatónica, bends afinados y silencios largos.',['penta','bend','legato','posiciones'], B('Frases largas en Sol menor', 50, '3:5b*6 2:3*3 3:5*3 2:6*3 2:3*2 3:5 3:3*6 4:5*2 4:3 4:5*3 3:3*2 3:5 3:3*3 4:5*12', 'El bend de un tono llega a Re. Afínalo antes de ponerle vibrato.', { sub:3, cp:12 })],
    ['Que la guitarra hable','Elige a qué nota llegas y deja espacio después.',['objetivo','improvisa'], B('Cada nota llega a algún lado', 50, '2:3*9 3:5*3 3:3*9 4:5*3 1:3*6 2:4*6 2:3*12', 'Canta la nota antes de tocarla. El Mi♭ del tercer compás pide volver a Re.', { sub:3, cp:12 })] ] },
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
export const estudio = (c, i) => ({ ...c.p[i][3], k:`est-${c.id}-${i}` });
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
