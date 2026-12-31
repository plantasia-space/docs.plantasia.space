---
title: Axis notes
sidebar_position: 1.7
sidebar_custom_props:
  icon: Move3d
---

**Axis notes** toca melodías a partir del movimiento. Su entrada **Pitch** sube y baja por un rango de la
escala del Orbitador, y cada vez que cae en una nota nueva, esa nota suena en el paso siguiente del ritmo.
Quédate quieto y calla. **Velocity** y **Length** deciden con cuánta fuerza y cuánto tiempo suena la nota
siguiente.

No sabe nada de sensores: sus tres entradas son perillas, así que cualquier <Term id="axis">eje</Term> puede
moverlas, y a través de los ejes, el movimiento de tu teléfono, una mano en el escenario, un LFO o MIDI. Mapea **X** a
Pitch, **Y** a Velocity y **Z** a Length, y al inclinar el teléfono suena una línea.

Es un **generador**: va el primero de la cadena de un Orbitador, antes de los efectos MIDI y del instrumento, y una
dimensión tiene como máximo uno. Toca mientras el transporte está en marcha.

<TryModule module="axisNotes,subtractive" set="pitch:62,voice2:on">
<ModulePicture
  src="/img/orbiters/midi-effects/axis-notes.jpg"
  alt="Axis notes con dos voces: sus columnas de teclado en la pantalla, después las perillas de Play (Pitch, Velocity, Length, Rate), las pestañas de Ranges con las filas Notes, Velocity y Length de la voz 1, y las secciones Random y Expression plegadas."
  dots={[[1, 20.5, 54.3], [2, 46.5, 57.1], [3, 67.3, 57.1], [4, 72.7, 14.7], [5, 85.1, 30.4], [6, 95.5, 54.3], [7, 98.5, 54.3]]}
/>
</TryModule>

## Play

| Control | Qué hace |
|---|---|
| <Dot>2</Dot>**Pitch** | En qué punto del rango de cada voz está la nota. Al llegar a una nota nueva, esa nota suena en el paso siguiente. |
| **Velocity** | Con cuánta fuerza suena la nota siguiente, dentro del rango de velocidad de cada voz. Moverla sola no toca nada. |
| **Length** | Cuánto dura la nota siguiente, dentro del rango de duración de cada voz. Moverla sola no toca nada. |
| <Dot>3</Dot>**Rate** | La cuadrícula en la que caen las notas: una figura del tempo del Orbitador, normal, con puntillo o de tresillo. **1/16** al cargar. O [los golpes de otra dimensión](./14-another-dimension.md): las notas caen en ellos. |
| **Repeat on hits** | Mientras lo marcan los golpes de otra dimensión. **Encendido** al cargar: cada golpe toca la nota en la que está Pitch, se mueva o no. **Apagado**: solo suena al llegar a una nota nueva. |

El primer paso después de pulsar reproducir toca la nota a la que apunta la entrada, así que el comienzo se oye siempre.

## Ranges

<Dot>4</Dot>Hasta **tres voces**, una pestaña para cada una. La voz 1 suena siempre; enciende **Voice 2** y **Voice 3**
con el interruptor de su pestaña. Todas las voces tocan a partir de las mismas tres entradas, cada una con sus propios
rangos, así que un gesto mueve un acorde pequeño o líneas paralelas: un bajo bajo un lead, por ejemplo.

<Dot>5</Dot>Cada voz tiene tres filas, y las tres se leen igual, **Low** a la izquierda, **High** a la derecha:

| Fila | Low … High |
|---|---|
| **Notes** | Las notas que tocan Pitch al 0 % y al 100 %. Entre medias suenan solo las notas de la escala del Orbitador, repartidas por igual en la entrada. Pon High por debajo de Low y el rango va hacia abajo. |
| **Velocity** | La velocidad con Velocity al 0 % y al 100 %. |
| **Length** | Cuántos pasos dura una nota con Length al 0 % y al 100 %, de 1/4 a 16 pasos. Una nota también acaba cuando su voz toca la siguiente. |

Arrastra las flechas, escribe en las casillas, o arrastra la barra entre ellas para mover un rango sin cambiar su anchura. La
marca verde de cada fila muestra dónde cae la entrada ahora; en Notes dice qué nota toca la voz.

**Follow** mantiene las notas en la tonalidad y la escala del Orbitador; apágalo para elegir una fundamental y una escala
propias.

## Random

<Dot>6</Dot>Carga plegado y apagado; apagado no consume nada. Ábrelo y enciéndelo:

| Control | Qué hace |
|---|---|
| **Chance** | La parte de las notas que suena. |
| **Velocity ±** | Mueve la velocidad de cada nota arriba o abajo hasta esta cantidad. |
| **Length ±** | Hace cada nota más larga o más corta hasta esta proporción. |

El sorteo es el mismo para todos en una <Term id="room">sala</Term>.

## Expression

<Dot>7</Dot>Carga plegado y apagado. Encendido, toca la expresión propia del instrumento:

| Control | Qué hace |
|---|---|
| **Mod wheel** | La rueda de modulación del instrumento, como la mueve la rueda de las teclas. |
| **Pressure** | La presión del instrumento (aftertouch), en los que la leen. |
| **Slide** | Entre dos notas, cada nota mantenida se desliza con la entrada Pitch, como un theremín, y cae en la nota siguiente en el paso siguiente. **Slide amount** es cuánto puede deslizarse, hasta 2 semitonos. |

Mapea cualquier eje a Mod wheel o Pressure con su propio rango. Un eje puede mover Velocity y la rueda de modulación
a la vez.

## La pantalla

<Dot>1</Dot>**Columnas.** Una columna de teclado por voz, cada una donde están sus notas, con las
notas de su rango como peldaños (los de la fundamental, de lado a lado). La nota que toca una voz está iluminada, y brilla más un momento cuando
suena.

- **Toca una columna** para elegir la voz que editas; la pestaña de Ranges la sigue.
- **Las dos líneas** que cruzan la pantalla son las notas Low y High de la voz elegida: arrástralas arriba y abajo.
- **El punto** en el centro de su columna mueve el rango entero, sin cambiar su anchura.
- **Las esquinas** son su rango de velocidad (arriba) y su rango de duración (abajo): arrastra un rótulo hacia arriba o hacia abajo.

## Pruébalo

- **Un theremín.** Una voz, **Expression** encendido, **Slide** encendido. Mapea un eje a Pitch y muévelo despacio.
- **Bajo y lead.** **Voice 2** encendida con Notes **C1 … C3**: cada gesto mueve las dos líneas.
- **Manos sueltas.** **Random** encendido, Chance **70 %**, Velocity **±12**: el mismo movimiento nunca suena igual dos veces.
- **Notas largas.** Rate **1/4**, Length **4 … 16** pasos: los movimientos lentos se convierten en pads.

## Mapeo

Los ejes pueden mover **Pitch**, **Velocity**, **Length**, los extremos de los rangos de cada voz, las perillas de Random,
**Mod wheel**, **Pressure** y **Slide amount**. Los botones pueden encender **Voice 2**, **Voice 3**, **Follow**,
**Expression** y **Slide**. El interruptor de Random no puede ir en un botón: encenderlo reconstruye el sonido.

## En una sala

Todos los jugadores de una sala tocan las mismas notas: se calculan en el lado de cada jugador a partir de los ejes,
que la sala ya comparte. Un jugador al que un movimiento le llega un momento tarde puede tocar la misma nota un
paso después.
