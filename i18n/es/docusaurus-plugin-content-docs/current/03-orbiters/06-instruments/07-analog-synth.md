---
title: Analog synth
sidebar_position: 7
sidebar_custom_props:
  icon: Cable
---

El **Analog synth** es el grande: una nota puede ser dos sonidos a la vez, cada uno a través de su propio filtro.
Leads que rasgan, campanas, pads densos. Es un instrumento de notas: toca las notas que le llegan, de las teclas, de MIDI, del piano roll o de un
secuenciador.

Carga como el sonido más sencillo que hay: una sierra a través de un filtro abierto del todo. Osc 2 y el ruido
están apagados, listos en sus niveles, así que al encender uno se oye al momento.

<TryModule module="analog" set="o2On:on,o2Shape:pulse,o2Width:30,o2Detune:7,o2Level:90,o2Balance:100,noiseBalance:50,f1Cutoff:1200,f2Type:bp,f2Cutoff:900,m_lfo2_cutoff2:20,attack:400,a2Attack:900,amp1Pan:-40,amp2Pan:40" source="chords">
<ModulePicture
  src="/img/orbiters/instruments/analog-synth.jpg"
  wide
  alt="El Analog synth puesto como un pad de dos caminos: el Patch en la pantalla con los dos caminos encendidos, Routing en Parallel, las cuatro fuentes como una tabla, la pestaña Filter 1 con su envolvente y sus perillas, y la Matrix plegada."
  dots={[[1, 19.6, 14.7], [2, 26.6, 14.7], [3, 18.4, 43.1], [4, 22.6, 31.7], [5, 41, 31.7], [6, 45.6, 31.7], [7, 50.2, 31.7], [8, 54.9, 31.7], [9, 69, 14.7], [10, 62.3, 23.1], [11, 77.8, 44.3], [12, 65.3, 80.4], [13, 98.9, 40], [14, 8.5, 54]]}
/>
</TryModule>

## Cómo hace un sonido

Tres **fuentes**, Osc 1 (con su **sub**), Osc 2 y el **ruido**, envían cada una lo que hacen al
**Filter 1**, al **Filter 2** o a los dos. Cada filtro va a su propio **amp**, con su propia envolvente y su
pan, y los dos amps se oyen. El **camino 1** es Osc 1 → Filter 1 → Amp 1, movido por **LFO 1**; el **camino 2**
es lo mismo con los doses.

Todo empieza en Filter 1; envía una fuente a F2 (su **To filter**) para oír el camino 2.

## Sources

<Dot>1</Dot>**Routing** pone el reparto de todas las fuentes de una vez:

| Routing | Qué pone |
|---|---|
| **Single** | todo hacia Filter 1 (lo predeterminado) |
| **Parallel** | Osc 1 hacia Filter 1, Osc 2 hacia Filter 2, el ruido a medias |
| **Split** | la mitad de cada fuente a cada filtro |
| **Serial** | todo hacia Filter 1, y Filter 1 hacia Filter 2, con Amp 1 en silencio: los dos filtros en fila |

Es un atajo, no un ajuste propio: cambia un reparto a mano y dirá **Custom**.

<Dot>2</Dot>**El modo de Osc 2**:

| Modo | Qué hace Osc 2 |
|---|---|
| **Free** | suena en su propio tono |
| **Sync** | vuelve a empezar cada vez que Osc 1 empieza un ciclo: el tono es el de Osc 1, y **Sync** barre ese timbre que rasga |
| **Ring** | se multiplica por Osc 1: solo se oyen la suma y la diferencia de los dos tonos, ninguno de ellos. Dos senoidales a un intervalo raro hacen una campana |
| **AM** | Osc 1 con bandas laterales: un tono que bate, parecido a un órgano |

Ring y AM leen la onda de Osc 1 aunque Osc 1 esté apagado o con Level 0, así que una campana puede ser Osc 2
solo.

**La tabla.** Una fila por fuente, todas a la vista:

| Columna | Qué hace |
|---|---|
| <Dot>3</Dot>**On** (el hexágono) | Enciende y apaga la fuente; apagada, su fila se atenúa y conserva sus ajustes. **S**, el sub, es de Osc 1 y sigue a su interruptor. |
| <Dot>4</Dot>**Wave** | Sine, Saw o Pulse: toca para pasar de una a otra. Un cambio se funde. |
| **Octave**, **Semi**, **Fine** | El tono del oscilador: octavas, semitonos y cents. Unos pocos cents entre los dos osciladores es el clásico par que bate. |
| <Dot>5</Dot>**Level** | Su nivel en la mezcla. La mezcla solo baja: dos fuentes al máximo comparten el espacio. |
| <Dot>6</Dot>**Tone** | La anchura de un pulso (50 % es una cuadrada, más estrecho es más fino), o el color del ruido (de oscuro a blanco). |
| <Dot>7</Dot>**Sync** | En modo Sync, cuánto corre Osc 2 por encima de su propio tono entre reinicios, en octavas. Ponlo en un eje para el barrido de sync. |
| <Dot>8</Dot>**To filter** | Adónde va la fuente: **F1**, **F2**, o los dos, que se lee como "60 · 40". |

Cada celda es una casilla de número: arrástrala arriba y abajo, haz clic para escribir, doble clic para volver al
valor de entrada.

## Las pestañas

<Dot>9</Dot>Todo lo demás está en ocho pestañas.

| Pestaña | Qué tiene |
|---|---|
| **Filter 1**, **Filter 2** | <Dot>10</Dot>**Type**: pasa-bajos, pasa-banda, pasa-altos, notch o **Vowel** (A, E, I, O, U; el corte mueve la vocal). **Slope**: 12 o 24 dB por octava. <Dot>11</Dot>La envolvente de arriba es la del propio filtro. <Dot>12</Dot>Las perillas: **Cutoff**, **Resonance**, **Envelope** (cuánto mueve la envolvente el corte), **Drive**, y en Filter 1 **F1 → F2** (cuánto de Filter 1 alimenta también a Filter 2). **Follow**, en Filter 2, pone su corte en el de Filter 1, más un **Offset**. |
| **Amp 1**, **Amp 2** | La envolvente de cada camino, su **Level** y su **Pan**. |
| **Mod** | La **envolvente de tono** de cada oscilador: dónde empieza su tono en un golpe, y cuánto tarda en llegar a la tecla. |
| **LFO 1**, **LFO 2** | Cada uno lee uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module) (el X y el Y de la dimensión al cargar): su menú, su hexágono (encendido y apagado), el **Rate in**, **Rate**, **Shape** y **Depth** del LFO, compartidos con todo lo demás que lo lea, y el **Amount** propio del sinte. Lo que mueve cada uno se decide en la Matrix. |
| **Voice** | **Unison** es denso pero cuesta voces; la pestaña dice cuántas. **Drift** deja que los osciladores se desvíen un poco, como un par analógico. Después **Glide**, **Velocity**, **Level**, **Poly · Mono** y **Retrig · Legato**. |

Todas las envolventes, en las pestañas Filter y Amp, tienen un menú **Loop**: pueden repetirse mientras se mantiene una tecla. **AD-R** repite el attack y el
decay; **ADR-R**, el attack, el decay y el release. Los tiempos cortos hacen un pulso o un trino; soltar la tecla
siempre termina la nota.

## Matrix

<Dot>13</Dot>Después de las pestañas, la [Matrix](/docs/orbiters/instruments#the-matrix) que comparten todos los instrumentos de notas. Sus filas siguen los dos caminos: **Pitch**
(los dos osciladores) y **Pitch 2** (Osc 2, además), después **Tone** (la anchura del pulso), **Cut**,
**Res**, **Env** (cuánto mueve la envolvente de un filtro su corte) y **Amp**, cada una para el camino 1 y para
el camino 2, y **Noise**. Una pestaña se abre con Pitch, Tone 1 y Cut 1; las demás aparecen al girar
su perilla.

- **Modulation** tiene **LFO 1** y **LFO 2** arriba: cualquiera de los dos puede mover cualquiera de los caminos. LFO › Pitch es
  vibrato, LFO › Tone modulación de anchura de pulso, LFO › Amp trémolo.
- **MIDI** añade **Level**, **Vibrato** y una fila por cada LFO. **Key › Cut** al 100 % es el corte
  siguiendo el teclado exactamente; **Vel › Env** hace que las notas más fuertes abran más un filtro; **Mod ›
  Cut** lo abre con la rueda.

## La pantalla

<Dot>14</Dot>El **Patch**: el sinte dibujado como bloques sobre una mesa. Las tres fuentes a la izquierda, conectadas a los
dos filtros, cada uno a su amp, y los dos a la salida. Un cable es tan intenso como lo que lleva; un
bloque al que no llega nada es discontinuo. Cada fuente muestra su onda, cada filtro dónde está su corte ahora. El
modo de Osc 2 une los dos osciladores: una atadura para **Sync**, un anillo para **Ring**, una onda para **AM**.
Debajo de la mesa están los dos diales de los LFO, con cables discontinuos hacia lo que mueve cada uno.

El bloque de la pestaña abierta tiene un contorno.

### Tocar la mesa

Cada bloque es también un control. **Arrástralo arriba o abajo** para su primer valor, **a los lados** para el
segundo; mantén **Mayús** para moverlo más fino. Mientras lo sujetas, su nombre y sus valores se ven encima.

| Bloque | Arriba o abajo | A los lados | Doble clic |
|---|---|---|---|
| **Osc 1**, **Osc 2**, **Noise** | Level | To filter (Filter 1 ↔ Filter 2) | Encender o apagar |
| **Filter 1**, **Filter 2** | Envelope | Drive | Volver a los valores de entrada |
| **Amp 1**, **Amp 2** | Level | Pan | Volver a los valores de entrada |
| Los diales **LFO 1** y **LFO 2** | Amount | | Volver al valor de entrada |

**Tocar un bloque abre su pestaña**: un filtro la suya de Filter, un amp la suya de Amp, las fuentes la pestaña Mod,
el dial de un LFO su pestaña LFO, y la salida la pestaña Voice.

### Las esquinas

- **Cutoff** es el número de arriba a la izquierda: el corte de Filter 1 en kHz tal como suena (su envolvente y los
  LFO lo mueven). Arrástralo hacia arriba o hacia abajo para ajustarlo.
- **Resonance** es el medidor de abajo a la izquierda, el pico de Filter 1 (con el tipo Vowel, su **Vowel**).
- **Glide** (arriba) y **Level** (abajo) son las escaleras de la derecha.

Arrastra una esquina hacia arriba o hacia abajo; un doble clic la devuelve a su valor de entrada.

## Puntos de partida

Pon estos ajustes a partir de los valores de entrada para oír lo que puede hacer el instrumento:

| Sonido | Fuentes | Filtros | Además |
|---|---|---|---|
| **Lead de sync** | Osc 2 encendido, Saw, Sync, Sync 1.4 oct, Level 80 % | Filter 1 a 3 kHz, Envelope +2 oct | Mono y Legato, Glide 50 ms |
| **Campana de ring** | Osc 1 Sine con Level 0; Osc 2 encendido, Sine, Ring, Semi +6, Fine +14 ct | abiertos | Amp 1 Decay 1.8 s, Sustain 0 %, Release 2 s |
| **Pad de dos caminos** | Osc 2 encendido, Pulse al 30 %, Fine +7 ct; Routing Parallel | Filter 1 a 1.2 kHz; Filter 2 BP a 900 Hz, Matrix: LFO 2 › Cut 2 20 % | Amp 1 Attack 400 ms, Amp 2 Attack 900 ms, pans L 40 y R 40 |
| **Ácido en serie** | Routing Serial | Filter 1 12 dB a 600 Hz, Resonance 60 %, Envelope +3 oct; Filter 2 HP a 150 Hz | Mono y Legato, Glide 60 ms |

## Pruébalo

- **Un lead que rasga.** Pon la fila **Lead de sync** de arriba y mapea **Sync** a un eje: el timbre barre mientras el tono se queda en la tecla.
- **Una línea ácida.** Pon la fila **Ácido en serie** y un Step sequencer delante. Mapea el corte de Filter 1 a un eje y toca el filtro mientras corre la línea.
- **Un pad que no necesita nada detrás.** Pon la fila **Pad de dos caminos** y mantén un acorde: los dos filtros están a izquierda y derecha y se separan al moverse.

## Mapeo

En el modo **Mapear** del Studio, un <Term id="axis">eje</Term> puede mover cualquier número. Dos para empezar:

- un **Cutoff** con su **Resonance**: el barrido clásico
- **Sync** en modo Sync: el grito de sync

Los botones pueden encender y apagar cada fuente (**On**), y cambiar **Follow**, **Slope**, un LFO (encendido y apagado),
**Mono** y **Legato**. Las ondas, los modos, los tipos de filtro, los loops y Unison nunca van en un eje: los lleva
un preset. El modo de Osc 2, los tipos de filtro y los loops están construidos dentro del instrumento, así que solo cuestan
los elegidos: cambiar uno lo reconstruye, igual que Voices, y las teclas mantenidas vuelven a sonar.

## En una sala

Todos en una <Term id="room">sala</Term> oyen las mismas notas y el mismo sonido; solo el ruido y el lento desvío de Drift
pueden variar un poco. Sus LFO son los del Orbitador, en la misma fase para todos, también para quien entra más tarde.
