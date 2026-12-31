# Púa, aprende guitarra

App web en español para aprender guitarra eléctrica, de cero a la improvisación. Sin dependencias, sin compilación y sin anuncios.

## Qué incluye

- **Ruta:** 6 niveles y 66 lecciones sobre un mástil. Cada nivel tiene una prueba para saltarlo si ya lo dominas.
- **Ejercicios que suenan:** tablaturas con cursor, tempo y metrónomo; rasgueos con batería; cambios de acorde en un minuto.
- **Micrófono (opcional):** afinador, verificación de acordes, conteo de cambios y porcentaje de notas acertadas. El audio se analiza en el dispositivo y no se guarda.
- **Juegos:** caza notas, eco, oído, lectura, cambios e improvisación con diez pistas.
- **Glosario:** los términos se subrayan en las lecciones y se explican al tocarlos (`js/glosario.js`).
- **Gimnasio:** 89 ejercicios en seis áreas (`js/ejercicios.js`) con escalera de tempo, compases en bucle, subida automática, autoevaluación, recomendados y sesiones a medida.
- **Mis canciones:** tres canciones meta, con las lecciones que prepara cada parte, tu avance y lo próximo que te acerca y un estudio original por parte. Se editan en `js/canciones.js`.
- **Herramientas:** afinador con cinco afinaciones, metrónomo progresivo, acordes, escalas y tonos para Telecaster.
- **Progreso:** puntos, estrellas, 16 rangos, racha con día de descanso, retos diarios y semanales, más de 100 medallas en `js/logros.js`, calendario de práctica y avisos para refrescar lo que hace rato no tocas.
- **Púas:** ganas una por cada 10 puntos y más con cada medalla; las gastas en colores, golpeadores y mástiles para tu guitarra. El color tiñe toda la app.

## Usarla en tu computador

```bash
npm start   # o: python3 -m http.server
npm test
```

Ábrela con un servidor (no con doble clic): los módulos de JavaScript no cargan desde `file://`. El micrófono exige `https` o `localhost`.

## Página web

Dirección: https://hastur1212.github.io/Pua/

Solo la primera vez: en **Settings → Pages → Source**, elige **GitHub Actions**. Después, en **Actions**, ejecuta «Pruebas y publicación». Desde ahí, cada `push` a `main` prueba y publica.

## App para el teléfono

Es la misma web, instalable, con icono propio, pantalla completa y uso sin conexión.

- **Android (Chrome):** abre la dirección y toca **Instalar app**.
- **iPhone (Safari):** toca **Compartir → Agregar a inicio**.

## Perfiles y progreso en la nube

Opcionales. Usan Firebase (plan Spark, sin costo) y se activan al llenar `js/config.js`:

1. En https://console.firebase.google.com crea un proyecto.
2. **Authentication → Método de acceso:** habilita **Correo electrónico/contraseña**.
3. **Firestore Database:** crea la base en modo producción y publica en **Reglas** el contenido de `firestore.rules`.
4. **Configuración del proyecto → Tus apps → Web:** copia `apiKey` y `projectId` a `js/config.js`.

Esos dos datos son públicos por diseño; lo que protege el progreso son las reglas. Nunca subas una clave de cuenta de servicio.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `js/curso.js` | Lecciones, preguntas, tablaturas y pistas. Aquí se agrega contenido |
| `js/teoria.js` | Acordes, escalas, detección de tono y síntesis de cuerda |
| `js/piezas.js` | Ejercicios, juegos y herramientas |
| `js/guitarra.js` | Dibujo de la guitarra, acabados y costos en púas |
| `js/estado.js` | Puntos, racha, retos, logros y guardado |
| `js/cuenta.js`, `js/config.js`, `firestore.rules` | Perfiles y sincronización |
| `js/audio.js`, `js/microfono.js`, `js/dibujos.js` | Sonido, escucha y diagramas |
| `js/app.js` | Pantallas y flujo de las lecciones |

Tablatura en `curso.js`: `cuerda:traste`, `*` duración en corcheas, `+` notas simultáneas, `-` silencio. Sufijos: `b` bending, `h` hammer-on, `p` pull-off, `s` slide, `m` palm mute, `n` armónico natural, `t` tapping. Ejemplo: `6:0+5:2*2 3:7b*3`.

## Límites

- Escúchame evalúa la altura de las notas, no la postura ni el ataque.
- Las melodías son de dominio público o ejercicios propios. No hay canciones comerciales.
- Sin perfil, el progreso se guarda en cada navegador; en Camerino puedes copiarlo y restaurarlo.

Proyecto personal, sin relación con Fender. Telecaster y Squier son marcas de su titular.
