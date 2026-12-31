---
title: Wavetable synth
sidebar_position: 9
sidebar_custom_props:
  icon: AudioWaveform
---

El **Wavetable synth** es el sinte pensado para el movimiento: un timbre que viaja mientras la nota
suena. Pads que respiran, bajos que se abren gruñendo, leads que hablan, teclas de cristal. Es un instrumento de notas: toca las notas que le llegan, de las teclas, de MIDI, del piano roll o de un
secuenciador.

Carga como el sonido más sencillo que hay, una senoidal pura en la tecla: Osc 2 y el sub están apagados, el
filtro está abierto y nada de la matriz mueve nada. Todo lo demás lo haces entrar tú.

<TryModule module="wavetable" set="osc2On:on,table1:vowels,table2:choir,pos2:40,detune2:7,gain2:70,cutoff:6000,m_lfo1_pos1:60,bank:l1.rate-in:beats,bank:l1.beats:3,attack:600" source="chords">
<ModulePicture
  src="/img/orbiters/instruments/wavetable-synth.jpg"
  wide
  alt="El Wavetable synth puesto como un pad de vocales: Rings en la pantalla, Osc 1 en Vowels y Osc 2 en Choir con sus filas de números, el filtro pasa-bajos a 6 kHz, la envolvente Amp, y las columnas plegadas Matrix y Voice."
  dots={[[1, 31.5, 14.7], [2, 43.5, 23.1], [3, 23.8, 50.4], [4, 24.3, 82.1], [5, 51.6, 14.7], [6, 68, 14.7], [7, 95.6, 30], [8, 98.5, 42], [9, 11.9, 14.2]]}
/>
</TryModule>

## Cómo hace un sonido

Cada oscilador lee una **tabla de ondas**: una fila de ocho ondas de un solo ciclo, de la más mansa de la tabla
(siempre la primera) a la más salvaje. **Position** dice en qué punto de la fila lee; entre dos ondas
pasa suavemente de una a la siguiente. Mover Position mientras suena una nota es la idea entera: es la
primera perilla que conviene poner en un <Term id="axis">eje</Term>.

Dos osciladores, cada uno con su propia tabla, su Position y su **efecto**, y un **sub** senoidal debajo, pasan
por un filtro y el amp. Dos envolventes, dos LFO, la tecla, la velocity, la rueda de modulación y un
valor al azar por nota pueden mover casi todo a través de la **matriz**.

## Osciladores

- <Dot>1</Dot>**Tablas.** Los dos menús del título son las tablas de Osc 1 y de Osc 2, dieciséis en cuatro clases:

| Clase | Tablas |
|---|---|
| **Basic** | **Sine → Saw**, **Saw → Square**, **Pulse** (una cuadrada que se estrecha hasta ser una aguja), **Triangle → Saw** |
| **Spectral** | **Resonant** (el clásico barrido de formantes), **Comb**, **Metal** (cristalina, como una campana), **Phase** (un solo espectro, una forma que se mueve) |
| **Vocal** | **Vowels** (ah → oo), **Choir**, **Throat**, **Whistle** |
| **Keys** | **Drawbars** (registros de órgano), **E-piano**, **Clav**, **Glass** |

- <Dot>2</Dot>**Efectos.** La línea bajo el título tiene el efecto de cada oscilador. Su cantidad es la perilla
  rotulada con el nombre del efecto (**FM 1**, **Warp 2**…); en 0 no hace nada.
  - **FM**: el otro oscilador modula a este. El **Semi** de Osc 2 es la proporción de la FM.
  - **Sync**: la onda se lee más rápido y vuelve a empezar en cada ciclo: el barrido de sync que rasga.
  - **Warp**: la primera parte del ciclo se aprieta y el resto se estira, una anchura de pulso para cualquier
    onda.
  - **Fold**: la onda se pliega sobre sí misma, más brillante y zumbona cuanto más sube la cantidad.

  Una tabla nueva entra en la nota siguiente, así que una nota retenida nunca salta. Solo el efecto elegido está construido
  dentro del instrumento, así que cambiarlo lo reconstruye, igual que Voices: las teclas mantenidas vuelven a sonar. Osc 2 sigue
  alimentando la FM de Osc 1 aunque esté apagado, así que puede ser solo un modulador.

- <Dot>3</Dot>**La tabla de números.** Una fila para **1**, otra para **2** y otra para **Sub**: el hexágono la enciende
  y la apaga (conserva sus ajustes), y después **Detune** (cents), **Semi** (semitonos respecto a la tecla) y
  **Gain**. La **Octave** del sub (una o dos por debajo de la tecla) está en la columna Semi. Encender Osc 2
  o el sub se oye al momento: sus ganancias empiezan en 100 % y 60 %.
- <Dot>4</Dot>**Las perillas** de la línea de abajo: **Position 1**, el efecto de Osc 1, **Position 2**, el efecto de Osc 2.

## Filter

<Dot>5</Dot>Un filtro con cuatro tipos, los símbolos de su título: **pasa-bajos**, **pasa-banda**, **pasa-altos** y
**notch**, de 12 dB por octava. Cambiar de tipo es un paso suave, sin clic. **Cutoff** está encima de
**Resonance**; la resonancia suena en el corte pero nunca silba por sí sola.

## Mod sources

<Dot>6</Dot>Cinco pestañas, con el gráfico del mismo tamaño en todas, así que nada salta al cambiar:

- **Amp**: la envolvente por la que pasa cada nota, con **Velocity** (cuánto mueve la velocity de una nota
  su nivel; en 0 todas suenan al máximo) y **Level**.
- **Filter**: la envolvente propia del filtro, con **Envelope** (cuánto mueve el corte, en octavas,
  hacia arriba o hacia abajo).
- **Mod**: una tercera envolvente que no mueve nada por sí sola: lo hace a través de la matriz (su columna
  **Env**).
- **LFO 1** y **LFO 2**: cada uno lee uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module) (el X y el Y de la dimensión al cargar): su
  menú, su hexágono (encendido y apagado), el **Rate in**, **Rate**, **Shape** y **Depth** del LFO, compartidos con
  todo lo demás que lo lea, y después **Amount** (cuánto del LFO pasa). Lo que mueve lo decide la
  matriz.

Arrastra los puntos de una envolvente, o escribe un valor debajo. Attack, Decay y Release se pueden curvar: mira [Envolventes](/docs/orbiters/instruments#envelopes).

## Matrix

La <Dot>7</Dot>**Matrix** empieza plegada; ábrela desde su columna. Es la [Matrix](/docs/orbiters/instruments#the-matrix) que comparten todos los instrumentos de notas:
a un lado, lo que se puede mover; arriba, lo que lo mueve; en cada celda, una cantidad; en dos pestañas.

| Pestaña | Fuentes (columnas) | Destinos (filas) |
|---|---|---|
| **Modulation** | **Env** (la envolvente Mod), **LFO 1**, **LFO 2** | **Pitch** (los dos osciladores y el sub, hasta ±12 semitonos), **Pos 1**, **Cutoff** (hasta ±5 octavas), **Pos 2**, **Pitch 2** (solo Osc 2), **Fx 1**, **Fx 2** (las cantidades de los efectos), **Gain 2**, **Res**, **Unison** (su Amount) |
| **MIDI** | **Vel** (velocity), **Key** (alrededor de C3), **PB** (pitch bend), **Press** (presión), **Mod** (la rueda de modulación), **Rand** (un valor sacado al azar para cada nota) | las mismas filas, y después **LFO 1** y **LFO 2** (el Amount de cada LFO) |

Pasa por encima de una celda para leer su ruta ("LFO 1 · 1cX › Cutoff": el hueco, y después el LFO conectado en él).

**Key › Cutoff** al 100 % es el corte siguiendo el teclado exactamente, y **PB › Pitch** es el
pitch bend, dos semitonos hasta que lo cambies. El Wavetable no tiene fila Vibrato ni Level: ese trabajo lo hacen sus dos
LFO y sus filas Gain.

## Voice

<Dot>8</Dot>Plegado al principio. **Mono** y **Legato** (con Mono, una nota tocada sobre otra retenida se desliza hasta ella
sin un nuevo ataque, durante **Glide**), **Voices** (cuántas notas suenan a la vez) y **Unison**:
copias de cada oscilador por nota, de **1** (apagado) a **4**, separadas por **Amount**. **Classic** desafina
las copias (hasta ±50 cents); **Position** las reparte por la tabla.

Con Unison 4 tienes cuatro notas a la vez; el grupo Voice lo dice.

## La pantalla

<Dot>9</Dot>La pantalla es un cuadrado a la izquierda del panel, de toda su altura. Los símbolos de su esquina superior
derecha eligen uno de dos dibujos:

- **Rings** (el primero): cada tabla como anillos de crecimiento, con su primera onda en el centro. Osc 1 es la mitad
  izquierda, dibujada en el color de acento; Osc 2, la derecha. El anillo que suena crece hacia fuera con Position
  y respira con la nota; el sub es el corazón de la madera, en el centro.
- **Terrain**: cada tabla como una pila de sus ocho ondas que se aleja, Osc 1 arriba, Osc 2 abajo, con la onda
  que suena recorriéndola. El riel a la izquierda de cada pila muestra su Position: toca un escalón del
  riel para saltar a esa onda.

Una barra tenue junto a una Position muestra hasta dónde puede moverla la matriz.

### Tocar las ondas

Las ondas son los controles. **Arrastra arriba o abajo** para el primer valor, **a los lados** para el segundo, o
los dos a la vez en diagonal; mantén **Mayús** para moverlos más fino. Mientras sujetas una, su nombre y sus valores se ven encima.

| Dónde | Arriba o abajo | A los lados | Doble clic |
|---|---|---|---|
| **Osc 1**: la mitad izquierda (Rings), la pila de arriba (Terrain) | Position 1 | La cantidad del efecto 1 (FM, Sync, Warp o Fold) | Osc 1 encendido o apagado |
| **Osc 2**: la mitad derecha (Rings), la pila de abajo (Terrain) | Position 2 | La cantidad del efecto 2 | Osc 2 encendido o apagado |
| **Sub**: el corazón de la madera (Rings), el punto al principio de su línea, al pie (Terrain) | El Gain del Sub | | Sub encendido o apagado |

Un Sub apagado es un anillo tenue y discontinuo, así que siempre hay algo donde hacer doble clic.

### Las esquinas

- **Resonance** es el número de arriba a la izquierda, en %.
- **Cutoff** es el medidor de abajo a la izquierda.
- **Level** es la escalera de abajo a la derecha, bajo los símbolos de las vistas.

Arrastra una esquina hacia arriba o hacia abajo; un doble clic la devuelve a su valor de entrada.

## Puntos de partida

Pon estos ajustes a partir de los valores de entrada para oír lo que puede hacer el instrumento:

| Sonido | Osc 1 | Osc 2 | Filtro | Matrix y lo demás |
|---|---|---|---|---|
| **Barrido clásico** | Resonant, Position 10 | apagado | abierto | Env › Pos 1 +70; envolvente Mod con Decay 1.5 s |
| **Pad de vocales** | Vowels | encendido: Choir, Position 40, Detune +7, Gain 70 | pasa-bajos 6 kHz | LFO 1 › Pos 1 +60, LFO 1 a 1 compás; Unison 2, Position; Amp Attack 600 ms |
| **Bajo que gruñe** | Saw → Square, Position 30, Warp 40 | encendido: Sine → Saw, Semi −12, Gain 60 | pasa-bajos 400 Hz, Envelope +3, Resonance 40 | Mod › Fx 1 +60; Mono, Legato, Glide 40 ms |
| **Teclas de cristal** | Glass, FM 25 | apagado (sigue siendo la fuente de la FM): Metal, Semi +12 | abierto | Vel › Fx 1 +50; Amp Decay 1.2 s, Sustain 0 % |
| **Lead supersaw** | Sine → Saw, Position 100 | encendido: Sine → Saw, Position 100, Detune +12, Gain 80 | pasa-bajos 8 kHz | Sub encendido, Gain 50; Unison 4, Classic, Amount 40 |
| **Punteo de clav** | Clav, Position 30, Sync 20 | apagado | pasa-banda 1.5 kHz, Envelope +2, Decay 200 ms | Rand › Pos 1 +20 |

## Pruébalo

- **Un pad que habla.** Pon la fila **Pad de vocales** de arriba y mantén un acorde: LFO 1 mueve Position 1 por las vocales.
- **El barrido clásico.** Pon la fila **Barrido clásico** y toca notas sueltas: cada nota recorre la tabla mientras cae su envolvente.
- **Position bajo tu mano.** Con los valores de entrada, mapea **Position 1** a un eje y mantén una nota: la onda se transforma a medida que se mueve el eje. Es lo primero que conviene mapear en este instrumento.

## Mapeo

En el modo **Mapear** del Studio, un <Term id="axis">eje</Term> puede mover cualquier número. Dos para empezar:

- **Position 1** y **2**: el movimiento de la casa, una arriba y la otra abajo en un mismo eje
- **Cutoff**, o la cantidad de un efecto para un gruñido

Los botones pueden encender y apagar **1**, **2** y el **Sub**, y cambiar la Octave del sub, el modo de Unison,
los LFO (encendidos y apagados), **Mono** y **Legato**. Las tablas, los efectos, el tipo de filtro y las entradas de LFO nunca van en
un eje: los lleva un preset.

## En una sala

Todos en una <Term id="room">sala</Term> oyen las mismas notas y el mismo sonido, incluidos los LFO (son los del
Orbitador, en la misma fase para todos, también para quien entra más tarde); solo la rueda de modulación es tuya.
