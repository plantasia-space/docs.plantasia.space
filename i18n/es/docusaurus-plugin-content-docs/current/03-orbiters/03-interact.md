---
title: Interactuar
sidebar_position: 4
sidebar_custom_props:
  icon: Power
---

<IsoFigure name="orbiters/console" label="La consola de un Orbitador: una pantalla con el Mundo, su anillo y su Luna, tres perillas en fila para X, Y y Z con un interruptor delante de cada una, un rack con el instrumento y tres efectos, y tres teclas para las dimensiones.">
  Pasa por encima de la consola: a lo ancho gira X, arriba y abajo gira Y.
</IsoFigure>

Piensa en lo que tocas como la consola de la nave del Orbitador:

| En la consola | En un Orbitador |
|---|---|
| **La pantalla** | lo que ves mientras tocas: el Mundo gira cuando giras los ejes |
| **Las tres perillas** en fila | los ejes X, Y y Z, de izquierda a derecha. Cada una gira de −180° a 180° y descansa en 0° |
| **El hexágono** delante de cada perilla | el interruptor de ese eje |
| **La caja alta con dos carretes**, la primera del rack | el instrumento |
| **Las tres cajas que la siguen** | los efectos, en el orden en que el sonido pasa por ellos. El marcador de cada una sigue a la perilla a la que está mapeada |
| **Las tres teclas** | las dimensiones I, II y III |

## Abrir un Orbitador

Los Orbitadores se abren desde un **audio**: pulsa el botón **On/Off** del Orbitador en el audio y el Orbitador se abre sobre él, incrustado en la página o en una pestaña independiente. Púlsalo otra vez para cerrarlo.

<video
  className="ps-doc-video"
  controls
  poster="/img/video-placeholder.svg"
>
  <source src="https://herbarium.plantasia.space/docs/en/media/orbiters/06-use-open.mp4" type="video/mp4" />
  Tu navegador no soporta la etiqueta de video.
</video>

## Dimensiones

Cada Orbitador tiene hasta tres dimensiones, **I**, **II** y **III**. Cada una tiene sus propios módulos y
su propio mapeo de X, Y y Z, así que los mismos ejes hacen cosas distintas en cada una. En un ordenador,
las teclas **1**, **2** y **3** cambian entre ellas.

El transporte, el loop y el volumen son comunes a las tres. Los ejes, el panel Cosmic LFO y los
sensores pertenecen a la dimensión en la que estás; el panel puede mostrar cualquier LFO de las
dimensiones del Orbitador.

<video
  className="ps-doc-video"
  controls
  poster="/img/video-placeholder.svg"
>
  <source src="https://herbarium.plantasia.space/docs/en/media/orbiters/07-use-transport-jam.mp4" type="video/mp4" />
  Tu navegador no soporta la etiqueta de video.
</video>


## Transporte y bucles

Usa los controles de transporte para:

- Reproducir
- Pausar
- Detener

Abre el panel de **Reproducción** para trabajar con la forma de onda:

- Acerca o aleja
- Desplázate a otra posición
- Define regiones de loop

Los loops se mantienen disponibles en todos los paneles.

### Loops

Define un loop de tres maneras: **arrastra** una región sobre la forma de onda, elige un **tamaño de
loop** (1 compás, 4 compases…), o marca puntos de **IN** y **OUT** en el cabezal.

Un loop puede **apagarse y conserva sus marcadores**.


## Monitoreo

Los monitores muestran lo que ocurre mientras tocas: qué controles mueve cada eje ahora mismo, el audio
que suena, el Mundo Entrelazado en el que estás y el propio Orbitador.

<video
  className="ps-doc-video"
  controls
  poster="/img/video-placeholder.svg"
>
  <source src="https://herbarium.plantasia.space/docs/en/media/orbiters/10-use-monitor-playback.mp4" type="video/mp4" />
  Tu navegador no soporta la etiqueta de video.
</video>


## Modo Jam (XYZ)

El modo Jam es la forma principal de interacción.

- **X** y **Y** se controlan moviéndote por la pantalla
- **Z** responde a gestos de zoom o controles dedicados

También puedes usar las perillas directamente, o inclinar un teléfono: mira [Sensores](./sensors).

### Volver al equilibrio

- Haz doble clic / doble toque en una perilla para reiniciar un eje
- Haz doble clic / doble toque en la pantalla para reiniciar X, Y y Z al mismo tiempo

El equilibrio suele representar un estado neutro o bypass.

<LoopVideo
  src="https://herbarium.plantasia.space/docs/en/media/orbiters/interact/move-axes"
  caption="En el Studio: X mueve el Amount de la One Reverb e Y el Speed del Audio player, y la Screen de cada módulo los sigue. Un doble clic en X lo devuelve a su equilibrio."
  label="Con el transporte en marcha, se sube el eje X y la Screen de la One Reverb pasa a una sala; se sube y baja el eje Y y la velocidad del Audio player lo sigue; un doble clic en X lo devuelve a 0, y Amount con él."
/>

<video
  className="ps-doc-video"
  controls
  poster="/img/video-placeholder.svg"
>
  <source src="https://herbarium.plantasia.space/docs/en/media/orbiters/09-use-level-num-keyboard.mp4" type="video/mp4" />
  Tu navegador no soporta la etiqueta de video.
</video>

## Tocar notas

Un Orbitador de notas se toca desde la <Term id="play-surface">superficie de juego</Term>, en el panel
**Reproducción**:

- **El piano roll** va primero: toca el instrumento de la dimensión en foco.
- **Una pestaña por cada generador** de la cadena de esa dimensión: las teclas del Arpeggiator, los pasos
  del Step sequencer, los pads del Drum sequencer.
- **El selector de <Term id="launch-grid">cuadrícula de lanzamiento</Term>**, junto a SYNC, hace que los
  arranques y los cambios caigan en una línea de compás.

Mira [Efectos MIDI](/docs/orbiters/midi-effects) para los generadores y
[Sincronización](/docs/orbiters/sync) para la cuadrícula de lanzamiento.

## Controladores MIDI {#midi-controllers}

Conecta un controlador MIDI y mapea sus perillas, faders y pads a cualquier control del Orbitador. El MIDI funciona
en Chrome, Edge y Firefox en un ordenador; Safari no tiene MIDI. La primera vez, el navegador pregunta si la
página puede usar dispositivos MIDI.

1. Pulsa **M** (o **MIDI** en el menú **⋯**) para abrir el aprendizaje MIDI. Aparece una cabecera arriba de la página,
   y cada control que puedes mapear recibe una insignia.
2. Haz clic en un control y mueve la perilla o pulsa el pad que quieras para él. La insignia muestra lo que mapeaste:
   **CH 1 / CC 74**.
3. Pulsa **M** otra vez, o **Salir**, para tocar.

Haz clic en un control ya mapeado para **Aprender** otra vez o **Eliminar** su mapeo. Los mapeos se guardan
en tu cuenta con el Orbitador (en una colección, donde diga **Guardar en**). **Cargar mapeos** copia en este
los mapeos de otro Orbitador.

### Control fino {#fine-control}

Una perilla que envía más de 128 pasos se usa a su resolución completa, hasta 16 384 pasos: controladores
que envían valores de 14 bits (la insignia muestra **CC14**) o NRPN (**NRPN**). Gira la perilla un momento mientras
aprende, no solo un toque, para que el Orbitador oiga lo que envía.

Los **encoders sin fin** (perillas que giran sin tope) también se reconocen: gira uno unos cuantos clics mientras
aprende, hacia los dos lados si puedes. Mueve su control desde donde está, en pasos finos, y nunca lo hace
saltar. Mapea los encoders a perillas y faders: en un interruptor, un menú o un fader del mezclador, un encoder actúa como una
perilla normal.

### Ajustes del aprendizaje MIDI {#midi-learn-settings}

- **Entrada** y **Canal**: de dónde toma sus notas la dimensión en foco. Mira
  [Varios instrumentos MIDI](/docs/orbiters/instruments/multiple-midi-instruments).
- **Toma de control**: qué hace un fader cuando lo tocas y su valor ya no está donde el fader lo dejó:
  lo movió otra cosa (la pantalla, un preset, otro control, un Cosmic LFO), o el fader apunta ahora
  a otro parámetro (otro Orbitador cargado, otra dimensión). **Desactivado** salta a la posición
  del fader, **Recogida** espera a que el fader pase por el valor, **Escalado de valor** acerca el valor
  al fader hasta que se encuentran. Una vez juntos, el valor sigue al fader hasta que otra cosa lo mueva
  de nuevo. Un ajuste nuevo se aplica la próxima vez que tocas un fader.
- **Autoenfoque**: mover un control mapeado pasa a su dimensión.
- **Guardar en** (en una colección): dónde se guardan los mapeos de los puestos. **Colección** los deja con
  el puesto, cargues lo que cargues en él. **Orbitador** los deja con el Orbitador, así que van adonde se
  cargue. Las insignias muestran cuál: azul para la colección, verde para el Orbitador.

Un controlador con luces o faders motorizados sigue por sí solo los valores de la pantalla.

## Cosmic LFO

Un Orbitador tiene **tres LFO por dimensión**, ondas lentas que mueven cosas por sí solas: **1cX, 1cY,
1cZ** viven en la dimensión I, **2cX … 2cZ** en la II, **3cX … 3cZ** en la III. La "c" es de Cosmic. Ese nombre es la etiqueta del
LFO en todas partes: en cada menú y en los hexágonos. El **LFO 1** o el **LFO 2** de un módulo es otra
cosa: un hueco del módulo, donde se conecta uno de estos LFO. Donde se ven los dos, primero va el hueco:
**LFO 1 · 1cX**.

Qué LFO existen lo decide el cuerpo con más dimensiones: el Mundo, la Luna o la Estrella. Si todos tienen
una dimensión, el Orbitador tiene 1cX, 1cY y 1cZ; si la Luna tiene tres y el Mundo una, tiene los nueve.
Cada menú de LFO muestra solo esos. Los ejes y todos los módulos del Orbitador los comparten: un LFO
ajustado una vez mueve, a la vez, todo lo que lo lee.

El panel Cosmic LFO muestra el LFO propio de cada eje, una columna por eje. Una columna es su LFO: X
en la dimensión I es 1cX, Y en la dimensión II es 2cY. Un eje no elige otro LFO; solo un módulo lo hace
(abajo).

- **Depth**: cuánto oscila el LFO. Es del LFO, así que es la misma para todo lo que lo lee.
- **Offset**: el valor alrededor del cual oscila este eje. En el centro mueve el eje por igual
  arriba y abajo; bájalo para mover los valores bajos, súbelo para los altos. Los extremos del eje
  recortan la oscilación. El Offset es del eje.
- **Forma**: una sola perilla que va de senoidal a triangular, rampa ascendente, cuadrada, rampa
  descendente y aleatoria, fundiendo cada forma con la siguiente; su etiqueta nombra la forma cuando
  está en una. La cuadrada y las rampas tienen bordes suaves de 4 ms, así que ninguna forma produce
  clics. La pantalla de arriba dibuja la onda que estás creando.
- **Rate in**: de dónde viene el ritmo: una frecuencia que eliges (**Hz**), el tempo (**Pulsos**: de 8
  compases a 1/32, con puntillos y tresillos) o un valor del exoplaneta del Mundo Entrelazado (Cosmic
  LFO, Luminosidad estelar, Frecuencia, Masa). Un valor del mundo solo aparece si el mundo lo tiene; con
  uno elegido, las dos flechas bajan o suben su ritmo una octava (×½, ×2). **ƒ** muestra el ritmo al
  que va.
- **El hexágono**: enciende y apaga el LFO de este eje. Dice el nombre del LFO: **1cX** para X en la
  dimensión I, **2cY** para Y en la dimensión II. Un LFO solo corre mientras algo que lo lee está
  encendido.

El panel muestra las dimensiones del Mundo. Una dimensión que solo tiene la Luna o la Estrella (la
dimensión III de una Luna de tres, sobre un Mundo de una) no tiene columnas propias en el Cosmic LFO:
ajusta sus LFO (3cX, 3cY, 3cZ) en la pestaña LFO de un módulo que los lea.

Un eje mueve sus sonidos mapeados con suavidad hasta unos 2 Hz. Para una oscilación más rápida en un
sonido, elige el LFO en la entrada de LFO del propio módulo (abajo): allí corre dentro del sonido, suave
a cualquier ritmo.

### Un LFO en un módulo {#an-lfo-in-a-module}

Un módulo nunca tiene un LFO propio: la pestaña LFO de un instrumento, el movimiento de un Tremolo o de
un Chorus, **leen uno de los LFO del Orbitador**. Su pestaña muestra:

- **El menú LFO**: cuál lee, de las dimensiones del Orbitador. Un módulo lee el LFO X de su dimensión al
  cargar (el segundo LFO de un instrumento, el Y): un módulo en la dimensión III de la Luna lee 3cX, aunque
  el Mundo tenga una sola dimensión. Elige el que lee un eje y el eje y el sonido se mueven juntos. Un
  módulo puesto en el LFO de una dimensión que el Orbitador no tiene (una que quitaste, o un módulo de un
  Orbitador más grande) lee el de su propia dimensión hasta que esa dimensión esté; el menú lo muestra
  como **1cX (3cY off)**.
- **La pestaña y su hexágono**: la pestaña nombra el hueco del módulo y luego el LFO conectado en él
  (**LFO 1 · 1cX**, **LFO 2 · 2cY**; **LFO · 1cX** en un módulo con uno); el hexágono
  enciende y apaga la conexión de este módulo. El LFO sigue corriendo para lo demás que lo lea.
- **Rate in, Rate, Shape y Depth**: los del LFO, mostrados ahí mismo. Girarlos cambia ese LFO
  en todas partes, también en el panel Cosmic LFO.
- **Amount** (o el Depth propio del módulo) y sus extras (**Spread**, **Phase**, **Spin**): del
  módulo. Amount va después del Depth del LFO.

Los LFO y cuál lee cada eje y cada módulo se guardan con el Orbitador. Todos en una
<Term id="room">sala</Term> ven y oyen los mismos LFO en la misma fase, y el LFO de un efecto nunca
hace saltar un sonido al dar Play o al saltar: vuelve al pulso doblándose.

<video
  className="ps-doc-video"
  controls
  poster="/img/video-placeholder.svg"
>
  <source src="https://herbarium.plantasia.space/docs/en/media/orbiters/08-use-cosmic-lfo.mp4" type="video/mp4" />
  Tu navegador no soporta la etiqueta de video.
</video>
