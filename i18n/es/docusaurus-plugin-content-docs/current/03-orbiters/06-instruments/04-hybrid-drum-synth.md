---
title: Hybrid drum synth
sidebar_position: 4
sidebar_custom_props:
  icon: Drum
---

El **Hybrid drum synth** es una batería hecha por síntesis: dieciséis pads, cada uno un tambor construido con
tres capas que se tocan, no que se graban. Es un instrumento de notas, y normalmente lo toca un
**Drum sequencer**: cada pad está en la tecla que toca la voz de ese secuenciador, así que un secuenciador nuevo delante toca el kit sin preparar nada.

<TryModule module="hybridDrumSynth">
<ModulePicture
  src="/img/orbiters/instruments/hybrid-drum-synth.jpg"
  wide
  alt="El Hybrid drum synth con el bombo seleccionado: la pantalla del kit con sus dieciséis hexágonos entre Tune y Decay a la izquierda y Tone y High-pass a la derecha, después Kit (Tune, Decay, Tone, High-pass, Velocity, Level), Pad 01 con sus menús de tipo y de choke y ocho perillas, y Voices plegado."
  dots={[[1, 21.4, 54.3], [2, 48.5, 33.8], [3, 57.1, 33.8], [4, 65.6, 33.8], [5, 74.1, 33.8], [6, 82.7, 33.8], [7, 91.2, 33.8], [8, 81.6, 58.8], [9, 88.3, 58.8], [10, 46.6, 80.4], [11, 53.3, 80.4], [12, 59.9, 80.4], [13, 66.6, 80.4], [14, 73.2, 80.4], [15, 79.8, 80.4], [16, 86.5, 80.4], [17, 93.1, 80.4], [18, 98.2, 15]]}
/>
</TryModule>

## Pads y tipos

Cada pad tiene un **tipo**: qué clase de tambor es.

| Tipo | Cómo suena |
|---|---|
| **Kick** | un bombo: un golpe grave con un clic encima |
| **Snare** | una caja: un tambor afinado con el siseo de sus bordones |
| **Tom** | un tambor que resuena con una caída corta de tono |
| **Rim** | un toque agudo, corto y de madera: el aro |
| **Clap** | palmas muy juntas y después una cola corta |
| **Hat** | un hi-hat cerrado o abierto: siseo metálico, corto o largo con Decay |
| **Cymbal** | un metal más grave y brillante con una resonancia larga |
| **Shaker** | una pandereta, o maracas con el Body apagado |
| **Wood** | la resonancia de un bloque de madera |
| **Bell** | la resonancia de una campana, con su zumbido por debajo de la nota |
| **Empty** | nada: el pad está en silencio y su tecla no toca nada |

Todos los pads tienen todas las capas, así que puedes cambiar el tipo de un pad en cualquier momento, incluso con el ritmo sonando:
se desliza a su nuevo sonido sin clic y sin recargar.

## La pantalla del kit

<Dot>1</Dot>La pantalla a la izquierda del panel es el kit: dieciséis hexágonos, cada uno un dibujo a línea del
instrumento de su pad. El dibujo sigue al pad: un hi-hat se abre cuando su Decay es largo, los toms y los platos se dibujan
más pequeños cuanto más agudos los afinas, y un Shaker es una pandereta con sus sonajas puestas y un par de maracas
sin ellas.

- **Toca** un pad para seleccionarlo (sus controles llenan el grupo **Pad**) y oírlo.
- Un pad **se ilumina** mientras suena, todo lo que dure: un crash brilla un rato, un hi-hat cerrado
  parpadea. Mientras resuena, **el borde de su hexágono ondula con su sonido**: un bombo crece en unas pocas ondas
  lentas, una caja es áspera, una campana ondula fina y larga. Cada parte del sonido se apaga a su ritmo,
  así que ves cómo el ruido se calma primero y el cuerpo sigue sonando.
- **Silenciar un pad:** haz **clic con Mayús** en él (en una pantalla táctil, **mantenlo pulsado sin moverte** medio
  segundo y suelta). Se queda discontinuo y tenue, y en silencio cuando el ritmo le llega; hazlo
  otra vez para recuperarlo.
- **Intercambiar dos pads:** pulsa un pad y **deslízalo** sobre otro, y suelta. Los dos pads intercambian
  su sonido entero (el tipo, todas las perillas, el choke); las teclas se quedan donde están, así que un ritmo que suena
  lo oye al momento (los pasos del bombo tocan ahora la caja). Un pad silenciado sigue en silencio en su sitio. Se deshace
  en un solo paso.

### Las esquinas

Las esquinas de la pantalla son los cuatro controles del kit que mejor se tocan en directo: **Tune** (el número, arriba a la izquierda),
**Decay** (el medidor, abajo a la izquierda), **Tone** y **High-pass** (las tiras de la derecha). Arrastra uno hacia arriba
o hacia abajo: **se queda** donde lo sueltas, como una perilla. Un doble clic lo devuelve a su valor de entrada.

**Tone** y **High-pass** también se pueden tocar **por un momento**: mantén **Mayús** al soltar y la
tira se desliza de vuelta a donde estaba, como un efecto que mantienes durante un tiempo. En una pantalla táctil, **toca la
tira y arrástrala** enseguida: vuelve a su sitio cuando la sueltas.

## Kit

Seis perillas para el kit entero.

| Control | Qué hace |
|---|---|
| <Dot>2</Dot>**Tune** | Afina todos los pads a la vez, en semitonos. |
| <Dot>3</Dot>**Decay** | Hace que todos los pads suenen más cortos o más largos: 100 % es cada pad como está puesto, menos es más seco, más es más amplio. |
| <Dot>4</Dot>**Tone** | Más oscuro o más brillante, todos los pads a la vez: se suma al Tone de cada pad. |
| <Dot>5</Dot>**High-pass** | Adelgaza el kit entero desde abajo, de 10 Hz (pasa todo) hasta 4 kHz. |
| <Dot>6</Dot>**Velocity** | Cuánto cambia el nivel de un golpe según su velocity. Al 0 % todos los golpes suenan al máximo. |
| <Dot>7</Dot>**Level** | El nivel de salida del kit. |

## Pad

Los controles del pad seleccionado. Su <Dot>8</Dot>**tipo** y su <Dot>9</Dot>**grupo de choke** son los dos menús junto al
nombre del pad.

**El centro de cada perilla es el tipo tal como se diseñó.** Un pad nuevo, o uno cuyo tipo acabas de cambiar,
suena como se hizo su tipo: Tune en 0, Decay en ×1, Tone y Snap en 0, Body y Noise en 0 dB. Aleja
una perilla del centro para llevar el sonido hacia un lado o hacia el otro.

| Control | Qué hace |
|---|---|
| <Dot>10</Dot>**Tune** | El tono del pad, oscilador y cuerpo juntos, en semitonos. |
| <Dot>11</Dot>**Decay** | Cuánto resuena el pad, como múltiplo de la duración de su tipo (×0.125 … ×8). Una resonancia más larga nunca suena más fuerte. |
| <Dot>12</Dot>**Tone** | Más oscuro o más brillante: el golpe, la resonancia aguda del cuerpo, el metal y el ruido, todo a la vez. Nunca cambia el tono. |
| <Dot>13</Dot>**Snap** | Más blando o más duro: cuánto cae el tono en el golpe y cómo de fuerte es el clic. Solo Kick, Snare, Tom y Rim. |
| <Dot>14</Dot>**Body** | El cuerpo golpeado (parche, madera, campana o sonajas) respecto a su tipo tal como se diseñó; abajo del todo está apagado. |
| <Dot>15</Dot>**Noise** | El ruido (un clic, los bordones, el aire, el siseo), de la misma manera. |
| <Dot>16</Dot>**Level** | El nivel del pad en el kit. |
| <Dot>17</Dot>**Pan** | Dónde está el pad de izquierda a derecha. |

Una perilla que no hace nada para el tipo del pad se queda en su sitio, atenuada, y su ayuda dice por qué
(un Clap no tiene cuerpo, un Tom no tiene ruido).

### Choke

Los pads del mismo **grupo de choke** (1 a 4) se cortan entre sí: un golpe silencia, en unos pocos
milisegundos, cualquier otro pad de su grupo que siga sonando. El kit de entrada pone el hi-hat cerrado y el
abierto en el grupo 1, así que el cerrado corta al abierto como en una batería real.

## Voices

El grupo <Dot>18</Dot>**Voices** (plegado) dice cuántos pads pueden sonar a la vez, de 1 a 16 (6 de entrada), compartidos entre
los dieciséis pads. Un pad golpeado otra vez vuelve a empezar sin clic, así que un redoble
queda limpio. Cuando todas las voces están ocupadas, la más antigua deja sitio.

## Tocarlo

- **Desde un Drum sequencer:** cada una de sus voces toca el pad de su nota. Su **Gate** no hace nada en
  este kit: cada golpe suena hasta el final.
- **Desde las teclas, MIDI o el piano roll:** los pads están en las teclas de batería habituales (el bombo en C1),
  y todas las superficies los nombran (Kick, Snare… o el nombre del tipo cuando cambias el de un pad). Una tecla
  sin pad no toca nada.

## Pruébalo

- **Un ritmo sin preparar nada.** Pon un Drum sequencer delante y dibuja un bombo en 1 y 3, una caja en 2 y 4 e hi-hats cerrados en las corcheas: cada voz ya toca su pad.
- **Un bombo más grave y más largo.** Selecciona el bombo: Tune **−4 st**, Decay **×2**, Snap un poco arriba para el clic.
- **Abrir y cerrar los hi-hats con un solo movimiento.** Mapea el **Decay** del hi-hat cerrado a un eje: corto en reposo, resonando cuando el eje se aleja del reposo.
- **Un kit más seco para un ritmo rápido.** El Decay del kit al **60 %**: todos los pads suenan más cortos y conservan su carácter.
- **Un barrido para un fill.** Arrastra hacia arriba la tira **High-pass** de la pantalla durante un fill y suelta con **Mayús** pulsada: el kit adelgaza y vuelve en el primer tiempo.

## Mapeo

En el modo **Mapear** del Studio, todas las perillas pueden seguir a un <Term id="axis">eje</Term>. Para empezar:

- el **Decay** del kit: de un kit seco a uno amplio
- el **High-pass** del kit: el kit entero adelgaza a medida que se mueve el eje
- el **Decay** de los hi-hats: para abrirlos

El tipo de un pad y su grupo de choke son elecciones, nunca van en un eje.

## En una sala

Todos en una <Term id="room">sala</Term> oyen los mismos pads en los mismos pasos y el mismo sonido; solo el ruido (el
siseo de una caja o de un hi-hat) puede variar un poco.
