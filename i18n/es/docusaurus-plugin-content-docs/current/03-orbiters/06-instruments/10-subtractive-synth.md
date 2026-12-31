---
title: Subtractive synth
sidebar_position: 10
sidebar_custom_props:
  icon: Wheat
---

El **Subtractive synth** es el sinte más sencillo y el más rápido para llegar a un sonido: un oscilador, un
sub y ruido, hacia un filtro pasa-bajos y un amp, cada uno con su propia envolvente. Bajos, leads, pads y
punteos empiezan todos aquí. Es un instrumento de notas: toca las notas que le llegan, de las teclas, de MIDI, del piano roll o de un
secuenciador.

<TryModule module="subtractive" set="wave:30,sub:40,cutoff:1200,resonance:35,envAmount:2.5,fSustain:20">
<ModulePicture
  src="/img/orbiters/instruments/subtractive-synth.jpg"
  wide
  alt="El Subtractive synth puesto como un bajo punteado: la pantalla Sheaf, después Oscillator (Wave, Sub, Noise), Filter con su envolvente, Amp con su envolvente, y LFO, Matrix y Voice plegados."
  dots={[[1, 4.6, 71.6], [2, 12.6, 71.6], [3, 20.6, 71.6], [4, 31.4, 84.9], [5, 41.1, 84.9], [6, 50.8, 84.9], [7, 42.5, 47], [8, 86.5, 47], [9, 67.5, 84.9], [10, 78.3, 84.9], [11, 90.7, 58], [12, 94.4, 70], [13, 98, 58], [14, 50, 12.6]]}
/>
</TryModule>

## Cómo hace un sonido

El oscilador hace una onda brillante y llena. El **filtro** le quita la parte de arriba, más o menos, y
esa es la parte "sustractiva": el sonido toma forma por lo que se le quita. Dos envolventes mueven cosas durante
la vida de una nota: una abre y cierra el filtro, la otra el nivel.

## Oscillator

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Wave** | La forma del oscilador: una **sierra** en 0 %, brillante y llena; una **cuadrada** en 50 %, hueca; un **pulso** estrecho en 100 %, fino y nasal; y todas las formas intermedias. |
| <Dot>2</Dot>**Sub** | Una cuadrada una octava por debajo, para dar peso. |
| <Dot>3</Dot>**Noise** | Ruido blanco, que pasa por el filtro y las envolventes con el oscilador: aire en un pad, el siseo de una caja. |

## Filter

Un pasa-bajos de 24 dB.

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**Cutoff** | Dónde empieza a quitar el filtro, 20 Hz … 20 kHz. Abierto del todo en 20 kHz, como carga. |
| <Dot>5</Dot>**Resonance** | Un pico en el corte. Cerca del 100 % el filtro canta solo. |
| <Dot>6</Dot>**Envelope** | Cuánto mueve la envolvente del filtro el corte, −5 … +5 octavas. Por encima de 0 cada nota abre el filtro y vuelve a cerrarse: un punteo. Por debajo de 0 primero se cierra. |

<Dot>7</Dot>**La envolvente del filtro** está dibujada encima de las perillas: **Attack** (la subida), **Decay** (la caída
hasta el sustain), **Sustain** (dónde se mantiene mientras la nota está pulsada) y **Release** (la caída cuando
acaba la nota). Arrastra un punto, o escribe un valor debajo.

## Amp

<Dot>8</Dot>La envolvente del nivel, dibujada igual: **Attack**, **Decay**, **Sustain** y
**Release**. Después <Dot>9</Dot>**Velocity** (cuánto mueve la velocity de una nota su nivel; en 0 todas suenan
al máximo) y <Dot>10</Dot>**Level**.

Attack, Decay y Release de las dos envolventes se pueden curvar: mira [Envolventes](/docs/orbiters/instruments#envelopes).

## LFO, Matrix, Voice

Tres grupos empiezan plegados; abre uno desde su columna.

- <Dot>11</Dot>**LFO**: una onda lenta para un vibrato, un wah o un pulso que se mueve: uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module). El menú
  elige cuál (el X de la dimensión al cargar) y el hexágono lo enciende y lo apaga. **Rate in** (Hz,
  Beats o un valor del Mundo), **Rate**, **Shape** (senoidal, triangular, rampa ascendente, cuadrada, rampa descendente o
  aleatoria) y **Depth** son de ese LFO, compartidos con todo lo demás que lo lea. **Amount** es cuánto de
  él pasa a todo lo que mueve.
- <Dot>12</Dot>**Matrix**: la [Matrix](/docs/orbiters/instruments#the-matrix) que comparten todos los instrumentos
  de notas. Aquí el LFO, la velocity, la tecla, el pitch bend, la presión, la rueda de modulación y un valor al azar por
  nota pueden mover cada uno **Pitch**, **Wave**, **Cutoff**, **Resonance**, **Sub**, **Noise**, **Level** y
  **Vibrato**; la rueda, el bend y la presión también pueden hacer entrar al **LFO**.
- <Dot>13</Dot>**Voice**: **Mono** (una nota cada vez: una nota nueva toma el relevo, y al soltarla vuelve
  la que sigue mantenida), **Legato** (con Mono, una nota tocada sobre otra retenida se desliza hasta ella sin un nuevo
  ataque, durante **Glide**) y **Voices**, cuántas notas suenan a la vez (6 al cargar, hasta 16).

## La pantalla

<Dot>14</Dot>**Sheaf.** Doce líneas cruzan la pantalla, los graves a la izquierda y los agudos a la derecha,
atadas donde está el corte.

- **Las líneas** son el sonido: lisas para una sierra, escalonadas hacia el pulso, granuladas con Noise.
- **La atadura** es el Cutoff: a su izquierda las líneas brillan (lo que pasa), a su derecha se apagan
  (lo que quita el filtro). Resonance aprieta más el nudo.
- **El bulto** es la envolvente Amp: una nota hincha el haz desde el centro.

### Las esquinas y la cruz

Los cuatro rótulos de encima y de debajo de las líneas son controles: **Wave** y **Envelope** (cuánto mueve la
envolvente del filtro el corte) arriba, **Release** y **Level** abajo. Arrastra uno hacia arriba o hacia abajo; la
barra fina de debajo de cada uno muestra dónde está, y un doble clic lo devuelve a su valor de entrada.

Una cruz sobre las líneas mueve el filtro: arrástrala **a los lados** para **Cutoff** y **arriba o abajo**
para **Resonance**, y la atadura la sigue. Los triángulos de los bordes mueven solo uno de los dos.

## Puntos de partida

Pon estos ajustes a partir de los valores de entrada para oír lo que puede hacer el instrumento:

| Sonido | Oscilador | Filtro | Amp y voz |
|---|---|---|---|
| **Bajo punteado** | Wave 30 %, Sub 40 % | Cutoff 1.2 kHz, Resonance 35 %, Envelope +2.5 oct, Sustain 20 % | los valores de entrada |
| **Pad suave** | Wave 0 %, Noise 10 % | Cutoff 2 kHz | Attack 600 ms, Release 1.5 s |
| **Lead hueco** | Wave 50 % | Cutoff 4 kHz, Resonance 20 % | Mono y Legato, Glide 60 ms |
| **Pulso que se mueve** | Wave 70 % | abierto | Matrix: LFO › Wave 40 % |

## Pruébalo

- **Toca el filtro.** Pon la fila **Bajo punteado**, un Step sequencer delante, y mapea **Cutoff** a un eje: la línea se abre y se cierra a medida que se mueve el eje.
- **Un pad desde cero.** Con los valores de entrada, Attack **600 ms** y Release **1.5 s** en Amp, Cutoff **2 kHz**: mantén un acorde.
- **Vibrato con la rueda de modulación.** Sube la rueda en una nota larga: Mod › Vibrato ya está puesto en la Matrix. Sube esa celda para un vibrato más profundo, o ponla a 0 para dejar la rueda libre para otra cosa.

## Mapeo

En el modo **Mapear** del Studio, todas las perillas pueden seguir a un <Term id="axis">eje</Term>, y Mono, Legato y
el encendido del LFO a un botón: mira [Editar](/docs/orbiters/edit). Cutoff, Wave y el Envelope del filtro son
los primeros que conviene probar.

## En una sala

Todos los jugadores de una <Term id="room">sala</Term> oyen las mismas notas con el mismo sonido. Su LFO es el del Orbitador, en la misma fase para todos;
el pitch bend, la presión y la rueda de modulación son solo tuyos.
