// Contenido del curso. En cada pregunta la primera opción es la correcta (la app las baraja).
const i = (h, p, d) => ({ t:'info', h, p, d });
const q = (p, o, e) => ({ t:'quiz', p, o, e });
const ac = (c, tip) => ({ t:'acorde', c, tip });
const tab = (h, bpm, s, tip, x = {}) => ({ t:'tab', h, bpm, s, tip, ...x });
const ritmo = (h, bpm, pat, ch, tip, x = {}) => ({ t:'ritmo', h, bpm, pat, ch, tip, ...x });
const cambio = (a, b, meta) => ({ t:'cambio', a, b, meta });
const chk = (h, l) => ({ t:'check', h, l });
const N = s => ({ ...s, nuevo:1 }); // paso agregado después: no corre la numeración de los demás, de la que depende tu progreso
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
{ n:'Primeros pasos', d:'Tu equipo, tu postura, el ritmo escrito y tu primera melodía', l:[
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
  { id:'ampli', n:'Tu amplificador, sin miedo', s:[
    i('El orden que evita golpes de sonido', ['Con el amplificador apagado y el volumen en cero, conecta el cable a la guitarra y luego al amplificador. Enciende y sube el volumen poco a poco. Para apagar, haz lo mismo al revés.', 'Empieza con graves, medios y agudos en 5. Mueve un solo control a la vez y escucha qué cambia.', 'Ganancia no es volumen: la ganancia ensucia el sonido; el volumen lo hace más fuerte.']),
    chk('Antes de tocar', ['Volumen en cero al conectar y desconectar','Ecualización en la mitad como punto de partida','Puedo hablar por encima del volumen al que practico','Con audífonos, nivel moderado y descansos']),
    q('¿Qué hace el control de ganancia?', ['Satura la señal','Sube solo los graves','Afina la guitarra'], 'Con poca ganancia el sonido es limpio; con mucha, distorsiona.'),
    q('¿Cuándo debe estar el volumen en cero?', ['Al conectar y desconectar el cable','Solo al afinar','Nunca'], 'Así evitas el golpe eléctrico en el parlante y en tus oídos.')] },
  { id:'cuidado', n:'Cuida tu guitarra', s:[
    i('Cinco minutos que alargan su vida', ['Limpia cuerdas y diapasón con un paño seco después de tocar. Guárdala lejos del sol directo, la humedad y el calor del carro.', 'Cambia las cuerdas cuando se vean opacas, se sientan ásperas o ya no afinen bien. Hazlo de una en una para no soltar toda la tensión del mástil.', 'El calibre es el grosor. Un juego que empieza en .009 es blando y fácil de estirar; uno en .010 tiene un poco más de cuerpo.']),
    i('¿Necesita ajuste?', ['Roza una cuerda justo encima del metal del traste 12, sin pisarla, y púlsala: ese sonido de campana es un armónico. Ahora pisa el traste 12 y compara. Si no dan la misma nota, hay que corregir la octavación en el puente.', 'Si las cuerdas zumban o quedan muy altas, un técnico puede ajustar la altura de las cuerdas y la curvatura del mástil. En una guitarra nueva, ese ajuste suele valer la pena.']),
    q('¿Cuál es una señal de que toca cambiar cuerdas?', ['Se ven opacas y no sostienen la afinación','Llevan una semana puestas','Suenan brillantes'], 'El óxido y el sudor las apagan y las vuelven inestables.'),
    q('La octavación se revisa comparando…', ['El armónico y la nota pisada del traste 12','La 1.ª y la 6.ª cuerda al aire','Dos guitarras distintas'], 'Deben dar exactamente la misma nota.')] },
  { id:'tablatura', n:'Leer tablatura', s:[
    i('Un mapa de dónde poner los dedos', ['Seis líneas, seis cuerdas. La línea de abajo es la 6.ª cuerda, la más gruesa.', 'El número es el traste que pisas. El 0 es la cuerda al aire. Se lee de izquierda a derecha y los números apilados suenan a la vez.', 'Abajo verás el tempo en bpm, pulsos por minuto: a 60 suena un pulso por segundo. Más bajo es más lento.'], { tab:'6:0*2 6:3*2 5:0*2 5:2*2' }),
    tab('Tócalo leyendo', 70, '6:0*2 6:3*2 5:0*2 5:2*2 4:0*2 4:2*2 5:2*2 5:0*2', 'Usa el dedo anular en el traste 3 y el medio en el 2.'),
    q('En una tablatura, la línea de abajo es…', ['La 6.ª cuerda, la más gruesa','La 1.ª cuerda, la más fina','El ritmo'], 'Está «al revés» de lo que esperas: piensa en mirar tu guitarra desde arriba.'),
    q('Dos números en la misma vertical indican…', ['Que suenan al mismo tiempo','Que eliges uno','Que se repiten'], 'Lo apilado suena junto: así se escriben los acordes.')] },
  { id:'arana', n:'Un dedo por traste', s:[
    i('El ejercicio que usarás siempre', ['Índice en el traste 1, medio en el 2, anular en el 3 y meñique en el 4. Repite en cada cuerda.', 'Alterna la púa: abajo, arriba, abajo, arriba. Deja cada dedo apoyado hasta que cambies de cuerda.'], { neck:{ dots:[[6,1,'1'],[6,2,'2'],[6,3,'3'],[6,4,'4']], de:0, a:5 } }),
    tab('La araña', 60, TABS.arana, 'Si te cuesta estirar, empieza en el traste 5: allí los espacios son más cortos.'),
    chk('Mientras la tocas', ['El meñique no se esconde debajo del mástil','La púa alterna de verdad: abajo y arriba','Cada nota suena hasta que empieza la siguiente']),
    q('Si una nota suena sucia a 90 bpm, lo mejor es…', ['Bajar el tempo hasta que salga limpia','Subir el volumen','Repetir a 90 hasta que salga'], 'La velocidad es consecuencia de la precisión. Practicar errores los fija.')] },
  { id:'figuras', n:'Leer el ritmo', s:[
    i('Cuánto dura cada nota', ['El pulso es el golpe regular que marcas con el pie. Los pulsos se agrupan en compases: 4/4 significa cuatro por compás.', 'Ahí la redonda dura 4 pulsos, la blanca 2, la negra 1 y la corchea medio. Un puntillo suma la mitad de su valor: blanca con puntillo, 3 pulsos.', 'Los silencios duran lo mismo que su figura. Se cuentan igual que las notas.'], { figuras:1 }),
    tab('Mismo tono, distinta duración', 76, '3:0*8 3:0*4 3:0*4 3:0*2 3:0*2 3:0*2 3:0*2 3:0 3:0 3:0 3:0 3:0*2 -*2 3:0*6 3:0*2 3:0*8', 'Cuenta en voz alta «1 y 2 y 3 y 4 y». Los guiones son silencios: apaga la cuerda.'),
    q('¿Cuántos pulsos dura una blanca con puntillo?', ['3','2','4'], 'Dos pulsos más la mitad: uno.'),
    q('¿Qué haces durante un silencio?', ['Sigo contando y apago la cuerda','Dejo sonar la nota','Paro de contar'], 'El silencio es parte del ritmo.')] },
  { id:'pua', n:'Púa alternada y cuerdas calladas', s:[
    i('Limpieza en las dos manos', ['Abajo en el pulso, arriba en la «y». Mantén esa regla aunque cambies de cuerda y tu mano nunca se perderá.', 'Las cuerdas que no tocas también suenan si las dejas. Apaga las graves con el canto de la mano derecha y las finas con el índice izquierdo acostado.']),
    tab('Cuatro por cuerda', 72, '6:0 6:0 6:0 6:0 5:0 5:0 5:0 5:0 4:0 4:0 4:0 4:0 3:0 3:0 3:0 3:0 2:0 2:0 2:0 2:0 1:0 1:0 1:0 1:0 2:0 2:0 3:0 3:0 4:0 4:0 5:0 6:0', 'Mira la púa, no la mano izquierda. Movimientos cortos, desde la muñeca.'),
    chk('Sin ruido', ['Abajo en los números, arriba en las «y»','La cuerda anterior calla al pasar a la siguiente','La púa se aleja muy poco de la cuerda']),
    q('En corcheas alternadas, ¿qué golpe cae en el pulso?', ['Abajo','Arriba','Cualquiera'], 'Así el movimiento de la mano marca el tiempo por ti.')] },
  { id:'oda', n:'Tu primera melodía: Oda a la alegría', s:[
    i('Solo dos cuerdas', ['La melodía de Beethoven cabe en la 1.ª y la 2.ª cuerda, entre los trastes 0 y 3. Cada traste sube un semitono, la distancia más corta de la guitarra.', 'Apréndela por mitades. Son casi iguales: solo cambia el final.'], { neck:{ dots:[[1,0,'Mi'],[1,1,'Fa'],[1,3,'Sol'],[2,1,'Do'],[2,3,'Re']], de:0, a:4 } }),
    tab('Oda a la alegría', 84, TABS.oda, 'Primero escúchala, después toca encima a un tempo menor.'),
    q('¿Qué nota es la 1.ª cuerda en el traste 1?', ['Fa','Mi','Sol'], 'Mi al aire más un semitono es Fa.')] },
]},
{ n:'Acordes abiertos', d:'Acordes, arpegios, vals y 6/8', l:[
  { id:'em', n:'Mi menor y Mi mayor', s:[
    i('Cómo se lee un diagrama', ['Imagina el mástil de pie frente a ti: las líneas verticales son las cuerdas y las horizontales los trastes. El número dentro del punto es el dedo.', 'Un ○ arriba significa cuerda al aire; una × significa que esa cuerda no suena.', 'La letra es la nota: E es Mi. Una «m» pequeña significa menor; si no hay nada, el acorde es mayor.'], { acorde:'Em' }),
    ac('Em', 'Toca cuerda por cuerda. Si alguna suena apagada, arquea más el dedo de al lado.'),
    ac('E', 'Es Mi menor más el índice en la 3.ª cuerda. Un solo dedo cambia el ánimo del acorde.'),
    cambio('Em','E',20),
    q('¿Qué diferencia a Mi mayor de Mi menor?', ['Una sola nota: la tercera','La nota más grave','El número de cuerdas'], 'Contando desde Mi (Mi, Fa, Sol), la nota 3 es Sol. Con Sol♯, un traste más arriba, el acorde es mayor. En «Contar notas» lo ves con calma.')] },
  { id:'am', n:'La menor y La mayor', s:[
    i('La misma forma, una cuerda más abajo', ['La menor usa la forma de Mi mayor movida una cuerda hacia las finas. Aprovecha eso: mueve la mano en bloque.', 'La 6.ª cuerda no se toca. Puedes apagarla rozándola con la punta del pulgar.'], { acorde:'Am' }),
    ac('Am'), ac('A', 'Tres dedos en el mismo traste: apriétalos en diagonal o usa solo el índice acostado sobre las tres cuerdas.'),
    cambio('Am','E',25),
    q('En La mayor, ¿qué cuerda se evita?', ['La 6.ª','La 5.ª','La 1.ª'], 'La raíz, la nota que da nombre al acorde, es la 5.ª al aire. La 6.ª enturbia el bajo.')] },
  { id:'numeros', n:'Contar notas: de qué está hecho un acorde', s:[
    i('Un traste, un semitono', ['Cada traste sube un semitono; dos trastes son un tono. Entre las notas con nombre casi siempre hay un tono. Las excepciones son Mi–Fa y Si–Do, que están pegadas.', 'En los huecos viven las alteraciones: el sostenido (♯) es un traste más arriba y el bemol (♭) uno más abajo. Do♯ y Re♭ son el mismo traste con dos nombres.'], { neck:{ dots:[[2,0,'Si'],[2,1,'Do'],[2,3,'Re'],[2,5,'Mi'],[2,6,'Fa'],[2,8,'Sol']], de:0, a:8 } }),
    i('Cuenta desde la raíz', ['La nota que da nombre al acorde es la raíz: el número 1. Desde ahí cuentas, y cada nota se llama según su número: segunda, tercera, cuarta, quinta…', 'Un acorde básico usa 1, 3 y 5. En Do son Do, Mi y Sol. La nota 8 es otra vez Do, más aguda: eso es una octava.'], { cuenta:{ n:'Do Re Mi Fa Sol La Si Do', on:[1,3,5] } }),
    { t:'compara', h:'La tercera decide el ánimo', p:'La raíz y la quinta son iguales en los dos. Cambia la tercera: a 4 trastes de la raíz es mayor; a 3, menor.', l:[['E','1Mi 3Sol♯+ 5Si','Mayor: abierto y firme.'],['Em','1Mi 3Sol+ 5Si','Menor: más melancólico.']] },
    { t:'oido', modo:'acordes', solo:['Mayor','Menor'], n:5 },
    q('Contando desde Sol, ¿qué nota es la tercera?', ['Si','La','Re'], 'Sol 1, La 2, Si 3.'),
    q('¿Qué nota de un acorde decide si es mayor o menor?', ['La tercera','La raíz','La quinta'], 'A 4 trastes de la raíz es mayor; a 3, menor.'),
    q('¿Qué hace un sostenido (♯)?', ['Sube la nota un traste','Baja la nota un traste','La toca más fuerte'], 'El bemol (♭) hace lo contrario.')] },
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
  { id:'color', n:'Acordes que respiran: sus y add9', s:[
    i('Suspender es cambiar una nota', ['Un acorde mayor tiene raíz, tercera y quinta. En un suspendido, la tercera se va y otra nota ocupa su lugar: la segunda (sus2) o la cuarta (sus4).', 'Como la tercera decide entre mayor y menor, sin ella el acorde queda en el aire, pidiendo volver al normal. En Re solo se mueve la 1.ª cuerda: compáralos.'], { acordes:['D','Dsus2','Dsus4'] }),
    ac('Dsus4', 'Desde Re, agrega el meñique en el traste 3 de la 1.ª cuerda.'),
    N(i('Agregar es sumar una nota', ['«Add» significa agregar. En Cadd9 no se va nadie: Do, Mi y Sol se quedan y llega la novena.', 'La novena es la nota 9 contando desde Do. Después del 8 vuelves a empezar, así que el 9 es Re, igual que el 2, pero una octava más arriba.'], { cuenta:{ n:'Do Re Mi Fa Sol La Si Do Re', on:[1,3,5], nueva:9 } })),
    N({ t:'compara', h:'El mismo Re, dos efectos', p:'Fíjate en Mi, la tercera: en uno desaparece y en el otro se queda. Escúchalos seguidos.', l:[['C','1Do 3Mi 5Sol','Completo y estable.'],['Csus2','1Do 2Re+ 3Mi- 5Sol','Re ocupa el lugar de Mi. Queda en el aire.'],['Cadd9','1Do 3Mi 5Sol 9Re+','Re se suma y Mi sigue. Es mayor, más abierto.']] }),
    ac('Cadd9', 'Viene de Do: en la 2.ª cuerda pasas del traste 1 (Do) al 3 (Re). El Mi sigue en la 4.ª cuerda y en la 1.ª al aire.'),
    N({ t:'oido', modo:'colores', n:5 }),
    N(i('Sol y Cadd9: dos dedos que no se mueven', ['Con estas formas, el anular y el meñique se quedan en el traste 3 de las cuerdas 2 y 1. El medio y el índice pasan juntos a la cuerda de al lado.', 'Por eso esta pareja se oye en tantas canciones acústicas: el cambio es corto y las dos notas agudas siguen sonando.'], { acordes:['G·ancla','Cadd9·ancla'] })),
    N(cambio('G·ancla','Cadd9·ancla',30)),
    ritmo('Re que se mueve', 84, 'D-DU-UDU', ['D','Dsus4','D','Dsus2'], 'No levantes los dedos que no cambian.'),
    q('¿Qué nota falta en un acorde suspendido?', ['La tercera','La raíz','La quinta'], 'Por eso no suena ni mayor ni menor.'),
    N(q('¿Cuál de estos acordes conserva la tercera?', ['Cadd9','Csus2','Csus4'], '«Add» agrega sin quitar nada. «Sus» reemplaza la tercera.')),
    N(q('¿Qué nota es la novena de Do?', ['Re','Si','Mi'], 'Do 1, Re 2, Mi 3… Do 8, Re 9: la segunda, una octava más arriba.'))] },
  { id:'cambios', n:'Cambiar sin parar', s:[
    i('Dedos ancla', ['Un dedo ancla no se mueve, o apenas se desliza, entre dos acordes. De Do a La menor el índice y el medio se quedan quietos: solo viaja el anular.', 'Mira cuánto te mueves. El dedo que menos se levanta es el que más rápido llega.'], { acordes:['C','Am'] }),
    cambio('C','Am',35), cambio('Em','G',30),
    chk('Durante el minuto de cambios', ['Cuento solo los cambios que suenan bien','La mano derecha no se detiene','Miro el siguiente acorde, no el actual']),
    q('Entre Do y La menor, ¿qué dedo se mueve?', ['El anular','El índice','Los tres'], 'Índice y medio quedan en el mismo sitio.')] },
  { id:'arpegio', n:'Acordes nota por nota', s:[
    i('El acorde desarmado', ['Mantén la forma completa y toca las cuerdas una a una. Deja que todas se encimen: el acorde sigue siendo uno solo.', 'La púa va abajo al bajar hacia las finas y arriba al volver.'], { acordes:['Am','C','G','Em'] }),
    tab('Balada en arpegios', 80, '5:0 4:2 3:2 2:1 1:0 2:1 3:2 4:2 5:3 4:2 3:0 2:1 1:0 2:1 3:0 4:2 6:3 4:0 3:0 2:0 1:3 2:0 3:0 4:0 6:0 4:2 3:0 2:0 1:0 2:0 3:0 4:2', 'Pastilla del mástil o posición media, sonido limpio.'),
    q('Al arpegiar un acorde, los dedos de la izquierda…', ['Se quedan puestos todo el compás','Se levantan después de cada nota','Solo pisan la cuerda que suena'], 'Si los levantas, se corta la resonancia.')] },
  { id:'progresion', n:'Cuatro acordes, muchas canciones', s:[
    i('Sol, Re, Mi menor, Do', ['Esta vuelta aparece en cientos de canciones de pop y rock. Un rasgueo por tiempo, cuatro por compás. Si no llegas al cambio, suelta el último rasgueo y llega puntual al siguiente.'], { acordes:['G','D','Em','C'] }),
    N(i('Los acordes también tienen número', ['La tonalidad es la nota que se siente como casa. En Sol, numeras desde Sol: el acorde de Sol es el 1, el de Do el 4 y el de Re el 5.', 'Se escriben en romanos: en mayúscula si son mayores (I, IV, V) y en minúscula si son menores (vi). Esta vuelta es I – V – vi – IV, y funciona igual en cualquier tonalidad.'], { cuenta:{ n:'Sol La Si Do Re Mi Fa♯ Sol', on:[1,4,5,6] } })),
    ritmo('Tócala entera', 70, 'D-D-D-D-', ['G','D','Em','C'], 'Mejor perder un rasgueo que perder el tiempo.'),
    q('Si no alcanzas a cambiar de acorde, ¿qué haces?', ['Mantengo el pulso y entro en el siguiente','Paro y empiezo de nuevo','Bajo el tempo a mitad del compás'], 'El oyente perdona una nota, pero no un pulso roto.'),
    q('¿Qué acorde es el vi en la tonalidad de Sol?', ['Mi menor','Do','Re'], 'Sol 1, La 2, Si 3, Do 4, Re 5, Mi 6.')] },
  { id:'ternario', n:'Vals y 6/8', s:[
    i('Cuando no se cuenta hasta cuatro', ['En 3/4 cada compás tiene tres pulsos: UN, dos, tres. Es el vals y buena parte de la música andina colombiana, como el pasillo.', 'En 6/8 hay seis corcheas agrupadas de tres en tres: UN-dos-tres CUA-tro-cinco. Se siente como dos olas grandes.']),
    ritmo('Tres pulsos', 100, 'D-DUDU', ['G','C','D','G'], 'Acentúa solo el primero.', { comp:3 }),
    tab('Arpegio en 6/8', 60, '6:0 3:0 2:0 1:0 2:0 3:0 5:3 3:0 2:1 1:0 2:1 3:0 6:3 3:0 2:0 1:3 2:0 3:0 4:0 3:2 2:3 1:2 2:3 3:2', 'El metrónomo marca cada grupo de tres. Acordes: Em, C, G, D.', { sub:3, cp:6 }),
    q('¿Cuántos pulsos principales se sienten en 6/8?', ['2','6','3'], 'Dos grupos de tres corcheas.'),
    q('Un vals está en…', ['3/4','4/4','7/8'], 'Un pulso fuerte y dos suaves.')] },
  { id:'capo', n:'Cejilla mecánica y transportar', s:[
    i('Las mismas formas, otra tonalidad', ['El capo sube todo un semitono por traste. Con capo en el 2, la forma de Sol suena como La.', 'Sirve para acomodar una canción a tu voz sin aprender acordes nuevos. Ponlo pegado al traste metálico y revisa la afinación después.', 'Sin capo, transportas moviendo cada acorde la misma distancia: G – C – D sube dos semitonos y queda A – D – E.']),
    { t:'oido', modo:'acordes', solo:['Mayor','Menor'], n:5 },
    q('Con capo en el traste 2, la forma de Do suena…', ['Re','Do','Si'], 'Do más dos semitonos es Re.'),
    q('G – C – D transportado un tono arriba es…', ['A – D – E','A – C – E','F – B♭ – C'], 'Un tono son dos trastes, y todos los acordes se mueven lo mismo.')] },
]},
{ n:'Ritmo y groove', d:'Tiempo firme, dedos, power chords y tu primer blues', l:[
  { id:'pulso', n:'Tocar con el tiempo', s:[
    i('Negras y corcheas', ['En 4/4 cada compás tiene cuatro pulsos. Las negras caen en 1, 2, 3, 4. Las corcheas añaden una «y» en medio: 1 y 2 y 3 y 4 y.', 'Marca el pulso con el pie. Si el pie se detiene, la mano también.']),
    tab('Cuando los santos marchan', 100, TABS.santos, 'Melodía tradicional. Empieza después del primer pulso: cuenta «1» y entra en el 2.'),
    q('¿Cuántas corcheas caben en un compás de 4/4?', ['8','4','16'], 'Dos por cada pulso.')] },
  { id:'rasgueo', n:'El rasgueo que sirve para todo', s:[
    i('La mano nunca para', ['El antebrazo baja en los números y sube en las «y», siempre, aunque no toque las cuerdas. Los huecos son golpes al aire.', 'Patrón: abajo, abajo-arriba, arriba-abajo-arriba.']),
    ritmo('Abajo, abajo-arriba, arriba-abajo-arriba', 76, 'D-DU-UDU', ['G','D','Em','C'], 'Hazlo primero con las cuerdas apagadas para escuchar solo el ritmo.'),
    ritmo('Con acentos en 2 y 4', 84, 'D-DU-UDU', ['Am','C','G','D'], 'Golpea un poco más fuerte los pulsos 2 y 4, como la caja de la batería.'),
    q('¿Qué hace la mano en los huecos del patrón?', ['Sigue moviéndose sin tocar','Se detiene','Rasguea más suave'], 'Ese péndulo constante es lo que mantiene el tiempo.')] },
  { id:'sincopa', n:'Síncopa y contratiempo', s:[
    i('Lo que hace mover la cabeza', ['Sincopar es acentuar donde no se espera: en las «y» o justo antes del pulso.', 'En el reggae la guitarra calla en 1 y 3 y corta en 2 y 4. Suelta la presión de la izquierda apenas golpees: el acorde debe sonar «chac».']),
    ritmo('Corte de reggae', 76, '--D---D-', ['Am','Dm','Am','E'], 'Golpes cortos en las cuerdas finas.'),
    ritmo('Rock sincopado', 92, 'D--U-UD-', ['A','D','E','A'], 'El acento en la «y» del 2 empuja la frase hacia adelante.'),
    { t:'eco', n:3, largo:3 },
    q('¿Dónde corta la guitarra en ese patrón de reggae?', ['En 2 y 4','En 1 y 3','En todas las corcheas'], 'El vacío en el 1 es parte del estilo.')] },
  { id:'power', n:'Power chords', s:[
    i('Dos notas y mucho cuerpo', ['Un power chord tiene raíz y quinta (notas 1 y 5), sin tercera: no es mayor ni menor. Por eso aguanta la distorsión sin enredarse, y por eso se escribe con un 5.', 'Es una forma móvil. El índice marca la raíz, el anular y el meñique van dos trastes más arriba.'], { acordes:['E5','G5','D5'] }),
    ac('G5', 'Apaga las cuerdas finas apoyando el índice estirado encima.'), 
    tab('Riff de power chords', 100, '6:0+5:2*2 6:0+5:2 6:3+5:5*2 6:0+5:2 5:5+4:7*2 6:0+5:2*2 6:0+5:2 6:3+5:5*2 5:5+4:7 5:3+4:5*2', 'Prueba la posición del puente con un poco de saturación.'),
    q('¿Por qué un power chord no es mayor ni menor?', ['No tiene tercera','Le falta la raíz','Solo usa cuerdas al aire'], 'La tercera es la nota que decide entre mayor y menor.'),
    q('Si la raíz está en la 6.ª cuerda, traste 5, es…', ['A5','G5','D5'], '6.ª cuerda: Mi 0, Fa 1, Sol 3, La 5.')] },
  { id:'palm', n:'Palm mute', s:[
    i('El canto de la mano sobre el puente', ['Apoya el borde de la mano derecha justo donde las cuerdas salen del puente. La nota suena corta y percusiva.', 'Muy adelante se ahoga por completo; muy atrás no hace nada. Busca el punto y márcalo en tu memoria. Si tu puente lleva una tapa o bordes altos, ajusta el ángulo de la mano.']),
    tab('Motor de corcheas', 110, '6:0m 6:0m 6:0m 6:0m 6:0m 6:0m 6:3+5:5*2 6:0m 6:0m 6:0m 6:0m 5:5+4:7*2 5:3+4:5*2', 'Los acentos sin apagar son los que forman la melodía.'),
    q('¿Dónde apoyas la mano para el palm mute?', ['Donde las cuerdas salen del puente','Sobre la pastilla del mástil','En el traste 12'], 'Milímetros cambian mucho el sonido: explora.')] },
  { id:'dedos', n:'Tocar con los dedos', s:[
    i('p, i, m, a', ['El pulgar (p) se encarga de las tres cuerdas graves. Índice (i) en la 3.ª, medio (m) en la 2.ª y anular (a) en la 1.ª.', 'Tira de la cuerda hacia la palma, sin levantarla. La mano queda casi quieta.', 'El bajo alternado consiste en que el pulgar camine entre dos cuerdas mientras los demás dedos tocan la melodía.']),
    tab('p – i – m – a – m – i', 66, '5:0 3:2 2:1 1:0 2:1 3:2 5:3 3:0 2:1 1:0 2:1 3:0 6:3 3:0 2:0 1:3 2:0 3:0 6:0 3:0 2:0 1:0 2:0 3:0', 'Un dedo por cuerda, siempre el mismo. Va en grupos de tres.', { sub:3, cp:6 }),
    tab('Bajo alternado en Do', 72, '5:3 3:0 4:2 2:1 5:3 3:0 4:2 1:0 5:3 3:0 4:2 2:1 5:3 3:0 4:2 1:0', 'Primero solo el pulgar: 5.ª, 4.ª, 5.ª, 4.ª. Después suma los dedos.'),
    q('¿Qué dedo toca normalmente la 1.ª cuerda?', ['El anular','El pulgar','El índice'], 'i en la 3.ª, m en la 2.ª, a en la 1.ª.')] },
  { id:'blues', n:'Blues de 12 compases', s:[
    i('Tres acordes y una forma', ['Cuatro compases de La7, dos de Re7, dos de La7, uno de Mi7, uno de Re7, uno de La7 y uno de Mi7 para volver a empezar.', 'Los acordes de séptima añaden tensión: siempre parecen querer ir a otro lugar.'], { acordes:['A7','D7','E7'] }),
    N({ t:'compara', h:'¿Qué agrega la séptima?', p:'Al 1, 3 y 5 se les suma la nota 7. Hay dos: la menor, a 10 trastes de la raíz, y la mayor, a 11. Un solo traste cambia todo.', l:[['A','1La 3Do♯ 5Mi','En reposo.'],['A7','1La 3Do♯ 5Mi 7Sol+','Séptima menor: tensión de blues.'],['Amaj7','1La 3Do♯ 5Mi 7Sol♯+','Séptima mayor: suave, de balada o jazz.']] }),
    ac('A7'), ac('D7'), ac('E7'),
    ritmo('La vuelta completa', 92, 'D-D-D-D-', ['A7','A7','A7','A7','D7','D7','A7','A7','E7','D7','A7','E7'], 'Cuenta los compases en voz alta hasta sentirlos.'),
    q('¿Qué acorde suena en el compás 9 de un blues en La?', ['Mi7','Re7','La7'], 'En La, Mi es el quinto acorde (V) y Re el cuarto (IV). Compás 9, el V; compás 10, el IV, y de vuelta a casa.')] },
  { id:'shuffle', n:'Shuffle de blues', s:[
    i('Corcheas con balanceo', ['En el shuffle la primera corchea es larga y la segunda corta: «taaa-ta taaa-ta». Divide cada pulso en tres y toca la primera y la tercera parte.', 'La forma alterna la quinta y la sexta (notas 5 y 6) sobre un bajo fijo. El índice queda en el traste 2 y el anular pisa el 4.'], { tab:'5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4' }),
    tab('Shuffle en La, 12 compases', 96, TABS.shuffle, 'Selector al puente o al medio, volumen en 7, púa siempre hacia abajo.', { swing:1 }),
    q('En un shuffle, la segunda corchea de cada pulso es…', ['Más corta','Más larga','Igual que la primera'], 'Proporción de tresillo: dos partes la primera y una la segunda.')] },
  { id:'dobles', n:'Dobles cuerdas de rock and roll', s:[
    i('Dos notas, un solo dedo', ['Acuesta el índice sobre la 1.ª y la 2.ª cuerda en el traste 5 y tendrás el sonido de las primeras guitarras de rock.', 'Es el puente entre acompañar y solear: suenan llenas como un acorde y se mueven como una melodía.'], { tab:'2:5+1:5 2:5+1:5 2:8+1:5 2:5+1:5' }),
    tab('Entrada de rock and roll', 104, '2:5+1:5 2:5+1:5 2:8+1:5 2:5+1:5 2:5+1:5 2:8+1:5 2:5+1:5*2 3:7+2:8 3:5+2:5 3:7+2:8 3:5+2:5 4:7*4', 'Púa hacia abajo y con ganas. Selector al puente.'),
    q('Una doble cuerda es…', ['Dos notas a la vez','La misma nota dos veces','Una cuerda muy gruesa'], 'También se llama «double stop».')] },
  { id:'forma', n:'Partes de una canción y tocar con otros', s:[
    i('Intro, verso, coro, puente', ['Casi toda canción se arma en bloques de 4 u 8 compases. Aprende el orden de los bloques antes que los detalles.', 'Usa la dinámica para distinguirlos: verso suave y con pocas notas; coro abierto y fuerte.', 'Con más músicos, escucha primero la batería y el bajo. Si alguien ya ocupa los graves, toca más arriba. Si te pierdes, calla y vuelve a entrar en el siguiente 1.']),
    ritmo('Verso', 88, 'D---D---', ['Am','F','C','G'], 'Toca suave y deja sonar.'), ritmo('Coro', 88, 'D-DUDUDU', ['F','C','G','Am'], 'Mismo tempo, más energía.'),
    chk('Para tocar una canción completa', ['Sé en qué orden van las partes','Cuento los compases de cada una','Hago el coro más fuerte que el verso','Si me equivoco, sigo sin parar']),
    q('Te pierdes tocando con otros. ¿Qué haces?', ['Callo y entro en el siguiente 1','Pido que todos paren','Toco más fuerte'], 'El grupo sigue; tú te vuelves a subir.')] },
]},
{ n:'El mástil se abre', d:'Cejillas, escalas de solo, bends y armónicos', l:[
  { id:'mapa', n:'Notas en las cuerdas graves', s:[
    i('Las raíces lo ordenan todo', ['Si conoces las notas de la 6.ª y la 5.ª cuerda, sabes dónde empieza cualquier acorde móvil.', 'Entre Mi y Fa, y entre Si y Do, hay un solo traste. Entre las demás, dos.'], { neck:{ dots:[[6,0,'Mi'],[6,1,'Fa'],[6,3,'Sol'],[6,5,'La'],[6,7,'Si'],[6,8,'Do'],[5,0,'La'],[5,2,'Si'],[5,3,'Do'],[5,5,'Re'],[5,7,'Mi'],[5,8,'Fa']], de:0, a:8 } }),
    { t:'juegonota', n:6, cuerdas:[5,6] },
    q('¿Qué nota es la 5.ª cuerda, traste 3?', ['Do','Re','Si'], 'La 0, Si 2, Do 3.'),
    q('¿Entre qué notas hay solo un semitono?', ['Mi–Fa y Si–Do','Do–Re y Sol–La','Fa–Sol y La–Si'], 'Son los dos «vecinos» de la escala mayor de Do.')] },
  { id:'cejilla', n:'La cejilla sin sufrir', s:[
    i('Técnica antes que fuerza', ['Una cejilla es el índice acostado pisando varias cuerdas a la vez.', 'Gira un poco el índice hacia su lado externo, que es más duro. Acércalo al traste metálico y tira del brazo hacia atrás en vez de pellizcar con el pulgar.', 'Empieza por Fa con séptima mayor y ve sumando cuerdas. Cinco intentos cortos al día valen más que veinte seguidos.'], { acordes:['Fmaj7','F'] }),
    ac('Fmaj7'), ac('F', 'Comprueba solo la 6.ª, la 2.ª y la 1.ª: son las que sostiene el índice.'),
    chk('Cejilla sana', ['El pulgar no aprieta en exceso','Descanso la mano entre intentos','La muñeca no queda doblada en ángulo cerrado']),
    cambio('C','Fmaj7',30),
    q('¿Qué parte del índice conviene usar?', ['El lado externo, girándolo un poco','La yema plana','Solo la punta'], 'El lado es más firme y tiene menos pliegues donde se hunden las cuerdas.')] },
  { id:'moviles', n:'Una forma, doce acordes', s:[
    i('Mueve y cambia de nombre', ['La forma de Mi con cejilla toma el nombre de la nota en la 6.ª cuerda. La forma de La, el de la 5.ª.', 'Forma de Mi menor en el traste 2: Fa♯ menor. Forma de La menor en el traste 2: Si menor.'], { acordes:['F♯m','Bm'] }),
    ac('Bm'), ac('F♯m'),
    ritmo('Con cejillas y abiertos', 72, 'D-DU-UDU', ['Bm','G','D','A'], 'Afloja la mano en los acordes abiertos: son tu descanso.'),
    q('Forma de Mi mayor con cejilla en el traste 3:', ['Sol mayor','La mayor','Fa mayor'], '6.ª cuerda, traste 3: Sol.')] },
  { id:'septimas', n:'Séptimas móviles', s:[
    i('Con cejilla y con carácter', ['Quita un dedo a la cejilla de Mi mayor y tienes una séptima dominante (F7): acorde mayor con séptima menor, la del blues. Quita el mismo dedo a la de Mi menor y tienes una menor séptima (Gm7): acorde menor con esa misma séptima, más suave.', 'Igual que antes: la raíz en la 6.ª o la 5.ª cuerda les da el nombre.'], { acordes:['F7','Gm7','Bm7'] }),
    ac('F7'), ac('Bm7'), ritmo('Soul menor', 80, 'D-DU-UD-', ['Bm7','Bm7','Gm7','F♯m'], 'Afloja la mano entre golpes.'),
    q('F7 movido dos trastes arriba es…', ['G7','A7','F9'], 'Fa más dos semitonos: Sol.')] },
  { id:'penta', n:'Pentatónica menor', s:[
    i('Cinco notas para empezar a solear', ['La pentatónica menor es la escala menor sin la segunda ni la sexta, las dos notas más conflictivas. Casi todo suena bien, y por eso es la puerta a la improvisación.', 'En La menor empieza en el traste 5. Las notas en rojo son la raíz: empieza y termina ahí.'], { neck:{ esc:'pentam', raiz:9, de:5, a:8 } }),
    tab('Sube y baja', 76, TABS.penta, 'Índice en el traste 5, anular en el 7 y meñique en el 8. Púa alternada.'),
    { t:'jam', id:'rock' },
    q('¿Cuántas notas distintas tiene?', ['5','7','6'], 'Penta: cinco. Raíz, tercera menor, cuarta, quinta y séptima menor.')] },
  { id:'mezcla', n:'Blues: mayor, menor y la nota azul', s:[
    i('Tres sabores sobre los mismos acordes', ['La escala de blues es la pentatónica menor más una nota de paso: la quinta disminuida, un traste debajo de la quinta. Pásala rápido, no te quedes en ella.', 'La pentatónica mayor suena más dulce y soleada. En un blues mayor puedes alternar las dos: menor para tensar, mayor para sonreír.'], { neck:{ esc:'blues', raiz:9, de:5, a:8 } }),
    tab('Escala de blues en La', 84, '6:5 6:8 5:5 5:6 5:7 4:5 4:7 3:5 3:7 3:8 2:5 2:8 1:5 1:8*3', 'La nota azul está en la 5.ª cuerda, traste 6, y en la 3.ª, traste 8.'),
    tab('Pentatónica mayor de La', 84, '6:5 5:2 5:4 4:2 4:4 3:2 3:4 2:2 2:5 1:2 1:5*2 1:2 2:5 2:2 3:2', 'Compárala con la anterior: misma raíz, otro ánimo.'),
    { t:'jam', id:'blues' },
    q('¿Qué nota agrega la escala de blues?', ['La quinta disminuida','La tercera mayor','La séptima mayor'], 'En La es el Mi♭, entre Re y Mi.')] },
  { id:'octavas', n:'Octavas', s:[
    i('Una melodía que llena', ['Raíz en la 6.ª o la 5.ª cuerda y la misma nota dos cuerdas más abajo, dos trastes adelante. El índice apaga la cuerda del medio.', 'Además te sirve de mapa: si conoces las notas de la 6.ª, ya conoces las de la 4.ª.'], { neck:{ dots:[[6,5,'La'],[4,7,'La'],[5,5,'Re'],[3,7,'Re']], de:3, a:9 } }),
    tab('Melodía en octavas', 88, '6:5+4:7*2 6:8+4:10*2 5:5+3:7*2 5:7+3:9*2 5:5+3:7*2 6:8+4:10*2 6:5+4:7*4', 'Rasguea las tres cuerdas con confianza: la del medio está apagada.'),
    q('La octava de la 6.ª cuerda, traste 3, está en…', ['4.ª cuerda, traste 5','5.ª cuerda, traste 5','4.ª cuerda, traste 3'], 'Dos cuerdas y dos trastes: Sol y Sol.')] },
  { id:'legato', n:'Ligados y slides', s:[
    i('Menos púa, más fluidez', ['Hammer-on (h): golpeas la cuerda con el dedo y suena sin púa. Pull-off (p): al soltar, tiras un poco hacia abajo.', 'Slide (s): mantienes la presión y deslizas hasta la nota siguiente.'], { tab:'3:5 3:7h 3:5p 4:7 2:5 2:8h 2:5p 3:7' }),
    tab('Frase ligada', 80, '3:5 3:7h 3:5p 4:7 3:5 3:7h 3:5p 4:7 2:5 2:8h 2:5p 3:7 2:5 2:8h 2:5p 3:7 1:5 1:8h 1:5p 2:8 2:5 3:7 3:5 4:7', 'Las notas ligadas deben sonar tan fuerte como las que pulsas.'),
    q('En un pull-off, el dedo…', ['Tira ligeramente de la cuerda al soltar','Se levanta recto','Golpea la cuerda'], 'Si solo lo levantas, la nota se apaga.')] },
  { id:'bend', n:'Bending y vibrato', s:[
    i('Que la guitarra cante', ['Empuja la cuerda hacia arriba con el anular y ayuda con el medio y el índice detrás. El giro sale de la muñeca, no de los dedos.', 'El objetivo es exacto: un tono arriba, igual a pisar dos trastes más allá. Toca primero la nota meta y luego búscala con el bend.'], { neck:{ dots:[[3,7,'bend'],[3,9,'meta']], de:5, a:10 } }),
    tab('Frase con bending', 66, '3:7b*3 2:5 1:5*2 2:8 2:5 3:7b*3 3:5 4:7*4', 'Escucha la nota meta y no te conformes con «casi».'),
    chk('Bending afinado', ['Tres dedos empujan, no uno','Llego a la nota meta sin pasarme','Apago las cuerdas vecinas','El vibrato es parejo, no nervioso']),
    q('Un bending de un tono en la 3.ª cuerda, traste 7, debe sonar como…', ['El traste 9','El traste 8','El traste 12'], 'Un tono son dos trastes.')] },
  { id:'armonicos', n:'Armónicos', s:[
    i('Rozar en vez de pisar', ['Toca la cuerda con la yema exactamente encima del metal del traste 12, 7 o 5, sin presionar. Pulsa y retira el dedo: suena como una campana.', 'El armónico artificial o «pinch» nace en la derecha: la púa golpea y el lado del pulgar roza la cuerda al mismo tiempo. Con saturación y la pastilla del puente aparece más fácil.'], { neck:{ dots:[[3,5,'5'],[3,7,'7'],[3,12,'12']], de:4, a:12 } }),
    tab('Campanas', 66, '6:12n*2 5:12n*2 4:12n*2 3:12n*2 3:7n*2 2:7n*2 1:7n*2 1:12n*2 4:5n*2 3:5n*2 2:5n*2 1:5n*2 6:12n*8', 'Si suena apagado, el dedo no está justo sobre el metal.'),
    q('Para un armónico natural, el dedo…', ['Roza la cuerda sobre el metal','Pisa con fuerza detrás del metal','No toca la cuerda'], 'Al rozar divides la vibración de la cuerda.')] },
]},
{ n:'Entender la música', d:'Partitura, tonalidades, CAGED, funk y ritmos latinos', l:[
  { id:'mayor', n:'Escala mayor e intervalos', s:[
    i('Tono, tono, semitono…', ['La escala mayor sigue siempre la misma receta: T T S T T T S. T es un tono (dos trastes) y S un semitono (uno).', 'Los números importan más que los nombres: 1, 2, 3, 4, 5, 6, 7. Con ellos entiendes cualquier tonalidad.'], { neck:{ esc:'mayor', raiz:0, de:2, a:5 } }),
    tab('Do mayor', 80, '5:3 5:5 4:2 4:3 4:5 3:2 3:4 3:5 3:5 3:4 3:2 4:5 4:3 4:2 5:5 5:3', 'Di el número de cada nota mientras la tocas.'),
    N(i('Los intervalos en trastes', ['Un intervalo es la distancia entre dos notas. Contados desde la raíz: tercera menor 3 trastes, tercera mayor 4, cuarta 5 y quinta 7.', 'Más arriba: séptima menor 10, séptima mayor 11 y octava 12. No hace falta memorizarlos hoy; el oído los aprende con el ejercicio que sigue.'], { neck:{ dots:[[6,5,'1',1],[6,8,'♭3'],[6,9,'3'],[5,5,'4'],[5,7,'5'],[4,5,'♭7'],[4,6,'7'],[4,7,'8',1]], de:5, a:9 } })),
    { t:'oido', modo:'intervalos', n:5 },
    q('¿Cuántos trastes hay en una tercera mayor?', ['4','3','5'], 'Mayor: 4 semitonos. Menor: 3.')] },
  { id:'lectura', n:'Leer partitura', s:[
    i('Cinco líneas y una clave', ['La clave de sol marca la segunda línea: esa nota es Sol. De ahí, cada línea o espacio es la nota siguiente de la escala.', 'Las líneas, de abajo arriba, son Mi, Sol, Si, Re, Fa. Los espacios: Fa, La, Do, Mi.', 'La guitarra se escribe una octava más arriba de lo que suena, para que quepa en el pentagrama.'], { penta:[48,50,52,53,55,57,59,60] }),
    tab('La misma escala en el mástil', 72, '5:3*2 4:0*2 4:2*2 4:3*2 3:0*2 3:2*2 2:0*2 2:1*2', 'Di el nombre de cada nota mientras la ubicas en el pentagrama anterior.'),
    { t:'juegonota', n:8, penta:1 },
    q('En clave de sol, la segunda línea es…', ['Sol','Mi','Si'], 'De ahí viene el nombre de la clave.'),
    q('Los cuatro espacios, de abajo arriba, son…', ['Fa, La, Do, Mi','Mi, Sol, Si, Re','Do, Re, Mi, Fa'], 'Memorízalos y el resto sale contando.')] },
  { id:'tonalidad', n:'Los acordes de una tonalidad', s:[
    i('Mayor, menor, menor, mayor, mayor, menor, disminuido', ['Sobre cada nota de la escala se arma un acorde. En Do: Do, Re m, Mi m, Fa, Sol, La m, Si dim. El disminuido lleva tercera menor y la quinta un traste más abajo: suena inestable y se usa poco.', 'El orden de mayores y menores no cambia nunca. Si te dicen «I – vi – IV – V en Sol», ya sabes que son Sol, Mi m, Do, Re.'], { acordes:['C','Dm','Em','F'] }),
    ritmo('I – vi – IV – V en Do', 80, 'D-DU-UDU', ['C','Am','F','G'], 'Si la cejilla te frena, usa Fmaj7.'),
    q('En Re mayor, ¿cuál es el V?', ['La','Sol','Si menor'], 'Re 1, Mi 2, Fa♯ 3, Sol 4, La 5.'),
    q('El acorde ii de una tonalidad mayor es…', ['Menor','Mayor','Disminuido'], 'ii, iii y vi son menores.')] },
  { id:'relativa', n:'Tonalidades menores y círculo de quintas', s:[
    i('Cada mayor tiene su menor', ['La menor usa las mismas notas que Do mayor, pero su casa es La. Es su relativa: siempre está en el sexto grado.', 'En modo menor los acordes son i, ii°, III, iv, v, VI, VII (el ° significa disminuido). Muchas canciones cambian el v por V7 para que la vuelta a casa sea más fuerte: en La menor, Mi7.', 'El círculo de quintas ordena las tonalidades: Do no tiene alteraciones (ni ♯ ni ♭), Sol tiene un sostenido, Re dos, La tres. Hacia el otro lado, Fa tiene un bemol y Si♭ dos.'], { acordes:['Am','Dm','E7'] }),
    ritmo('i – iv – V7 – i', 80, 'D-DU-UDU', ['Am','Dm','E7','Am'], 'Escucha cómo Mi7 tira hacia La menor.'),
    { t:'oido', modo:'acordes', n:6 },
    q('La relativa menor de Sol mayor es…', ['Mi menor','La menor','Re menor'], 'Sexto grado de Sol: Mi.'),
    q('¿Cuántos sostenidos tiene Re mayor?', ['2','1','3'], 'Fa♯ y Do♯.')] },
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
    i('Tres notas, tres cuerdas', ['Las tríadas en las cuerdas 1, 2 y 3 son acordes compactos que no estorban al bajo ni a otra guitarra.', 'Cada tríada se puede tocar de tres maneras: con la raíz abajo y con sus dos inversiones, que ponen abajo la tercera o la quinta. En el mástil están los tres lugares de Do mayor.'], { neck:{ dots:[[3,0,'Sol'],[2,1,'Do',1],[1,0,'Mi'],[3,5,'Do',1],[2,5,'Mi'],[1,3,'Sol'],[3,9,'Mi'],[2,8,'Sol'],[1,8,'Do',1]], de:0, a:9 } }),
    tab('Do mayor en tres lugares', 72, '3:0+2:1+1:0*4 3:5+2:5+1:3*4 3:9+2:8+1:8*4 3:12+2:13+1:12*4', 'Prueba la posición media del selector: aquí brilla.'),
    q('Las tres notas de Do mayor son…', ['Do, Mi, Sol','Do, Fa, Sol','Do, Re, Mi'], 'Raíz, tercera y quinta.')] },
  { id:'romance', n:'Una pieza completa con los dedos', s:[
    i('Romance anónimo, primera frase', ['Es una de las piezas más tocadas del repertorio de guitarra. La melodía va en la 1.ª cuerda con el anular; medio e índice rellenan; el pulgar marca el bajo al inicio de cada compás.', 'Está en 3/4 y cada pulso se divide en tres. Primero toca solo la 1.ª cuerda, hasta que la melodía cante por encima de lo demás.']),
    tab('Romance, primera frase', 60, '1:7+6:0 2:0 3:0 1:7 2:0 3:0 1:7 2:0 3:0 1:7+6:0 2:0 3:0 1:5 2:0 3:0 1:3 2:0 3:0 1:3+6:0 2:0 3:0 1:2 2:0 3:0 1:0 2:0 3:0 1:0+6:0 2:0 3:0 1:3 2:0 3:0 1:7 2:0 3:0 1:12+6:0 2:0 3:0 1:12 2:0 3:0 1:12 2:0 3:0 1:12+6:0 2:0 3:0 1:10 2:0 3:0 1:8 2:0 3:0 1:8+5:0 2:5 3:5 1:7 2:5 3:5 1:5 2:5 3:5 1:5+5:0 2:5 3:5 1:7 2:5 3:5 1:8 2:5 3:5', 'Pastilla del mástil y sonido limpio.', { sub:3, cp:9 }),
    q('¿Qué voz debe sonar más fuerte?', ['La melodía de la 1.ª cuerda','Las cuerdas del medio','Todas igual'], 'Separar voces es la mitad del estilo.')] },
  { id:'funk', n:'Funk de semicorcheas', s:[
    i('El silencio también suena', ['Dieciséis golpes por compás. La mano derecha no para y la izquierda decide qué suena: aprieta para la nota, afloja para el golpe apagado (x).', 'El acorde de novena es el sonido clásico del género. Ojo: E9 no es Eadd9. El 9 solo trae también la séptima; «add9» suma únicamente la novena.'], { acorde:'E9' }),
    ac('E9'),
    ritmo('Rasgueo funk', 84, 'D-xUx-xUD-xUxUx-', ['E9','E9','D9','E9'], 'Muñeca suelta, movimiento corto.'),
    q('¿Cómo consigues un golpe apagado?', ['Aflojo la mano izquierda sin soltar las cuerdas','Levanto la púa','Bajo el volumen'], 'Las cuerdas quedan rozadas: suena percusión, no nota.')] },
  { id:'latino', n:'Tresillo: bolero, son y pop latino', s:[
    i('Tres, tres y dos', ['Buena parte de la música latina se apoya en ocho corcheas repartidas 3 + 3 + 2. Lo oyes en el son, en muchos boleros y en el pop latino actual.', 'Cuenta «UN-dos-tres, UN-dos-tres, UN-dos» sobre un pulso firme de cuatro. El pie sigue recto; la mano va cruzada.'], { acordes:['Am','Dm','E7'] }),
    ritmo('3 + 3 + 2', 88, 'D--D--D-', ['Am','Dm','E7','Am'], 'Acentos cortos. No dejes que el pie siga a la mano.'),
    ritmo('Con relleno', 92, 'DxUDxUDx', ['Am','G','F','E7'], 'Los golpes apagados completan los huecos.'), { t:'jam', id:'bossa' },
    q('El patrón de tresillo reparte ocho corcheas en…', ['3 + 3 + 2','4 + 4','2 + 3 + 2'], 'Tres golpes desiguales dentro de un compás de cuatro.')] },
  { id:'efectos', n:'Pedales, looper y grabarte', s:[
    i('El orden habitual de la cadena', ['Afinador, compresor, saturación o distorsión, modulación (chorus, phaser), delay y reverb. Es un punto de partida, no una ley.', 'Overdrive empuja con suavidad; distorsión recorta más; fuzz destruye con gusto. El delay repite; la reverb pone el sonido en una sala.', 'Un looper graba lo que tocas y lo repite: acompáñate y practica solos encima. Y grábate con el teléfono: es el profesor más sincero que existe.']),
    chk('Un buen sonido propio', ['Primero logro un sonido limpio que me guste','Agrego un efecto a la vez','Comparo el volumen con el efecto apagado','Me grabé al menos una vez y lo escuché completo']),
    q('En la cadena habitual, la reverb va…', ['Al final','Antes de la distorsión','De primera'], 'Si distorsionas la reverb, se embarra. A veces se busca, pero como excepción.'),
    q('¿Qué efecto repite lo que tocas como un eco?', ['Delay','Overdrive','Compresor'], 'El compresor empareja volúmenes; el overdrive satura.')] },
]},
{ n:'Voz propia', d:'Modos, jazz, técnica rápida, oído y composición', l:[
  { id:'modos', n:'Dórico y mixolidio', s:[
    i('Dos colores que usarás mucho', ['Dórico: menor con la sexta mayor. Suena menor, pero luminoso. Va muy bien con vueltas de un solo acorde menor en funk y rock.', 'Mixolidio: mayor con la séptima menor. Es el modo natural de los acordes de séptima.'], { neck:{ esc:'dorico', raiz:2, de:5, a:9 } }),
    tab('Re dórico', 88, '5:5 5:7 5:8 4:5 4:7 4:9 3:5 3:7 3:5 4:9 4:7 4:5 5:8 5:7 5:5*2', 'La nota Si (4.ª cuerda, traste 9) es la que le da el color.'),
    { t:'jam', id:'dorico' },
    q('¿Qué nota distingue al dórico de la escala menor natural?', ['La sexta mayor','La tercera mayor','La segunda menor'], 'Todo lo demás es igual.'),
    q('Sobre un acorde de La7, un modo natural es…', ['La mixolidio','La dórico','La menor armónica'], 'Tercera mayor y séptima menor, como el acorde.')] },
  { id:'modos2', n:'Los siete modos', s:[
    i('Una escala, siete puntos de vista', ['Jónico (mayor), dórico, frigio, lidio, mixolidio, eólico (menor) y locrio. Salen de empezar la escala mayor en cada uno de sus grados.', 'Lo que importa es la nota que los distingue: frigio, segunda menor y aire flamenco; lidio, cuarta aumentada y sensación de flotar; locrio, quinta disminuida, muy inestable.', 'Para oírlos, deja sonando un bajo fijo y toca la escala encima.'], { neck:{ esc:'lidio', raiz:0, de:7, a:10 } }),
    tab('Mi frigio', 84, '6:0 6:1 6:3 5:0 5:2 5:3 4:0 4:2*3 4:0 5:3 5:2 5:0 6:3 6:1 6:0*8', 'El Fa, primer traste, es el que da el color.'),
    q('¿Qué distingue al modo lidio del mayor?', ['La cuarta aumentada','La séptima menor','La tercera menor'], 'Un solo semitono y la escala flota.'),
    q('¿Qué modo tiene la segunda menor y la quinta justa?', ['Frigio','Dórico','Lidio'], 'Mi, Fa: el arranque flamenco.')] },
  { id:'country', n:'Twang: dobles cuerdas y púa híbrida', s:[
    i('El territorio de la Telecaster', ['Púa híbrida: la púa toca los graves y los dedos medio y anular tiran de las cuerdas finas. Así suenan dos cuerdas separadas a la vez.', 'Las sextas en la 3.ª y la 1.ª cuerda son un vocabulario entero del country y el soul. Selector al puente.'], { tab:'5:0 3:6+1:5*2 3:7+1:7*2 3:9+1:9*2' }),
    tab('Sextas en La', 84, '5:0*2 3:6+1:5*2 3:7+1:7*2 3:9+1:9*2 5:0*2 3:9+1:9*2 3:7+1:7*2 3:6+1:5*2', 'El medio toma la 3.ª cuerda y el anular la 1.ª.'),
    q('En la púa híbrida, las cuerdas finas las tocan…', ['Los dedos medio y anular','El pulgar','Solo la púa'], 'La púa se queda con los graves.')] },
  { id:'objetivo', n:'Notas objetivo', s:[
    i('Toca los acordes, no solo la escala', ['Al cambiar el acorde, aterriza en su tercera. En un blues en La: Do♯ sobre La7, Fa♯ sobre Re7, Sol♯ sobre Mi7.', 'Es lo que separa «subir y bajar la escala» de contar algo.'], { neck:{ dots:[[3,6,'Do♯'],[2,7,'Fa♯'],[2,9,'Sol♯']], de:5, a:10 } }),
    tab('De La7 a Re7', 84, '3:5 3:6h 2:5*2 3:7 3:5 4:7*2 2:5 2:7*3 2:5 3:7 2:5*2', 'Escucha cómo el Fa♯ anuncia el acorde nuevo.'),
    { t:'jam', id:'blues' },
    q('La tercera de Re7 es…', ['Fa♯','Fa','La'], 'Re, Fa♯, La, Do.')] },
  { id:'abiertas', n:'Afinaciones alternativas y slide', s:[
    i('Otra guitarra en la misma guitarra', ['Drop D: baja la 6.ª cuerda un tono, de Mi a Re. Los power chords salen con un solo dedo y el grave gana peso.', 'Sol abierto (Re, Sol, Re, Sol, Si, Re): al aire ya suena un acorde mayor. Es territorio de slide y de riffs de rock clásico.', 'Con slide no presionas: apoyas el tubo justo encima del metal y apagas las cuerdas por detrás. El afinador de Púa ya incluye las dos.']),
    tab('Riff en Drop D', 96, '6:0+5:0+4:0*2 6:0+5:0+4:0 6:3+5:3+4:3*2 6:0+5:0+4:0 6:5+5:5+4:5*2 6:0+5:0+4:0*2 6:3+5:3+4:3 6:5+5:5+4:5 6:3+5:3+4:3*2 6:0+5:0+4:0*2', 'Baja primero la 6.ª a Re.', { af:'dropd' }),
    tab('Sol abierto', 84, '5:0+4:0+3:0+2:0*4 5:5+4:5+3:5+2:5*2 5:3+4:3+3:3+2:3*2 5:0+4:0+3:0+2:0*4 5:7+4:7+3:7+2:7*2 5:5+4:5+3:5+2:5*2 5:0+4:0+3:0+2:0*8', 'Índice acostado o slide: cada barra es un acorde mayor completo.', { af:'solabierto' }),
    q('En Drop D, la 6.ª cuerda se afina en…', ['Re','Do','Fa'], 'Un tono debajo de Mi.')] },
  { id:'jazz', n:'Acordes con color y ii – V – I', s:[
    i('Tensión y reposo', ['ii prepara, V tensa, I resuelve. En Do: Dm7 – G7 – Cmaj7. Es la frase más común del jazz y aparece también en bolero y bossa.', 'Para rock, prueba E7♯9: la novena subida un traste suena igual que una tercera menor, así que el acorde parece mayor y menor a la vez.'], { acordes:['Dm7','G7','Cmaj7','E7♯9'] }),
    ac('Dm7'), ac('Cmaj7'),
    ritmo('ii – V – I', 96, 'D-DU-U--', ['Dm7','G7','Cmaj7','Cmaj7'], 'Pastilla del mástil y tono en 5 para un sonido más oscuro.'),
    q('En Sol mayor, el ii – V – I es…', ['Am7 – D7 – Gmaj7','Em7 – A7 – Dmaj7','Dm7 – G7 – Cmaj7'], 'Sol 1, La 2, Re 5.')] },
  { id:'voces', n:'Voces pequeñas y conducción', s:[
    i('Tercera y séptima mandan', ['La raíz la toca el bajo y la quinta casi no aporta. Con tercera y séptima ya se entiende el acorde: a eso se le llama «shell» o acorde esqueleto.', 'Conducir voces es mover cada nota lo menos posible. En ii – V – I, la séptima de cada acorde baja un semitono y se vuelve la tercera del siguiente.'], { neck:{ dots:[[5,5,'Re',1],[4,3,'Fa'],[3,5,'Do']], de:2, a:6 } }),
    tab('Dm7 – G7 – Cmaj7', 76, '5:5+4:3+3:5*4 5:5+4:3+3:5*4 6:3+4:3+3:4*4 6:3+4:3+3:4*4 5:3+4:2+3:4*8', 'Mira la 3.ª cuerda: de Do baja a Si y ahí se queda. Mover poco suena elegante.'),
    q('¿Qué notas definen mejor un acorde de séptima?', ['Tercera y séptima','Raíz y quinta','Quinta y octava'], 'Dicen si es mayor, menor o dominante.')] },
  { id:'prestamo', n:'Acordes de fuera de la tonalidad', s:[
    i('Salir con intención', ['Dominante secundario: antes de cualquier acorde puedes poner el V7 de ese acorde. En Do, A7 empuja hacia Dm y D7 hacia G.', 'Intercambio modal: tomar acordes de la tonalidad paralela, la que tiene la misma raíz pero es menor. En Do mayor, usar Fa menor (de Do menor) da una nostalgia inmediata.'], { acordes:['C','A7','Dm','Fm'] }),
    ritmo('Dominante secundario', 84, 'D-DU-UDU', ['C','A7','Dm','G7'], 'El Do♯ de A7 no está en la tonalidad: por eso llama la atención.'),
    ritmo('Cuarto grado menor', 72, 'D-D-D-DU', ['C','F','Fm','C'], 'Escucha cómo el La baja a La♭ y luego a Sol.'),
    q('En Do mayor, el dominante secundario que va a Sol es…', ['D7','A7','E7'], 'Re es la quinta de Sol.'),
    q('Fa menor en Do mayor es un ejemplo de…', ['Intercambio modal','Dominante secundario','Acorde suspendido'], 'Viene de Do menor.')] },
  { id:'armonica', n:'Menor armónica y velocidad limpia', s:[
    i('Un semitono dramático', ['Sube la séptima de la escala menor y aparece ese salto de tres semitonos tan reconocible en la música clásica, el flamenco y el metal.', 'Para ganar velocidad usa ráfagas: cuatro notas rápidas y una larga para descansar. Sube 4 bpm solo cuando salga limpio tres veces seguidas.'], { neck:{ esc:'armonica', raiz:9, de:4, a:8 } }),
    tab('La menor armónica', 92, '6:5 6:7 6:8 5:5 5:7 5:8 4:6 4:7*3 4:6 5:8 5:7 5:5 6:8 6:7 6:5*8', 'Púa alternada estricta y movimientos mínimos.'),
    q('¿Cuándo subes el tempo?', ['Cuando sale limpio varias veces seguidas','Cada día, pase lo que pase','Cuando me aburro'], 'La limpieza es la condición, no el calendario.')] },
  { id:'velocidad', n:'Tapping, barridos y saltos de cuerda', s:[
    i('Tres atajos hacia lo rápido', ['Tapping: un dedo de la derecha martilla la cuerda y tira de ella para dejar sonar la izquierda.', 'Barrido (sweep): la púa atraviesa varias cuerdas en un solo movimiento, como un rasgueo muy lento. La izquierda levanta cada dedo al pasar para que suene arpegio y no acorde.', 'Salto de cuerda: dejar una cuerda por medio rompe el dibujo de escala y abre intervalos grandes.']),
    tab('Tapping en La menor', 72, '1:12t 1:5p 1:8h 1:12t 1:5p 1:8h 1:12t 1:5p 1:8h 1:12t 1:5p 1:8h 2:13t 2:5p 2:10h 2:13t 2:5p 2:10h 2:13t 2:5p 2:10h 2:13t 2:5p 2:10h', 'T es la mano derecha. Apaga las demás cuerdas.', { sub:3, cp:12 }),
    tab('Barrido de tres cuerdas', 60, '3:9 2:10 1:8 1:12h 1:8p 2:10 3:9 2:10 1:8 1:12h 1:8p 2:10', 'Muy lento. Un solo gesto hacia abajo y otro hacia arriba.', { sub:3, cp:12 }),
    q('En un barrido, la mano izquierda…', ['Levanta cada dedo después de su nota','Mantiene el acorde completo','No hace nada'], 'Así las notas salen separadas.')] },
  { id:'impares', n:'Compases de 5 y de 7', s:[
    i('Suma grupos de dos y de tres', ['No cuentes hasta siete: siente 2 + 2 + 3. Y en 5/4, 3 + 2.', 'Acentúa el primer golpe de cada grupo y el compás empieza a girar solo.']),
    tab('Riff en 7/8', 100, '6:0 6:0 6:3 6:0 6:5 6:3 6:2 6:0 6:0 6:3 6:0 6:5 6:7 6:5 6:0 6:0 6:3 6:0 6:5 6:3 6:2 6:0 6:3 6:5 6:7 6:0*3', '2 + 2 + 3. El tempo cuenta negras.', { cp:7 }),
    ritmo('5/4: 3 + 2', 108, 'D-D-D-D-DU', ['Am','Am','Dm','Am'], 'Acentúa 1 y 4.', { comp:5 }),
    q('Una forma cómoda de sentir 7/8 es…', ['2 + 2 + 3','4 + 4','3 + 3'], 'Los grupos deben sumar siete.')] },
  { id:'improvisa', n:'Improvisar es conversar', s:[
    i('Cuatro ideas para tu primer solo', ['Pregunta y respuesta: dos compases que quedan en el aire y dos que cierran.', 'Motivo: tres notas que repites cambiando el ritmo. Silencio: deja respirar un compás de cada cuatro. Arco: empieza grave y sencillo, y guarda lo agudo para el final.'], { neck:{ esc:'blues', raiz:9, de:5, a:8 } }),
    { t:'jam', id:'blues' },
    chk('Escúchate después de tocar', ['Dejé silencios','Repetí un motivo al menos dos veces','Aterricé en notas del acorde','El final fue una decisión, no un accidente']),
    q('¿Qué hace memorable un solo?', ['Un motivo claro que se desarrolla','La mayor cantidad de notas','No repetir nada'], 'Lo que se repite se recuerda.')] },
  { id:'oreja', n:'Sacar canciones de oído', s:[
    i('Un método que funciona', ['Primero el bajo: canta la nota más grave de cada compás y búscala en la 6.ª o la 5.ª cuerda. Luego decide si el acorde es mayor o menor. Al final, la melodía, en pedazos de dos segundos.', 'Baja la velocidad del audio sin cambiar el tono: muchas aplicaciones de video lo permiten. Escribe lo que encuentres en tablatura.']),
    { t:'eco', n:5, largo:4 }, { t:'oido', modo:'intervalos', n:8 },
    q('¿Por dónde conviene empezar a sacar una canción?', ['Por el bajo','Por el solo','Por la letra'], 'El bajo te da la raíz de casi todos los acordes.')] },
  { id:'componer', n:'Escribe algo tuyo', s:[
    i('De una idea a una canción', ['Parte de una sola cosa: un ritmo, dos acordes o tres notas. Grábala en el teléfono antes de juzgarla.', 'Repítela, cambia un detalle y vuelve a ella: así nace un verso. Para el coro, cambia al menos dos cosas, por ejemplo el ritmo y el registro (más grave o más agudo).', 'Termina aunque no te convenza. Una canción terminada enseña más que diez comienzos.']),
    { t:'jam', libre:1, id:'balada' },
    chk('Tu primera composición', ['Tengo una idea de cuatro compases grabada','Tengo una segunda parte que contrasta','Decidí cómo empieza y cómo termina','Se la toqué a alguien']),
    q('¿Cómo logras que el coro contraste con el verso?', ['Cambio al menos dos elementos','Lo toco igual pero dos veces','Uso acordes más difíciles'], 'Registro, ritmo, densidad, armonía o volumen.')] },
]}];

export const JAMS = {
  blues: { n:'Blues en La', bpm:92, feel:'shuffle', c:['A7','A7','A7','A7','D7','D7','A7','A7','E7','D7','A7','E7'], esc:['blues',9], de:5, a:8, tip:'Repite una frase corta y respóndele.' },
  rock: { n:'Rock en La menor', bpm:96, feel:'rock', c:['Am','F','C','G'], esc:['pentam',9], de:5, a:8, tip:'Termina las frases en una nota roja.' },
  dorico: { n:'Groove en Re dórico', bpm:100, feel:'funk', c:['Dm7','Dm7','G7','Dm7'], esc:['dorico',2], de:5, a:9, tip:'Busca el Si: es la nota que define el modo.' },
  balada: { n:'Balada en Sol', bpm:72, feel:'balada', c:['G','D','Em','C'], esc:['pentaM',7], de:2, a:5, tip:'Notas largas con vibrato.' },
  bossa: { n:'Bossa en Do', bpm:108, feel:'bossa', c:['Dm7','G7','Cmaj7','Cmaj7'], esc:['mayor',0], de:2, a:5, tip:'Aterriza en la tercera de cada acorde.' },
  funk: { n:'Funk en Mi', bpm:98, feel:'funk', c:['E9','E9','E9','D9'], esc:['mixo',4], de:5, a:9, tip:'Toca pocas notas, muy a tiempo.' },
  lenta: { n:'Balada lenta en Sol menor', bpm:56, feel:'balada', c:['Gm','Gm','Cm','Cm','Dm','Cm','Gm','Dm'], esc:['pentam',7], de:3, a:6, tip:'Una nota larga dice más que diez rápidas.' },
  reggae: { n:'Reggae en La', bpm:84, feel:'reggae', c:['A','Bm','A','E'], esc:['pentaM',9], de:4, a:7, tip:'Responde en los huecos, no encima del corte.' },
  camino: { n:'Rock de carretera en Mi menor', bpm:112, feel:'rock', c:['Em','G','D','A'], esc:['pentam',4], de:12, a:15, tip:'Estás en el traste 12: la misma caja, una octava arriba.' },
  noche: { n:'Pop latino en Re menor', bpm:96, feel:'bossa', c:['Dm','B♭','Gm','A7'], esc:['armonica',2], de:5, a:9, tip:'El Do♯ aparece sobre La7: ahí está la tensión.' },
};
// Clave fija de cada paso: récords y fallas se guardan con ella.
for (const { l } of NIVELES) for (const x of l) { let a = 0, b = 0; x.s = x.s.map(s => ({ ...s, k: s.nuevo ? `${x.id}-n${b++}` : x.id + a++ })); }
export const LECCIONES = NIVELES.flatMap((n, k) => n.l.map(l => ({ ...l, nivel: k })));
export const PREGUNTAS = LECCIONES.flatMap(l => l.s.map(s => ({ ...s, id: s.k, nivel: l.nivel, lec: l.id })).filter(s => s.t === 'quiz'));
