// Contenido del curso. En cada pregunta la primera opción es la correcta (la app las baraja).
const i = (h, p, d) => ({ t:'info', h, p, d });
const q = (p, o, e) => ({ t:'quiz', p, o, e });
const ac = (c, tip) => ({ t:'acorde', c, tip });
const tab = (h, bpm, s, tip, x = {}) => ({ t:'tab', h, bpm, s, tip, ...x });
const ritmo = (h, bpm, pat, ch, tip) => ({ t:'ritmo', h, bpm, pat, ch, tip });
const cambio = (a, b, meta) => ({ t:'cambio', a, b, meta });
const chk = (h, l) => ({ t:'check', h, l });
const rep = (s, n) => Array(n).fill(s).join(' ');

const shA = '5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4 5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4';
const shD = '4:0+3:2 4:0+3:2 4:0+3:4 4:0+3:4 4:0+3:2 4:0+3:2 4:0+3:4 4:0+3:4';
const shE = '6:0+5:2 6:0+5:2 6:0+5:4 6:0+5:4 6:0+5:2 6:0+5:2 6:0+5:4 6:0+5:4';
export const TABS = {
  arana: '6:1 6:2 6:3 6:4 5:1 5:2 5:3 5:4 4:1 4:2 4:3 4:4 3:1 3:2 3:3 3:4 2:1 2:2 2:3 2:4 1:1 1:2 1:3 1:4',
  oda: '1:0*2 1:0*2 1:1*2 1:3*2 1:3*2 1:1*2 1:0*2 2:3*2 2:1*2 2:1*2 2:3*2 1:0*2 1:0*3 2:3 2:3*4 1:0*2 1:0*2 1:1*2 1:3*2 1:3*2 1:1*2 1:0*2 2:3*2 2:1*2 2:1*2 2:3*2 1:0*2 2:3*3 2:1 2:1*4',
  santos: '-*2 3:0*2 2:0*2 2:1*2 2:3*8 -*2 3:0*2 2:0*2 2:1*2 2:3*8 -*2 3:0*2 2:0*2 2:1*2 2:3*4 2:0*4 3:0*4 2:0*4 3:2*8 -*2 2:0*2 2:0*2 3:2*2 3:0*6 3:0*2 2:0*4 2:3*4 2:3*2 2:1*6 -*4 2:0*2 2:1*2 2:3*4 2:0*4 3:0*4 3:2*4 3:0*8',
  penta: '6:5 6:8 5:5 5:7 4:5 4:7 3:5 3:7 2:5 2:8 1:5 1:8 1:8 1:5 2:8 2:5 3:7 3:5 4:7 4:5 5:7 5:5 6:8 6:5',
  shuffle: [rep(shA,4), rep(shD,2), rep(shA,2), shE, shD, shA, shE].join(' '),
};

export const NIVELES = [
{ n:'Primeros pasos', d:'Tu guitarra, tu postura y tu primera melodía', l:[
  { id:'tele', n:'Conoce tu Telecaster', s:[
    i('Una guitarra sencilla a propósito', ['La Telecaster tiene cuerpo macizo, dos pastillas y muy pocos controles. Eso la hace fácil de entender: casi todo el sonido sale de tus manos.', 'Las pastillas son imanes que convierten la vibración de las cuerdas en señal eléctrica. Cuanto más cerca del puente, más brillante suena; cuanto más cerca del mástil, más redonda.'], { partes:1 }),
    { t:'selector' },
    i('Volumen y tono también son técnica', ['Bajar el volumen de la guitarra a 7 limpia un amplificador saturado sin tocar ningún pedal.', 'El control de tono recorta agudos. Si la posición del puente te suena estridente, bájalo a 6 o 7 antes de tocar el amplificador.']),
    q('¿Qué posición del selector suena más brillante y cortante?', ['La del puente','La del mástil','La del medio'], 'Cerca del puente la cuerda se mueve menos y predominan los agudos: ese es el «twang» clásico.'),
    q('¿Qué hace el control de tono?', ['Recorta agudos','Sube el volumen','Cambia la afinación'], 'Es un filtro pasivo: solo quita agudos, no añade nada.')] },
  { id:'postura', n:'Postura, púa y mano izquierda', s:[
    i('Relajado suena mejor', ['Apoya la guitarra en el muslo y pégala al cuerpo. El mástil queda ligeramente hacia arriba, nunca hacia el suelo.', 'Sujeta la púa entre el pulgar y el lado del índice, dejando asomar unos 5 mm. Firme, pero sin apretar.', 'Pisa con la punta de los dedos, justo detrás del traste metálico. Ahí necesitas la mitad de la fuerza.'], { neck:{ dots:[[3,2,'✓']], de:0, a:5 } }),
    chk('Revisa tu técnica ahora', ['Hombros sueltos, sin subirlos','Muñeca izquierda recta, sin doblarla en ángulo','Pulgar detrás del mástil, a la altura del dedo medio','Dedos cerca de las cuerdas cuando no pisan','Ninguna parte duele: molestia en las yemas sí, dolor en la muñeca no']),
    q('¿Dónde conviene pisar la cuerda?', ['Justo detrás del traste metálico','Encima del traste metálico','En la mitad del espacio, siempre'], 'Cerca del metal la nota suena limpia con menos presión.'),
    q('Sientes dolor en la muñeca al tocar. ¿Qué haces?', ['Paro, descanso y corrijo la posición','Sigo hasta que se pase','Aprieto más fuerte'], 'El dolor articular es una señal para detenerse. Si se repite, consúltalo con un profesional.')] },
  { id:'afinar', n:'Las seis cuerdas y cómo afinarlas', s:[
    i('Mi, La, Re, Sol, Si, Mi', ['La 6.ª cuerda es la más gruesa y grave; la 1.ª, la más fina. Al aire suenan Mi, La, Re, Sol, Si, Mi.', 'En cifrado internacional: E A D G B E. Verás las dos formas en internet, así que aprende ambas.'], { neck:{ dots:[[6,0,'Mi'],[5,0,'La'],[4,0,'Re'],[3,0,'Sol'],[2,0,'Si'],[1,0,'Mi']], de:0, a:4 } }),
    { t:'afinador' },
    q('¿Cuál es la 5.ª cuerda al aire?', ['La (A)','Mi (E)','Re (D)'], 'De la más gruesa a la más fina: Mi, La, Re, Sol, Si, Mi.'),
    q('La letra G corresponde a…', ['Sol','Fa','La'], 'A = La, B = Si, C = Do, D = Re, E = Mi, F = Fa, G = Sol.')] },
  { id:'tablatura', n:'Leer tablatura', s:[
    i('Un mapa de dónde poner los dedos', ['Seis líneas, seis cuerdas. La línea de abajo es la 6.ª cuerda, la más gruesa.', 'El número es el traste que pisas. El 0 es la cuerda al aire. Se lee de izquierda a derecha y los números apilados suenan a la vez.'], { tab:'6:0*2 6:3*2 5:0*2 5:2*2' }),
    tab('Tócalo leyendo', 70, '6:0*2 6:3*2 5:0*2 5:2*2 4:0*2 4:2*2 5:2*2 5:0*2', 'Usa el dedo anular en el traste 3 y el medio en el 2.'),
    q('En una tablatura, la línea de abajo es…', ['La 6.ª cuerda, la más gruesa','La 1.ª cuerda, la más fina','El ritmo'], 'Está «al revés» de lo que esperas: piensa en mirar tu guitarra desde arriba.'),
    q('Dos números en la misma vertical indican…', ['Que suenan al mismo tiempo','Que eliges uno','Que se repiten'], 'Lo apilado suena junto: así se escriben los acordes.')] },
  { id:'arana', n:'Un dedo por traste', s:[
    i('El ejercicio que usarás siempre', ['Índice en el traste 1, medio en el 2, anular en el 3 y meñique en el 4. Repite en cada cuerda.', 'Alterna la púa: abajo, arriba, abajo, arriba. Deja cada dedo apoyado hasta que cambies de cuerda.'], { neck:{ dots:[[6,1,'1'],[6,2,'2'],[6,3,'3'],[6,4,'4']], de:0, a:5 } }),
    tab('La araña', 60, TABS.arana, 'Si te cuesta estirar, empieza en el traste 5: allí los espacios son más cortos.'),
    chk('Mientras la tocas', ['El meñique no se esconde debajo del mástil','La púa alterna de verdad: abajo y arriba','Cada nota suena hasta que empieza la siguiente']),
    q('Si una nota suena sucia a 90 bpm, lo mejor es…', ['Bajar el tempo hasta que salga limpia','Subir el volumen','Repetir a 90 hasta que salga'], 'La velocidad es consecuencia de la precisión. Practicar errores los fija.')] },
  { id:'oda', n:'Tu primera melodía: Oda a la alegría', s:[
    i('Solo dos cuerdas', ['La melodía de Beethoven cabe en la 1.ª y la 2.ª cuerda, entre los trastes 0 y 3.', 'Apréndela por mitades. Son casi iguales: solo cambia el final.'], { neck:{ dots:[[1,0,'Mi'],[1,1,'Fa'],[1,3,'Sol'],[2,1,'Do'],[2,3,'Re']], de:0, a:4 } }),
    tab('Oda a la alegría', 84, TABS.oda, 'Primero escúchala, después toca encima a un tempo menor.'),
    q('¿Qué nota es la 1.ª cuerda en el traste 1?', ['Fa','Mi','Sol'], 'Mi al aire más un semitono es Fa.')] },
]},
{ n:'Acordes abiertos', d:'Los acordes con los que suena media música popular', l:[
  { id:'em', n:'Mi menor y Mi mayor', s:[
    i('Cómo se lee un diagrama', ['Imagina el mástil de pie frente a ti: las líneas verticales son las cuerdas y las horizontales los trastes. El número dentro del punto es el dedo.', 'Un ○ arriba significa cuerda al aire; una × significa que esa cuerda no suena.'], { acorde:'Em' }),
    ac('Em', 'Toca cuerda por cuerda. Si alguna suena apagada, arquea más el dedo de al lado.'),
    ac('E', 'Es Mi menor más el índice en la 3.ª cuerda. Un solo dedo cambia el ánimo del acorde.'),
    cambio('Em','E',20),
    q('¿Qué diferencia a Mi mayor de Mi menor?', ['Una sola nota: la tercera','La nota más grave','El número de cuerdas'], 'La tercera mayor (Sol♯) suena abierta; la menor (Sol) suena melancólica.')] },
  { id:'am', n:'La menor y La mayor', s:[
    i('La misma forma, una cuerda más abajo', ['La menor usa la forma de Mi mayor movida una cuerda hacia las finas. Aprovecha eso: mueve la mano en bloque.', 'La 6.ª cuerda no se toca. Puedes apagarla rozándola con la punta del pulgar.'], { acorde:'Am' }),
    ac('Am'), ac('A', 'Tres dedos en el mismo traste: apriétalos en diagonal o usa solo el índice como mini cejilla.'),
    cambio('Am','E',25),
    q('En La mayor, ¿qué cuerda se evita?', ['La 6.ª','La 5.ª','La 1.ª'], 'La raíz es la 5.ª al aire. La 6.ª enturbia el bajo.')] },
  { id:'d', n:'Re mayor y Re menor', s:[
    i('Un acorde pequeño y brillante', ['Re usa solo cuatro cuerdas, desde la 4.ª. En una Telecaster corta muy bien sobre una banda.'], { acorde:'D' }),
    ac('D', 'Los dedos forman un triángulo. Apunta el rasgueo a la 4.ª cuerda.'), ac('Dm'),
    cambio('A','D',25),
    q('¿Desde qué cuerda rasgueas Re mayor?', ['Desde la 4.ª','Desde la 6.ª','Desde la 5.ª'], 'La raíz es la 4.ª al aire.')] },
  { id:'gc', n:'Sol y Do', s:[
    i('Los que piden estirar', ['Sol abre la mano de la 6.ª a la 1.ª cuerda. Do la escalona en tres trastes. Es normal que al principio salgan lentos.', 'Coloca primero el dedo del bajo y deja caer el resto. Con los días caerán juntos.'], { acorde:'G' }),
    ac('G'), ac('C', 'Arquea el anular para que no toque la 4.ª cuerda.'),
    cambio('G','C',20),
    q('¿Qué dedo conviene colocar primero en Do?', ['El anular, en el bajo','El meñique','Da igual, pero siempre todos lentos'], 'El bajo suena primero en el rasgueo; así ganas unas milésimas.')] },
  { id:'cambios', n:'Cambiar sin parar', s:[
    i('Dedos ancla', ['Un dedo ancla no se mueve, o apenas se desliza, entre dos acordes. De Do a La menor el índice y el medio se quedan quietos: solo viaja el anular.', 'Mira cuánto te mueves. El dedo que menos se levanta es el que más rápido llega.'], { acordes:['C','Am'] }),
    cambio('C','Am',35), cambio('Em','G',30),
    chk('Durante el minuto de cambios', ['Cuento solo los cambios que suenan bien','La mano derecha no se detiene','Miro el siguiente acorde, no el actual']),
    q('Entre Do y La menor, ¿qué dedo se mueve?', ['El anular','El índice','Los tres'], 'Índice y medio quedan en el mismo sitio.')] },
  { id:'progresion', n:'Cuatro acordes, muchas canciones', s:[
    i('Sol, Re, Mi menor, Do', ['Esta vuelta aparece en cientos de canciones de pop y rock. En números es I – V – vi – IV.', 'Un rasgueo por tiempo, cuatro por compás. Si no llegas al cambio, suelta el último rasgueo y llega puntual al siguiente.'], { acordes:['G','D','Em','C'] }),
    ritmo('Tócala entera', 70, 'D-D-D-D-', ['G','D','Em','C'], 'Mejor perder un rasgueo que perder el tiempo.'),
    q('Si no alcanzas a cambiar de acorde, ¿qué haces?', ['Mantengo el pulso y entro en el siguiente','Paro y empiezo de nuevo','Bajo el tempo a mitad del compás'], 'El oyente perdona una nota, pero no un pulso roto.'),
    q('¿Qué acorde es el vi en la tonalidad de Sol?', ['Mi menor','Do','Re'], 'Sol 1, La 2, Si 3, Do 4, Re 5, Mi 6.')] },
]},
{ n:'Ritmo y groove', d:'Tiempo firme, power chords y tu primer blues', l:[
  { id:'pulso', n:'Tocar con el tiempo', s:[
    i('Negras y corcheas', ['En 4/4 cada compás tiene cuatro pulsos. Las negras caen en 1, 2, 3, 4. Las corcheas añaden una «y» en medio: 1 y 2 y 3 y 4 y.', 'Marca el pulso con el pie. Si el pie se detiene, la mano también.']),
    tab('Cuando los santos marchan', 100, TABS.santos, 'Melodía tradicional. Empieza después del primer pulso: cuenta «1» y entra en el 2.'),
    q('¿Cuántas corcheas caben en un compás de 4/4?', ['8','4','16'], 'Dos por cada pulso.')] },
  { id:'rasgueo', n:'El rasgueo que sirve para todo', s:[
    i('La mano nunca para', ['El antebrazo baja en los números y sube en las «y», siempre, aunque no toque las cuerdas. Los huecos son golpes al aire.', 'Patrón: abajo, abajo-arriba, arriba-abajo-arriba.']),
    ritmo('Abajo, abajo-arriba, arriba-abajo-arriba', 76, 'D-DU-UDU', ['G','D','Em','C'], 'Hazlo primero con las cuerdas apagadas para escuchar solo el ritmo.'),
    ritmo('Con acentos en 2 y 4', 84, 'D-DU-UDU', ['Am','C','G','D'], 'Golpea un poco más fuerte los pulsos 2 y 4, como la caja de la batería.'),
    q('¿Qué hace la mano en los huecos del patrón?', ['Sigue moviéndose sin tocar','Se detiene','Rasguea más suave'], 'Ese péndulo constante es lo que mantiene el tiempo.')] },
  { id:'power', n:'Power chords', s:[
    i('Dos notas y mucho cuerpo', ['Un power chord tiene raíz y quinta, sin tercera: no es mayor ni menor. Por eso aguanta la distorsión sin enredarse.', 'Es una forma móvil. El índice marca la raíz, el anular y el meñique van dos trastes más arriba.'], { acordes:['E5','G5','D5'] }),
    ac('G5', 'Apaga las cuerdas finas apoyando el índice estirado encima.'), 
    tab('Riff de power chords', 100, '6:0+5:2*2 6:0+5:2 6:3+5:5*2 6:0+5:2 5:5+4:7*2 6:0+5:2*2 6:0+5:2 6:3+5:5*2 5:5+4:7 5:3+4:5*2', 'Prueba la posición del puente con un poco de saturación.'),
    q('¿Por qué un power chord no es mayor ni menor?', ['No tiene tercera','Le falta la raíz','Solo usa cuerdas al aire'], 'La tercera es la nota que decide entre mayor y menor.'),
    q('Si la raíz está en la 6.ª cuerda, traste 5, es…', ['A5','G5','D5'], '6.ª cuerda: Mi 0, Fa 1, Sol 3, La 5.')] },
  { id:'palm', n:'Palm mute', s:[
    i('El canto de la mano sobre el puente', ['Apoya el borde de la mano derecha justo donde las cuerdas salen del puente. La nota suena corta y percusiva.', 'Muy adelante se ahoga por completo; muy atrás no hace nada. Busca el punto y márcalo en tu memoria. Si tu puente lleva una tapa o bordes altos, ajusta el ángulo de la mano.']),
    tab('Motor de corcheas', 110, '6:0m 6:0m 6:0m 6:0m 6:0m 6:0m 6:3+5:5*2 6:0m 6:0m 6:0m 6:0m 5:5+4:7*2 5:3+4:5*2', 'Los acentos sin apagar son los que forman la melodía.'),
    q('¿Dónde apoyas la mano para el palm mute?', ['Donde las cuerdas salen del puente','Sobre la pastilla del mástil','En el traste 12'], 'Milímetros cambian mucho el sonido: explora.')] },
  { id:'blues', n:'Blues de 12 compases', s:[
    i('Tres acordes y una forma', ['Cuatro compases de La7, dos de Re7, dos de La7, uno de Mi7, uno de Re7, uno de La7 y uno de Mi7 para volver a empezar.', 'Los acordes de séptima añaden tensión: siempre parecen querer ir a otro lugar.'], { acordes:['A7','D7','E7'] }),
    ac('A7'), ac('D7'), ac('E7'),
    ritmo('La vuelta completa', 92, 'D-D-D-D-', ['A7','A7','A7','A7','D7','D7','A7','A7','E7','D7','A7','E7'], 'Cuenta los compases en voz alta hasta sentirlos.'),
    q('¿Qué acorde suena en el compás 9 de un blues en La?', ['Mi7','Re7','La7'], 'Compás 9: el V. Compás 10: el IV. Y de vuelta a casa.')] },
  { id:'shuffle', n:'Shuffle de blues', s:[
    i('Corcheas con balanceo', ['En el shuffle la primera corchea es larga y la segunda corta: «taaa-ta taaa-ta». Divide cada pulso en tres y toca la primera y la tercera parte.', 'La forma alterna quinta y sexta sobre un bajo fijo. El índice queda en el traste 2 y el anular pisa el 4.'], { tab:'5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4' }),
    tab('Shuffle en La, 12 compases', 96, TABS.shuffle, 'Selector al puente o al medio, volumen en 7, púa siempre hacia abajo.', { swing:1 }),
    q('En un shuffle, la segunda corchea de cada pulso es…', ['Más corta','Más larga','Igual que la primera'], 'Proporción de tresillo: dos partes la primera y una la segunda.')] },
]},
{ n:'El mástil se abre', d:'Cejillas, pentatónica y notas que cantan', l:[
  { id:'mapa', n:'Notas en las cuerdas graves', s:[
    i('Las raíces lo ordenan todo', ['Si conoces las notas de la 6.ª y la 5.ª cuerda, sabes dónde empieza cualquier acorde móvil.', 'Entre Mi y Fa, y entre Si y Do, hay un solo traste. Entre las demás, dos.'], { neck:{ dots:[[6,0,'Mi'],[6,1,'Fa'],[6,3,'Sol'],[6,5,'La'],[6,7,'Si'],[6,8,'Do'],[5,0,'La'],[5,2,'Si'],[5,3,'Do'],[5,5,'Re'],[5,7,'Mi'],[5,8,'Fa']], de:0, a:8 } }),
    { t:'juegonota', n:6, cuerdas:[5,6] },
    q('¿Qué nota es la 5.ª cuerda, traste 3?', ['Do','Re','Si'], 'La 0, Si 2, Do 3.'),
    q('¿Entre qué notas hay solo un semitono?', ['Mi–Fa y Si–Do','Do–Re y Sol–La','Fa–Sol y La–Si'], 'Son los dos «vecinos» de la escala mayor de Do.')] },
  { id:'cejilla', n:'La cejilla sin sufrir', s:[
    i('Técnica antes que fuerza', ['Gira un poco el índice hacia su lado externo, que es más duro. Acércalo al traste metálico y tira del brazo hacia atrás en vez de pellizcar con el pulgar.', 'Empieza por Fa con séptima mayor y ve sumando cuerdas. Cinco intentos cortos al día valen más que veinte seguidos.'], { acordes:['Fmaj7','F'] }),
    ac('Fmaj7'), ac('F', 'Comprueba solo la 6.ª, la 2.ª y la 1.ª: son las que sostiene el índice.'),
    chk('Cejilla sana', ['El pulgar no aprieta en exceso','Descanso la mano entre intentos','La muñeca no queda doblada en ángulo cerrado']),
    cambio('C','Fmaj7',30),
    q('¿Qué parte del índice conviene usar?', ['El lado externo, girándolo un poco','La yema plana','Solo la punta'], 'El lado es más firme y tiene menos pliegues donde se hunden las cuerdas.')] },
  { id:'moviles', n:'Una forma, doce acordes', s:[
    i('Mueve y cambia de nombre', ['La forma de Mi con cejilla toma el nombre de la nota en la 6.ª cuerda. La forma de La, el de la 5.ª.', 'Forma de Mi menor en el traste 2: Fa♯ menor. Forma de La menor en el traste 2: Si menor.'], { acordes:['F♯m','Bm'] }),
    ac('Bm'), ac('F♯m'),
    ritmo('Con cejillas y abiertos', 72, 'D-DU-UDU', ['Bm','G','D','A'], 'Afloja la mano en los acordes abiertos: son tu descanso.'),
    q('Forma de Mi mayor con cejilla en el traste 3:', ['Sol mayor','La mayor','Fa mayor'], '6.ª cuerda, traste 3: Sol.')] },
  { id:'penta', n:'Pentatónica menor', s:[
    i('Cinco notas para empezar a solear', ['La pentatónica menor quita las notas conflictivas de la escala menor. Casi todo suena bien, y por eso es la puerta a la improvisación.', 'En La menor empieza en el traste 5. Las notas en rojo son la raíz: empieza y termina ahí.'], { neck:{ esc:'pentam', raiz:9, de:5, a:8 } }),
    tab('Sube y baja', 76, TABS.penta, 'Índice en el traste 5, anular en el 7 y meñique en el 8. Púa alternada.'),
    { t:'jam', id:'rock' },
    q('¿Cuántas notas distintas tiene?', ['5','7','6'], 'Penta: cinco. Raíz, tercera menor, cuarta, quinta y séptima menor.')] },
  { id:'legato', n:'Ligados y slides', s:[
    i('Menos púa, más fluidez', ['Hammer-on (h): golpeas la cuerda con el dedo y suena sin púa. Pull-off (p): al soltar, tiras un poco hacia abajo.', 'Slide (s): mantienes la presión y deslizas hasta la nota siguiente.'], { tab:'3:5 3:7h 3:5p 4:7 2:5 2:8h 2:5p 3:7' }),
    tab('Frase ligada', 80, '3:5 3:7h 3:5p 4:7 3:5 3:7h 3:5p 4:7 2:5 2:8h 2:5p 3:7 2:5 2:8h 2:5p 3:7 1:5 1:8h 1:5p 2:8 2:5 3:7 3:5 4:7', 'Las notas ligadas deben sonar tan fuerte como las que pulsas.'),
    q('En un pull-off, el dedo…', ['Tira ligeramente de la cuerda al soltar','Se levanta recto','Golpea la cuerda'], 'Si solo lo levantas, la nota se apaga.')] },
  { id:'bend', n:'Bending y vibrato', s:[
    i('Que la guitarra cante', ['Empuja la cuerda hacia arriba con el anular y ayuda con el medio y el índice detrás. El giro sale de la muñeca, no de los dedos.', 'El objetivo es exacto: un tono arriba, igual a pisar dos trastes más allá. Toca primero la nota meta y luego búscala con el bend.'], { neck:{ dots:[[3,7,'bend'],[3,9,'meta']], de:5, a:10 } }),
    tab('Frase con bending', 66, '3:7b*3 2:5 1:5*2 2:8 2:5 3:7b*3 3:5 4:7*4', 'Escucha la nota meta y no te conformes con «casi».'),
    chk('Bending afinado', ['Tres dedos empujan, no uno','Llego a la nota meta sin pasarme','Apago las cuerdas vecinas','El vibrato es parejo, no nervioso']),
    q('Un bending de un tono en la 3.ª cuerda, traste 7, debe sonar como…', ['El traste 9','El traste 8','El traste 12'], 'Un tono son dos trastes.')] },
]},
{ n:'Entender la música', d:'Escala mayor, tonalidades, CAGED y funk', l:[
  { id:'mayor', n:'Escala mayor e intervalos', s:[
    i('Tono, tono, semitono…', ['La escala mayor sigue siempre la misma receta: T T S T T T S. En la guitarra, dos trastes o uno.', 'Los números importan más que los nombres: 1, 2, 3, 4, 5, 6, 7. Con ellos entiendes cualquier tonalidad.'], { neck:{ esc:'mayor', raiz:0, de:2, a:5 } }),
    tab('Do mayor', 80, '5:3 5:5 4:2 4:3 4:5 3:2 3:4 3:5 3:5 3:4 3:2 4:5 4:3 4:2 5:5 5:3', 'Di el número de cada nota mientras la tocas.'),
    { t:'oido', modo:'intervalos', n:5 },
    q('¿Cuántos trastes hay en una tercera mayor?', ['4','3','5'], 'Mayor: 4 semitonos. Menor: 3.')] },
  { id:'tonalidad', n:'Los acordes de una tonalidad', s:[
    i('Mayor, menor, menor, mayor, mayor, menor, disminuido', ['Sobre cada nota de la escala se arma un acorde. En Do: Do, Re m, Mi m, Fa, Sol, La m, Si dim.', 'El orden de mayores y menores no cambia nunca. Si te dicen «I – vi – IV – V en Sol», ya sabes que son Sol, Mi m, Do, Re.'], { acordes:['C','Dm','Em','F'] }),
    ritmo('I – vi – IV – V en Do', 80, 'D-DU-UDU', ['C','Am','F','G'], 'Si la cejilla te frena, usa Fmaj7.'),
    q('En Re mayor, ¿cuál es el V?', ['La','Sol','Si menor'], 'Re 1, Mi 2, Fa♯ 3, Sol 4, La 5.'),
    q('El acorde ii de una tonalidad mayor es…', ['Menor','Mayor','Disminuido'], 'ii, iii y vi son menores.')] },
  { id:'caged', n:'Sistema CAGED', s:[
    i('Cinco formas del mismo acorde', ['Do mayor se puede tocar con las formas abiertas de C, A, G, E y D, una detrás de otra por el mástil. Juntas cubren los 12 trastes.', 'No hace falta tocarlas todas completas: sirven como mapa para encontrar arpegios, solos y voces pequeñas.'], { acordes:['C','C·A','C·G','C·E','C·D'] }),
    ac('C·A','Forma de La en el traste 3.'), ac('C·E','Forma de Mi en el traste 8.'),
    q('¿Qué forma sigue a la de C al subir por el mástil?', ['La de A','La de D','La de E'], 'El orden es el nombre: C, A, G, E, D y otra vez C.')] },
  { id:'posiciones', n:'Salir de la primera posición', s:[
    i('Conecta dos cajas', ['La segunda posición de La menor pentatónica va del traste 7 al 10. Comparte notas con la primera: esas son tus puertas.', 'Usa un slide en la 3.ª cuerda para pasar de una a otra sin que se note.'], { neck:{ esc:'pentam', raiz:9, de:5, a:10 } }),
    tab('Segunda posición', 80, '6:8 6:10 5:7 5:10 4:7 4:10 3:7 3:9 2:8 2:10 1:8 1:10 1:8 2:10 2:8 3:9', 'Localiza cada raíz antes de tocar.'),
    tab('Cruza con slide', 84, '4:7 3:5 3:7 3:9s*2 2:8 2:10*2 2:8 3:9 3:7s 3:5 4:7*4', 'El slide decide en qué posición quedas.'),
    { t:'jam', id:'blues' },
    q('¿Para qué sirve unir posiciones?', ['Para frasear en todo el mástil sin sentirte encerrado','Para tocar más rápido','Para no usar la púa'], 'Más registro significa más historia que contar.')] },
  { id:'triadas', n:'Tríadas pequeñas', s:[
    i('Tres notas, tres cuerdas', ['Las tríadas en las cuerdas 1, 2 y 3 son acordes compactos que no estorban al bajo ni a otra guitarra.', 'Cada tríada tiene tres inversiones, según qué nota quede abajo. Aprende a verlas a lo largo del mástil.']),
    tab('Do mayor, tres inversiones', 72, '3:0+2:1+1:0*4 3:5+2:5+1:3*4 3:9+2:8+1:8*4 3:12+2:13+1:12*4', 'Prueba la posición media del selector: aquí brilla.'),
    q('Las tres notas de Do mayor son…', ['Do, Mi, Sol','Do, Fa, Sol','Do, Re, Mi'], 'Raíz, tercera y quinta.')] },
  { id:'funk', n:'Funk de semicorcheas', s:[
    i('El silencio también suena', ['Dieciséis golpes por compás. La mano derecha no para y la izquierda decide qué suena: aprieta para la nota, afloja para el golpe apagado (x).', 'El acorde de novena es el sonido clásico del género.'], { acorde:'E9' }),
    ac('E9'),
    ritmo('Rasgueo funk', 84, 'D-xUx-xUD-xUxUx-', ['E9','E9','D9','E9'], 'Muñeca suelta, movimiento corto.'),
    q('¿Cómo consigues un golpe apagado?', ['Aflojo la mano izquierda sin soltar las cuerdas','Levanto la púa','Bajo el volumen'], 'Las cuerdas quedan rozadas: suena percusión, no nota.')] },
]},
{ n:'Voz propia', d:'Modos, country, jazz y el arte de improvisar', l:[
  { id:'modos', n:'Dórico y mixolidio', s:[
    i('Dos colores que usarás mucho', ['Dórico: menor con la sexta mayor. Suena menor, pero luminoso. Va muy bien con vueltas de un solo acorde menor en funk y rock.', 'Mixolidio: mayor con la séptima menor. Es el modo natural de los acordes de séptima.'], { neck:{ esc:'dorico', raiz:2, de:5, a:9 } }),
    tab('Re dórico', 88, '5:5 5:7 5:8 4:5 4:7 4:9 3:5 3:7 3:5 4:9 4:7 4:5 5:8 5:7 5:5*2', 'La nota Si (4.ª cuerda, traste 9) es la que le da el color.'),
    { t:'jam', id:'dorico' },
    q('¿Qué nota distingue al dórico de la escala menor natural?', ['La sexta mayor','La tercera mayor','La segunda menor'], 'Todo lo demás es igual.'),
    q('Sobre un acorde de La7, un modo natural es…', ['La mixolidio','La dórico','La menor armónica'], 'Tercera mayor y séptima menor, como el acorde.')] },
  { id:'country', n:'Twang: dobles cuerdas y púa híbrida', s:[
    i('El territorio de la Telecaster', ['Púa híbrida: la púa toca los graves y los dedos medio y anular tiran de las cuerdas finas. Así suenan dos cuerdas separadas a la vez.', 'Las sextas en la 3.ª y la 1.ª cuerda son un vocabulario entero del country y el soul. Selector al puente.'], { tab:'5:0 3:6+1:5*2 3:7+1:7*2 3:9+1:9*2' }),
    tab('Sextas en La', 84, '5:0*2 3:6+1:5*2 3:7+1:7*2 3:9+1:9*2 5:0*2 3:9+1:9*2 3:7+1:7*2 3:6+1:5*2', 'El medio toma la 3.ª cuerda y el anular la 1.ª.'),
    q('En la púa híbrida, las cuerdas finas las tocan…', ['Los dedos medio y anular','El pulgar','Solo la púa'], 'La púa se queda con los graves.')] },
  { id:'objetivo', n:'Notas objetivo', s:[
    i('Toca los acordes, no solo la escala', ['Al cambiar el acorde, aterriza en su tercera. En un blues en La: Do♯ sobre La7, Fa♯ sobre Re7, Sol♯ sobre Mi7.', 'Es lo que separa «subir y bajar la escala» de contar algo.'], { neck:{ dots:[[3,6,'Do♯'],[2,7,'Fa♯'],[2,9,'Sol♯']], de:5, a:10 } }),
    tab('De La7 a Re7', 84, '3:5 3:6h 2:5*2 3:7 3:5 4:7*2 2:5 2:7*3 2:5 3:7 2:5*2', 'Escucha cómo el Fa♯ anuncia el acorde nuevo.'),
    { t:'jam', id:'blues' },
    q('La tercera de Re7 es…', ['Fa♯','Fa','La'], 'Re, Fa♯, La, Do.')] },
  { id:'jazz', n:'Acordes con color y ii – V – I', s:[
    i('Tensión y reposo', ['ii prepara, V tensa, I resuelve. En Do: Dm7 – G7 – Cmaj7. Es la frase más común del jazz y aparece también en bolero y bossa.', 'Para rock, prueba E7♯9: mezcla la tercera mayor y la menor en un solo acorde.'], { acordes:['Dm7','G7','Cmaj7','E7♯9'] }),
    ac('Dm7'), ac('Cmaj7'),
    ritmo('ii – V – I', 96, 'D-DU-U--', ['Dm7','G7','Cmaj7','Cmaj7'], 'Pastilla del mástil y tono en 5 para un sonido más oscuro.'),
    q('En Sol mayor, el ii – V – I es…', ['Am7 – D7 – Gmaj7','Em7 – A7 – Dmaj7','Dm7 – G7 – Cmaj7'], 'Sol 1, La 2, Re 5.')] },
  { id:'armonica', n:'Menor armónica y velocidad limpia', s:[
    i('Un semitono dramático', ['Sube la séptima de la escala menor y aparece ese salto de tres semitonos tan reconocible en la música clásica, el flamenco y el metal.', 'Para ganar velocidad usa ráfagas: cuatro notas rápidas y una larga para descansar. Sube 4 bpm solo cuando salga limpio tres veces seguidas.'], { neck:{ esc:'armonica', raiz:9, de:4, a:8 } }),
    tab('La menor armónica', 92, '6:5 6:7 6:8 5:5 5:7 5:8 4:6 4:7*3 4:6 5:8 5:7 5:5 6:8 6:7 6:5*2', 'Púa alternada estricta y movimientos mínimos.'),
    q('¿Cuándo subes el tempo?', ['Cuando sale limpio varias veces seguidas','Cada día, pase lo que pase','Cuando me aburro'], 'La limpieza es la condición, no el calendario.')] },
  { id:'improvisa', n:'Improvisar es conversar', s:[
    i('Cuatro ideas para tu primer solo', ['Pregunta y respuesta: dos compases que quedan en el aire y dos que cierran.', 'Motivo: tres notas que repites cambiando el ritmo. Silencio: deja respirar un compás de cada cuatro. Arco: empieza grave y sencillo, y guarda lo agudo para el final.'], { neck:{ esc:'blues', raiz:9, de:5, a:8 } }),
    { t:'jam', id:'blues' },
    chk('Escúchate después de tocar', ['Dejé silencios','Repetí un motivo al menos dos veces','Aterricé en notas del acorde','El final fue una decisión, no un accidente']),
    q('¿Qué hace memorable un solo?', ['Un motivo claro que se desarrolla','La mayor cantidad de notas','No repetir nada'], 'Lo que se repite se recuerda.')] },
]}];

export const JAMS = {
  blues: { n:'Blues en La', bpm:92, feel:'shuffle', c:['A7','A7','A7','A7','D7','D7','A7','A7','E7','D7','A7','E7'], esc:['blues',9], de:5, a:8, tip:'Repite una frase corta y respóndele.' },
  rock: { n:'Rock en La menor', bpm:96, feel:'rock', c:['Am','F','C','G'], esc:['pentam',9], de:5, a:8, tip:'Termina las frases en una nota roja.' },
  dorico: { n:'Groove en Re dórico', bpm:100, feel:'funk', c:['Dm7','Dm7','G7','Dm7'], esc:['dorico',2], de:5, a:9, tip:'Busca el Si: es la nota que define el modo.' },
  balada: { n:'Balada en Sol', bpm:72, feel:'balada', c:['G','D','Em','C'], esc:['pentaM',7], de:2, a:5, tip:'Notas largas con vibrato.' },
  funk: { n:'Funk en Mi', bpm:98, feel:'funk', c:['E9','E9','E9','D9'], esc:['mixo',4], de:5, a:9, tip:'Toca pocas notas, muy a tiempo.' },
};
export const LECCIONES = NIVELES.flatMap((n, k) => n.l.map(l => ({ ...l, nivel: k })));
export const PREGUNTAS = LECCIONES.flatMap(l => l.s.map((s, k) => ({ ...s, id: l.id + k, nivel: l.nivel, lec: l.id })).filter(s => s.t === 'quiz'));
