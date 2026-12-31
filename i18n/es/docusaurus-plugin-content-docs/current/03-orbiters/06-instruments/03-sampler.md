---
title: Sampler
sidebar_position: 3
sidebar_custom_props:
  icon: AudioWaveform
---

El **Sampler** toca instrumentos reales grabados bajo las teclas: elige un piano, una marimba
o un pequeño kit de percusión y suena, afinado, por todo el teclado. Es un instrumento de notas: toca las notas que le llegan, de las teclas, de MIDI, del piano roll o de un
secuenciador.

<TryModule module="sampler" source="piano">
<ModulePicture
  src="/img/orbiters/instruments/sampler.jpg"
  wide
  alt="El Sampler tocando el piano de cola Kawai: la muestra y sus zonas en la pantalla, después Sample, Amp, y las columnas plegadas LFO, Matrix y Voice."
  dots={[[1, 8, 12.2], [2, 5.5, 75.6], [3, 15, 75.6], [4, 24.5, 75.6], [5, 34, 75.6], [6, 43.5, 75.6], [7, 5.6, 49.4], [8, 13.4, 49.4], [9, 67.8, 54.3], [10, 88.9, 62], [11, 93.3, 62], [12, 97.7, 62], [13, 50, 23.5]]}
/>
</TryModule>

## Elegir un instrumento

Un **instrumento** es un conjunto de grabaciones repartidas por las teclas (cada una es una **zona**); el Sampler
elige la adecuada para cada nota.

El nombre del instrumento está en la pantalla<Dot>1</Dot>, y en el Studio es el botón de la cabecera del módulo.
Pulsa ese botón para abrir la lista de
**bibliotecas** y sus instrumentos. Cada fila muestra qué es y cuánto ocupa.

Mientras tocas, la misma lista es la superficie propia del Sampler: abre el panel de reproducción y elige la pestaña
**Sampler** junto a **Piano roll**. El instrumento que suena lleva la marca; pulsa otro para cargarlo.
Lo que eliges ahí cambia el instrumento solo en esta sesión; en el Studio se guarda con el
Orbitador.

<ModulePicture
  src="/img/orbiters/instruments/sampler-surface.jpg"
  wide
  alt="El panel de reproducción en la pestaña Sampler, junto a Piano roll: la biblioteca VCSL abierta, con Kalimba, Kawai grand (marcado, en uso) y Marimba, cada uno con sus etiquetas, zonas y tamaño."
/>

Elige uno y se carga, y después entra en su lugar. El módulo conserva todos los valores que pusiste. Mientras carga, la
cabecera muestra una línea de progreso y la pantalla dice que el Sampler está en silencio hasta que esté listo. Si una carga
falla, la cabecera lo dice y te deja reintentar.

Los instrumentos se guardan con el Orbitador (por nombre, no como archivo) y se conservan en tu dispositivo tras la
primera carga, así que la próxima vez se abren al instante.

**La primera biblioteca, VCSL** (la Versilian Community Sample Library, de dominio público): Kawai grand,
Marimba, Kalimba, Tubular glockenspiel y un kit de percusión (cajón, caja, palmas, hi-hat cerrado).
Las teclas del kit llevan su nombre en todas las superficies que muestran notas (el piano roll, Teclas, las
voces de un Drum sequencer).

## Sample

En qué parte de cada zona suena una nota. Start, End y Loop start van en **% de cada zona**, así que una perilla
funciona igual en todas las zonas del instrumento.

| Control | Qué hace |
|---|---|
| <Dot>2</Dot>**Start** | Dónde empieza a leer una nota. Súbelo para saltarte el ataque y empezar en el cuerpo del sonido. Actúa a partir de la nota siguiente. |
| <Dot>3</Dot>**End** | Dónde se detiene la lectura, o da la vuelta con Loop encendido. Bájalo para notas más cortas y recortadas. |
| <Dot>4</Dot>**Loop start** | Adónde vuelve el loop, en % de Start … End. Solo con Loop encendido. |
| <Dot>5</Dot>**Transpose** | Mueve el tono de todas las zonas, en semitonos; las zonas se quedan en sus teclas. |
| <Dot>6</Dot>**Fine** | Afinación fina, en cents. |
| <Dot>7</Dot>**One-shot** | Cada nota suena hasta End hagas lo que hagas con la tecla: para baterías. Loop se ignora mientras está encendido. |
| <Dot>8</Dot>**Loop** | Cuando la lectura llega a End vuelve a Loop start (con un fundido corto, así que nunca hace clic), y sigue dando vueltas durante el release: pads y drones sostenidos a partir de muestras cortas. |

## Amp

<Dot>9</Dot>La envolvente por la que pasa cada nota, dibujada encima de sus perillas: **Attack**, **Decay**, **Sustain** y
**Release**, después **Velocity** (cuánto mueve la velocity de una nota su nivel; en 0 todas suenan
al máximo) y **Level**. Con los valores de entrada (1 ms de attack, sustain 100 %) la muestra suena como se grabó.
La velocity nunca cambia qué capa suena: un golpe fuerte siempre elige la grabación fuerte.

Attack, Decay y Release se pueden curvar: mira [Envolventes](/docs/orbiters/instruments#envelopes).

## LFO, Matrix, Voice

Estos tres grupos empiezan plegados; ábrelos desde su columna.

- <Dot>10</Dot>**LFO**: un [LFO](/docs/orbiters/instruments#lfo-and-voice) para todo el instrumento: uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module), que se elige en su pestaña.
- <Dot>11</Dot>**Matrix**: la [Matrix](/docs/orbiters/instruments#the-matrix) que comparten todos los instrumentos de notas. **Modulation** tiene la columna del LFO sobre
  **Pitch** (vibrato) y **Level** (trémolo). **MIDI** tiene **Pitch** (con el pitch bend, dos
  semitonos), **Level**, **Vibrato** (el de la rueda de modulación, además del del LFO) y **LFO**. Un crecimiento es
  **Mod › Level**: la rueda sube el nivel desde donde está la perilla Level.
- <Dot>12</Dot>**Voice**: el grupo [Voice](/docs/orbiters/instruments#lfo-and-voice) de siempre. Con Legato, una nota tocada sobre otra retenida mantiene
  la muestra sonando y solo dobla su tono.

El Sampler no tiene filtro: añade detrás un módulo **Filters** o **Multimode filter** para dar forma a
todas las voces a la vez.

## La pantalla

<Dot>13</Dot>La pantalla tiene dos partes.

- **Arriba, el último sonido que tocaste**, tan alto como suena. **Start** y **End** son tiradores que
  puedes arrastrar; con **Loop** encendido, una barra marca la parte que se repite.
- **Abajo, el instrumento entero**: un cuadradito por cada zona en su tono, con las octavas rotuladas (un kit
  nombra sus sonidos). Cada nota que suena lanza un hilo hacia arriba desde su cuadrado.
**Toca el cuadrado de una zona** para oírla: suena esa zona en su propio tono, a través de la cadena.

### Las esquinas

Los cuatro rótulos de encima y de debajo del dibujo son controles: **Transpose** y **Fine** arriba,
**Level** y **Loop** abajo. Arrastra uno hacia arriba o hacia abajo (Loop: tócalo para encenderlo o apagarlo); la barra fina de debajo de cada uno
muestra dónde está, y un doble clic devuelve un número a su valor de entrada.

Mientras se carga un instrumento nuevo, la pantalla muestra una línea fina de progreso y está en silencio hasta que esté
listo; los rótulos dicen cuánto falta, o por qué no se pudo cargar.

## Pruébalo

- **Un piano que crece.** Elige un piano y pon Attack a **400 ms** en Amp: cada nota entra poco a poco, y el piano se convierte en un pad.
- **Un comienzo que suena al revés.** Start **30 %**: las notas se saltan el ataque y empiezan en el cuerpo del sonido.
- **Una marimba sostenida.** Elige una marimba, **Loop** encendido, Loop start **60 %**, Release **1.5 s**: las notas retenidas suenan todo el tiempo que las mantengas.
- **Un kit que suena hasta el final.** Elige un kit de percusión y enciende **One-shot**: cada golpe suena entero, dure lo que dure la nota.

## Mapeo

En el modo **Mapear** del Studio, un <Term id="axis">eje</Term> puede mover cualquier número. Dos para empezar:

- **Start**: del ataque al cuerpo del sonido
- **End** con **Release**: de un golpe seco a uno que resuena

Los botones pueden cambiar **One-shot**, **Loop**, el **LFO** (encendido y apagado), **Mono** y **Legato**. El instrumento en sí
nunca va en un eje: lo lleva un preset.

## En una sala

Todos en una <Term id="room">sala</Term> oyen las mismas notas y el mismo sonido. Un jugador cuyo dispositivo aún está cargando
el instrumento no oye nada de él hasta que esté listo; la sala no espera.

Quien tiene el Orbitador puede elegir otro instrumento en la pestaña **Sampler** mientras la sala
suena, y cada jugador lo oye cuando su dispositivo lo ha cargado. Quienes entran después reciben el
instrumento en uso.
