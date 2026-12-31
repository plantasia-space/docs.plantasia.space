---
title: Pitched percussion
sidebar_position: 5
sidebar_custom_props:
  icon: Bell
---

**Pitched percussion** es una baqueta que golpea un cuerpo: líneas de marimba y vibráfono, patrones de glockenspiel y
kalimba, campanas tubulares y drones de cuenco, todo tocado desde las teclas. Es un instrumento de notas:
toca las notas que le llegan, de las teclas, de MIDI, del piano roll o del Arpeggiator.

Cada nota es **una baqueta que golpea un cuerpo**: el cuerpo resuena con sus propios armónicos, como lo hace una lámina o una
campana de verdad (no están afinados entre sí, y por eso una campana suena a campana). A su lado, un
segundo sonido de campana, cristalino, se puede mezclar con una sola perilla.

<TryModule module="pitchedPercussion" source="piano">
<ModulePicture
  src="/img/orbiters/instruments/pitched-percussion.jpg"
  wide
  alt="Pitched percussion en la Marimba: la pantalla Struck a la izquierda, después Body, Mallet y FM, con Amp, Matrix y Voice plegados."
  dots={[[1, 52.1, 14.7], [2, 33.8, 58.3], [3, 40.3, 58.3], [4, 46.8, 58.3], [5, 53.2, 58.3], [6, 60.5, 57.1], [7, 67.9, 57.1], [8, 74.3, 57.1], [9, 80.8, 57.1], [10, 87.3, 57.1], [11, 92.4, 32], [12, 95.4, 32], [13, 98.4, 32], [14, 15, 54.3]]}
/>
</TryModule>

Con los valores de entrada es el sonido golpeado más sencillo: una marimba con su duración natural, golpeada en el
centro con una baqueta media, sin FM.

## El cuerpo

<Dot>1</Dot>El menú **Body**, en la fila del título del grupo, elige lo que golpea la baqueta:

| Body | Qué es |
|---|---|
| **Marimba** | Una lámina de madera afinada sobre su tubo resonador: cálida, corta. |
| **Vibraphone** | Una lámina de aluminio afinada: larga y brillante. Pon un **Tremolo** detrás para el motor del vibráfono. |
| **Glockenspiel** | Una pequeña lámina de acero: aguda, como una campana, resonante. |
| **Kalimba** | La lengüeta metálica de un piano de pulgar, punteada. |
| **Tubular bells** | Campanas de orquesta: oyes el *tono del golpe* en la tecla, con dos zumbidos graves por debajo. |
| **Bowl** | Un cuenco tibetano: una resonancia muy larga que brilla despacio. |

Un cuerpo nuevo entra **a partir del siguiente golpe**: una nota que ya suena conserva el cuerpo en el que se
golpeó, así que cambiar el cuerpo nunca hace saltar una nota que suena.

| Control | Qué hace |
|---|---|
| <Dot>2</Dot>**Ring** | Cuánto resuena el cuerpo, respecto a su duración natural (100 %). Menos es un golpe apagado; hasta 400 %, una cola larga. |
| <Dot>3</Dot>**Position** | Dónde cae el golpe: 0 % es el centro (sobre todo la fundamental), 100 % el borde (más armónicos, más hueco). |
| <Dot>4</Dot>**Stretch** | Mueve todos los armónicos hacia la tecla (−, más redondo, más cerca de un tono puro) o los aleja (+, más metálico). |
| <Dot>5</Dot>**Damping** | Cuánto más rápido mueren los armónicos que la fundamental. 50 % es el cuerpo tal cual; al 100 % solo queda sonando la fundamental, al 0 % todos los armónicos duran lo mismo que ella. |

Ring, Stretch y Damping actúan sobre las notas que ya suenan, así que quedan bien en un <Term id="axis">eje</Term>. Las notas más agudas
resuenan menos, como en un instrumento real (la mitad de tiempo dos octavas más arriba).

## La baqueta

| Control | Qué hace |
|---|---|
| <Dot>6</Dot>**Hardness** | Lo dura que es la baqueta: de lana (blanda, redonda, solo los armónicos graves) a latón (dura, brillante, todos los armónicos). La fundamental suena igual de fuerte en los dos casos. |

Un golpe más fuerte también puede ser más brillante, como en una lámina real: eso es **Vel › Hardness** en la
[Matrix](#amp-matrix-and-voice). En 0, la velocity mueve solo el nivel.

## FM

Un par FM junto al cuerpo: una senoidal que dobla a otra, la manera clásica de hacer una campana. Suena tanto
como la fundamental del cuerpo, así que Ring y Damping actúan sobre los dos a la vez.

| Control | Qué hace |
|---|---|
| <Dot>7</Dot>**Mix** | Del cuerpo a la FM, con la misma intensidad en todo el recorrido. En 0 suena solo el cuerpo. |
| <Dot>8</Dot>**Ratio** | El tono de la segunda senoidal de la campana respecto a la primera. Los números enteros suenan afinados; las marcas del borde son las campanas clásicas: **1.40**, **2.00**, **3.50** y **7.11**. |
| <Dot>9</Dot>**Index** | Lo brillante que es el golpe de FM. |
| <Dot>10</Dot>**Sweep** | Lo rápido que cae ese brillo tras el golpe: corto es un choque metálico que se calma en un tono puro, largo sigue brillante. |

## Amp, Matrix y Voice {#amp-matrix-and-voice}

Estos tres grupos empiezan plegados; ábrelos desde su columna.

- <Dot>11</Dot>**Amp**: la envolvente por la que pasa cada nota, dibujada encima de sus perillas: **Attack**, **Decay**,
  **Sustain**, **Release**, después **Velocity** (cuánto mueve la velocity de una nota su nivel) y **Level**.
  Con los valores de entrada el golpe es el de la baqueta y la envolvente no añade nada.
  **Release es lo que pasa al soltar una tecla**: el cuerpo sigue sonando ese tiempo y después se apaga. Es de 4 s de
  entrada, así que hasta una nota corta suena entera; bájalo para un apagador, como un vibráfono sin el pedal.
  Attack, Decay y Release se pueden curvar: mira [Envolventes](/docs/orbiters/instruments#envelopes).
- <Dot>12</Dot>**Matrix**: la [Matrix](/docs/orbiters/instruments#the-matrix) que comparten todos los instrumentos de notas, aquí solo con la pestaña **MIDI** (no hay LFO
  ni envolvente libre que conectar). Se abre con **Pitch** (con el pitch bend, dos semitonos),
  **Hardness** y **Vibrato** (el de la rueda de modulación); **Level**, **Index**, **Position**, **Damping** y
  **Mix** aparecen al girar su perilla. Rand › Position hace que cada golpe caiga en un sitio un poco
  distinto, como los de un músico.
- <Dot>13</Dot>**Voice**: **Voices** (cuántas notas pueden sonar a la vez, 1 … 16), **Mono** (una nota cada vez),
  **Legato** (con Mono, una nota tocada sobre otra retenida reafina el cuerpo que suena sin un nuevo golpe,
  como se dobla un cuenco) y **Glide** (cuánto tarda ese deslizamiento).

## La pantalla

<Dot>14</Dot>La pantalla, **Struck**, dibuja el cuerpo mismo: una lámina en sus cuerdas (con su tubo debajo en la marimba y
el vibráfono), las lengüetas de la kalimba, las campanas tubulares en dos filas como las teclas de un piano, o el cuenco sobre una
palma abierta. Los controles dibujan sobre él:

- **Position** es dónde cae la baqueta; **Hardness**, el tamaño de su cabeza (grande es blanda); **Vel › Hardness**,
  dos anillos discontinuos alrededor de la cabeza: su tamaño en el golpe más suave y en el más fuerte.
- **Stretch** es el arco cortado bajo una lámina, la punta de las lengüetas, el grosor de los tubos o la profundidad del cuenco;
  **Damping**, el fieltro: almohadillas en las cuerdas, una tira bajo las lengüetas, la barra apagadora, los dedos sobre el cuenco.
- **Mix** dibuja anillos encima del cuerpo, uno por cada cuarto; **Ratio** pone su separación, **Index** su grosor.

Cuando suena una nota, la baqueta golpea y el cuerpo se ilumina. **Toca el cuerpo** para golpearlo (en C3),
a través de la cadena.

### Las esquinas y la cruz

- **Ring** es el número de arriba a la izquierda (muestra el tiempo de resonancia del cuerpo, en segundos): arrástralo hacia arriba o
  hacia abajo.
- **Level** es el medidor de abajo a la izquierda: arrástralo hacia arriba o hacia abajo.
- **Body** (arriba a la derecha) es una fila de puntos: toca para pasar al cuerpo siguiente.
- **Stretch** es la escalera de abajo a la derecha: arrástrala hacia arriba o hacia abajo.
- La cruz sobre el cuerpo mueve dónde cae la baqueta, **Position** (a los lados), y lo dura que
  es, **Hardness** (arriba o abajo). Los triángulos de los bordes mueven solo una de las dos.

Haz doble clic en un número para devolverlo a su valor de entrada.

## Puntos de partida

| Sonido | Ajustes |
|---|---|
| **Marimba** | los valores de entrada |
| **Vibráfono** | Vibraphone, Hardness 35 %, Release 1.50 s, y un **Tremolo** detrás |
| **Glock** | Glockenspiel, Hardness 85 % |
| **Kalimba** | Kalimba, Position 30 %, Ring 70 % |
| **Campana tubular** | Tubular bells, Mix 40 %, Ratio 3.50, Index 4.00, Sweep 900 ms |
| **Cristal** | Bowl, Stretch +20 %, Mix 30 %, Ratio 7.11 |

## Pruébalo

- **Una línea de marimba.** Los valores de entrada, tocados desde un Arpeggiator: notas cortas y cálidas.
- **Un vibráfono con motor.** Pon los ajustes de la fila **Vibráfono** de arriba: el [Tremolo](/docs/orbiters/audio-effects/tremolo) de detrás, a 5 Hz, es el motor.
- **Más duro cuanto más te mueves.** Mapea **Hardness** a un eje: una baqueta de fieltro en reposo, una dura cuando el eje se aleja del reposo.

## Mapeo

En el modo **Mapear** del Studio, todos los controles con número pueden seguir a un <Term id="axis">eje</Term>. Dos parejas para empezar:

- **Ring** con Release: de apagado a resonante
- **Hardness** con **Position**: de una baqueta blanda a una dura

Los botones pueden cambiar **Mono** y **Legato**. El cuerpo en sí nunca va en un eje.

## En una sala

Todos en una <Term id="room">sala</Term> oyen las mismas notas y el mismo sonido.
