---
title: Analog drum synth
sidebar_position: 8
sidebar_custom_props:
  icon: AudioLines
---

El **Analog drum synth** es una caja de ritmos en la tradición analógica: dieciséis pads, y cada pad es un
pequeño sintetizador propio. Los bombos son senoidales que caen, las cajas son tono y ruido, los hi-hats y los platos son
ondas cuadradas que chocan, los toms y los bloques resuenan a través de un filtro resonante. Nada está grabado, y como
todos los pads están hechos con la misma voz, cualquier pad puede ser cualquier tambor.

Es un instrumento de notas, y normalmente lo toca un **Drum sequencer**. Cada pad está en la tecla que toca la voz de ese secuenciador, así que un
secuenciador nuevo delante toca el kit sin preparar nada.

## El panel

<ModulePicture
  src="/img/orbiters/instruments/analog-drum-synth.jpg"
  wide
  alt="El Analog drum synth con el bombo seleccionado y la pestaña Sound abierta: la pantalla del kit con sus dieciséis anillos entre Tune y Decay a la izquierda y Tone y Drive a la derecha, las pestañas Kit y Sound, después Osc, Noise · pitch, Filter y Amp, con Choke al final."
  dots={[[1, 15.4, 52], [2, 31.8, 14.3], [3, 35.3, 14.3], [4, 31.5, 23.5], [5, 48.3, 23.5], [6, 58, 23.5], [7, 79.6, 23.5], [8, 93.9, 81]]}
/>

El panel tiene dos partes: la <Dot>1</Dot>**pantalla del kit** a la izquierda, y un bloque con dos pestañas,
<Dot>2</Dot>**Kit** y <Dot>3</Dot>**Sound**.

En la pantalla cada pad es un **anillo dibujado con su propio sonido**: la forma de su onda, hecha con sus
osciladores, su ruido y su tono, con los controles del kit ya incluidos. Un bombo es una onda lenta y lisa, los hi-hats
son rápidos y metálicos, unas palmas son todo ruido. Sube el Tune del kit y más ondas recorren todos los
anillos; baja Tone y los bordes se alisan.

- **Toca** un pad para oírlo y seleccionarlo: la pestaña **Sound** muestra entonces los controles de ese pad.
- **Silenciar un pad:** haz **clic con Mayús** en él (en una pantalla táctil, **mantenlo pulsado**). Se queda discontinuo y
  en silencio cuando el ritmo le llega; hazlo otra vez para recuperarlo.
- Un pad **se ilumina** mientras resuena, y se apaga con su propio sonido: un crash brilla un rato, un hi-hat
  cerrado parpadea.
- El pad seleccionado tiene un contorno. Qué pad está seleccionado es solo lo que estás editando: no se guarda
  y los demás jugadores de una sala no lo ven.

### Las esquinas

Las esquinas de la pantalla son los cuatro controles del kit que mejor se tocan en directo: **Tune** (el número, arriba a la izquierda),
**Decay** (el medidor, abajo a la izquierda), **Tone** y **Drive** (las tiras de la derecha). Arrastra uno hacia arriba o
hacia abajo: **se queda** donde lo sueltas. Un doble clic lo devuelve a su valor de entrada.

**Tone** y **Drive** también se pueden tocar **por un momento**: mantén **Mayús** al soltar y la tira
se desliza de vuelta a donde estaba. En una pantalla táctil, **toca la tira y arrástrala** enseguida: vuelve
a su sitio cuando la sueltas.

## Poner nombre a los pads

Cada pad tiene un **nombre**, y el nombre es tuyo: selecciona el pad, haz **doble clic** en su nombre debajo de
la pantalla (en una pantalla táctil, **mantén pulsado** el nombre) y escribe. **Intro** guarda el nombre nuevo, **Esc** lo deja como estaba. Un nombre tiene hasta 12
caracteres; bórralo y el pad vuelve a su nombre de entrada.

El nombre va adonde se nombra la tecla del pad: las voces del Drum sequencer, las filas del piano roll, las
teclas. Las etiquetas cortas usan sus seis primeros caracteres.

## Kit

Lo que mueve **todos los pads a la vez**. Cada control es un desplazamiento en su propia unidad, así que un pad puesto lejos de los
demás conserva su distancia: baja el Tone del kit y todos los pads se oscurecen lo mismo.

| Control | Qué hace |
|---|---|
| **Tune** | El tono de todos los pads, en semitonos. |
| **Tone** | El corte del filtro de todos los pads, en octavas: más oscuro hacia abajo, más brillante hacia arriba. |
| **Decay** | Los decays de todos los pads (el sonido, su caída de tono y su barrido de filtro), como factor: por debajo de 100 % más seco, por encima más amplio. |
| **Drive** | Más limpio hacia abajo, más sucio hacia arriba, en todos los pads. |
| **Resonance** | Picos más afilados en todos los pads. |
| **Audio mod** | Más limpio hacia abajo, más metálico hacia arriba, en todos los pads. |
| **High-pass** | El pasa-altos de todos los pads, en octavas: hacia arriba adelgaza el kit entero. |
| **Attack** | El attack de todos los pads, como factor: más afilado hacia abajo, más suave hacia arriba. |
| **Velocity** | Cuánto cambia el nivel de un golpe según su velocity. Al 0 % todos los golpes suenan al máximo. |
| **Level** | El nivel de salida del kit. |
| **Voices** | Cuántos golpes pueden sonar a la vez, de 1 a 16 (6 de entrada), compartidos entre los dieciséis pads. |

Con sus valores de entrada (0, o 100 % para los factores) los controles del kit no cambian nada: cada pad suena como
lo pusiste.

## Sound

El sonido propio del pad seleccionado, en cuatro secciones, una junto a otra. La perilla grande que encabeza una sección es la
que más vas a girar.

### Osc

<Dot>4</Dot>Dos osciladores. La forma de cada uno **se transforma** de senoidal a triangular, a sierra y a cuadrada, y
se mezcla por el camino (la lectura dice "Triangle→saw").

| Control | Qué hace |
|---|---|
| **Tune** | El tono de Osc 1, en Hz: los tambores se afinan en Hz, un bombo está cerca de los 50 Hz. |
| **Osc 1**, **Osc 2** | La forma de cada oscilador. |
| **Interval** | Osc 2 respecto a Osc 1, en semitonos. Los intervalos raros (+6.4, +11.1) suenan a metal. |
| **1/2 mix** | Osc 1 a la izquierda, Osc 2 a la derecha. |

### Noise · pitch

<Dot>5</Dot>El ruido que acompaña a los osciladores, y el barrido de tono en el golpe.

| Control | Qué hace |
|---|---|
| **Noise** | Tono frente a ruido: solo los osciladores a la izquierda ("Tone"), solo ruido a la derecha. Las palmas y el shaker son puro ruido. |
| **Noise post** | Adónde va el ruido: todo por los filtros, o todo por fuera de ellos. El chasquido de una caja se salta el pasa-bajos. |
| **Pitch env** | Cuánto por encima (o por debajo) de su tono empieza un golpe, en semitonos, volviendo durante Pitch decay: el barrido del bombo. |
| **Pitch decay** | Cuánto tarda esa caída. |

### Filter

<Dot>6</Dot>Un pasa-bajos de 24 dB, y después un pasa-altos de 12 dB.

| Control | Qué hace |
|---|---|
| **Cutoff** | Dónde empieza a quitar el pasa-bajos. Abierto del todo en 20 kHz. |
| **Resonance** | Un pico en el corte. Cerca del 100 % el filtro resuena: un toque afinado para bloques y toms. |
| **Audio mod** | Osc 1 sacude el filtro tan rápido que se vuelve metálico: campanas, cencerros, platos. Funciona incluso con 1/2 mix todo en Osc 2. |
| **Filter env** | Cuánto abre (o cierra) el corte un golpe, en octavas. |
| **Filter decay** | Cuánto tarda el filtro en volver. |
| **High-pass** | Quita los graves. 10 Hz es lo más bajo. |

### Amp

<Dot>7</Dot>La envolvente, el nivel y el lugar del pad en el kit.

| Control | Qué hace |
|---|---|
| **Decay** | Cuánto tarda el golpe en apagarse. |
| **Attack** | Cuánto tarda el golpe en llegar al nivel completo. |
| **Hold** | Cuánto aguanta el pico antes del decay: pegada. |
| **Level** | El nivel del pad en el kit. |
| **Drive** | La salida del propio pad devuelta a su filtro: suciedad, y después aullido. |
| **Pan** | Dónde está el pad de izquierda a derecha. |
| <Dot>8</Dot>**Choke** | El grupo de choke del pad: toca para pasar por Off, 1, 2, 3, 4. |

## Pads one-shot y choke

Cada golpe es un **one-shot**: suena hasta el final, dure lo que dure la nota que lo golpeó. Un
pad golpeado otra vez mientras suena vuelve a empezar desde donde está, así que un redoble nunca hace clic.

Los pads del mismo **grupo de choke** se cortan entre sí: un golpe silencia cualquier otro pad de su grupo que
siga sonando. El kit de entrada pone el hi-hat cerrado y el abierto en el grupo 1, así que el cerrado corta al
abierto, como en una batería real.

Cuando todas las voces están ocupadas, la más antigua deja sitio al golpe nuevo. Un golpe conserva su voz todo el
tiempo que suena, así que el ritmo de alrededor no recorta la cola de un crash.

## Tocarlo

- **Desde un Drum sequencer:** cada voz toca el pad de su **Note**, así que mover la Note de una voz la lleva
  a otro pad. El **Gate** del secuenciador no hace nada en este kit: cada golpe suena hasta el final.
- **Desde las teclas, MIDI o el piano roll:** los pads están en las teclas de batería habituales (el bombo en C1),
  con los nombres que les pusiste. Una tecla sin pad no toca nada. La lista de teclas está al
  [final de la página](#the-pads-keys).

## En el monitor de juego

Pon el Panel del Analog drum synth en **Pantalla** (el paso Visuales del Studio) y el monitor de juego
muestra el kit en su lugar: los dieciséis pads por su nombre, cada uno iluminándose al golpearlo y apagándose a medida
que deja de sonar.

## Pruébalo

- **Un ritmo sin preparar nada.** Pon un Drum sequencer delante y enciende unos pasos: cada voz ya toca su pad.
- **Un bombo más largo y más grave.** Toca el bombo, abre **Sound**: Tune abajo hasta **45 Hz**, el **Decay** de Amp arriba, **Pitch decay** un poco arriba para un barrido más largo.
- **Una campana metálica a partir de un tom.** Toca un tom: **Audio mod** arriba hasta la mitad más o menos, Resonance **80 %**, Interval **+6.4 st**.
- **El kit entero, más oscuro y más seco.** En **Kit**: Tone **−1 oct**, Decay **70 %**. Todos los pads se mueven lo mismo y conservan su carácter.

## Mapeo

En el modo **Mapear** del Studio, todas las perillas pueden seguir a un <Term id="axis">eje</Term>, las del kit y las de cada
pad. Algunas que se tocan bien:

- el **Decay** del kit, para ir de seco a amplio; su **Tone** (y Resonance), de oscuro a brillante; su
  **Drive**, de limpio a sucio
- el **Decay** y el **Pitch decay** de un bombo juntos, para su retumbo
- el **Decay** de los hi-hats, para abrirlos

Un mapeo nuevo empieza alrededor del valor del propio pad, así que con el eje en reposo el pad suena como lo pusiste. Los
nombres y los grupos de choke nunca van en un eje.

## En una sala

Todos en una <Term id="room">sala</Term> oyen los mismos pads en los mismos pasos y el mismo sonido; solo el ruido (el
siseo de una caja o de un hi-hat) puede variar un poco.

## Las teclas de los pads {#the-pads-keys}

| Pad | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 |
|---|---|---|---|---|---|---|---|---|
| **De entrada** | Kick | Snare | Rim | Clap | Closed hat | Open hat | Low tom | Mid tom |
| **Tecla** | C1 | D1 | C♯1 | D♯1 | F♯1 | A♯1 | A1 | B1 |

| Pad | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|---|
| **De entrada** | High tom | Ride | Crash | Shaker | Tambourine | Block | Soft snare | Splash |
| **Tecla** | D2 | D♯2 | C♯2 | A♯3 | F♯2 | E4 | E1 | G2 |
