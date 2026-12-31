---
title: 8-bit synth
slug: 8-bit-synth
sidebar_position: 12
sidebar_custom_props:
  icon: Gamepad2
---

El **8-bit synth** es el sonido del chip de sonido del Commodore 64, el SID: leads de pulso zumbones con una
anchura que se mueve, bajos gordos y filtrados, metal que resuena, leads de sync que gritan, acordes tocados como un
arpegio rápido, y las baterías de ruido de los juegos antiguos. Después del chip, un **realce analógico** lo calienta como lo
haría un amplificador al límite. Es un instrumento de notas: toca las notas que le llegan, de las teclas, de MIDI, del
piano roll o de un secuenciador.

<TryModule module="sid" set="pulseWidth:12,m_lfo_width:30,m_lfo_pitch:3,lfoDelay:300,release:300">
<ModulePicture
  src="/img/orbiters/instruments/8-bit-synth.jpg"
  wide
  alt="El 8-bit synth puesto como un lead de pulso: la pantalla con el ordenador doméstico, después Oscillator (Wave, Width, Octave), Filter (Mode, Chip, su envolvente y sus perillas), Amp con su envolvente, y Ring & sync, Chip arpeggio, Attack, LFO, Matrix y Voice plegados."
  dots={[[1, 35.3, 20.1], [2, 36.4, 61.1], [3, 41.5, 61.1], [4, 45.7, 20.4], [5, 58.5, 20.4], [6, 48.5, 78.5], [7, 54.7, 78.5], [8, 61, 78.5], [9, 46, 31], [10, 66.5, 27], [11, 69, 74.5], [12, 75.3, 74.5], [13, 81.6, 74.5], [14, 86.8, 40], [15, 89.2, 40], [16, 91.6, 40], [17, 94, 40], [18, 96.4, 40], [19, 98.7, 40], [20, 16, 50]]}
/>
</TryModule>

## Cómo hace un sonido

Cada nota tiene un oscilador con las ondas del chip. Después todas las notas pasan por **un solo filtro**, como
en el chip: un acorde comparte un barrido, y cada nota nueva reinicia la envolvente del filtro. Tras el
filtro va el realce. Al cargar es una cuadrada sin más, con el filtro y el realce apagados y tres voces
a la vez (el chip tenía tres).

## Oscillator

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Wave** | Las ondas del chip: **Triangle** (suave, como una flauta), **Saw** (brillante), **Pulse** (el lead del C64) y **Noise** (más agudo con la tecla: baterías, viento), o dos o tres combinadas (**Saw + Tri**, **Pulse + Tri**, **Pulse + Saw**, **All three**): las mezclas del chip, más zumbonas y más flojas. |
| <Dot>2</Dot>**Width** | La anchura del pulso, en toda onda que tenga Pulse: una cuadrada en 50 %, más fina y nasal hacia los extremos (30 suena como 70). |
| <Dot>3</Dot>**Octave** | El instrumento entero hacia arriba o hacia abajo por octavas. |

## Filter

Un filtro para todas las notas, con el rango del chip (30 Hz … 12 kHz).

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**Mode** | **Off** (sin filtro), **LP** (pasa-bajos, más oscuro cuanto más baja el corte), **BP** (pasa-banda, estrecho y nasal), **HP** (pasa-altos, más fino) o **Notch**. |
| <Dot>5</Dot>**Chip** | A qué SID suena el filtro: el **6581**, el primero, sucio y oscuro, que distorsiona con la resonancia y nunca se cierra del todo; o el **8580**, limpio. |
| <Dot>6</Dot>**Cutoff** | Dónde trabaja el filtro. |
| <Dot>7</Dot>**Resonance** | Un pico en el corte, hasta un silbido. El del 6581 es más débil y más áspero. |
| <Dot>8</Dot>**Envelope** | Cuánto mueve la envolvente del filtro el corte, hacia arriba o hacia abajo, en octavas. |

<Dot>9</Dot>**La envolvente del filtro** está dibujada encima de las perillas: un **Attack** y un **Decay** de vuelta al corte.
Arrastra un punto, o escribe un valor debajo; curva cualquiera de los dos desde su tirador redondo. No tiene sustain: sube
y baja tanto si se mantiene la tecla como si no, y cada nota la reinicia, para todo el instrumento, subiendo
desde donde esté.

## Amp

<Dot>10</Dot>La envolvente del nivel de cada nota, dibujada encima de las perillas: **Attack**, **Decay**, **Sustain** y
**Release**. Después <Dot>11</Dot>**Velocity** (cuánto mueve la velocity de una nota su nivel; el chip no tenía: en 0 todas
suenan al máximo), <Dot>12</Dot>**Boost** y <Dot>13</Dot>**Level**.

**Boost** es el realce analógico: calidez con unos pocos decibelios, un amplificador forzado cerca del tope. En 0 está apagado, y
el nivel se queda más o menos igual a medida que sube. Para más saturación, tono o un Dry/wet, pon un Saturator detrás.

Attack, Decay y Release se pueden curvar: mira [Envolventes](/docs/orbiters/instruments#envelopes). La forma propia
del chip es una caída rápida al principio con una cola larga: curvas de Decay y Release en torno al 60 %.

## Ring y sync, el arpegio de chip, Attack

Estos grupos empiezan plegados; abre uno desde su columna.

- <Dot>14</Dot>**Ring & sync**: cada nota tiene una **pareja** al **Interval** por encima de ella (y **Fine**, unos cents
  de diferencia para un batido lento). **Ring** da la vuelta al triángulo con la pareja: campanas y metal (solo
  suenan así Triangle y Pulse + Tri, como en el chip). **Sync** reinicia la onda al ritmo de la tecla mientras
  corre al de la pareja: barre el Interval para el grito de sync. La nota conserva el tono de la tecla en los
  dos casos.
- <Dot>15</Dot>**Chip arpeggio**: **2nd**, **3rd** y **4th**, cada uno un número de semitonos por encima de la tecla, y
  **Speed**, pasos por segundo. Una sola tecla toca entonces un acorde como lo hacían las canciones del C64, como un arpegio rápido en una
  voz: 50 pasos por segundo es la frecuencia de fotogramas del chip. Los tres en 0: sin arpegio. Mayor: 4, 7, 12;
  menor: 3, 7, 12. Para arpegios a tiempo con la música, usa mejor el Arpeggiator delante.
- <Dot>16</Dot>**Attack**: los trucos de batería del chip. **Noise** toca ruido en lugar de la onda durante estos
  milisegundos en cada golpe; **Drop** empieza la nota este número de semitonos por encima de la tecla y cae hasta
  ella en **Time**.

## LFO, Matrix, Voice

- <Dot>17</Dot>**LFO**: uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module), su **Amount**
  y un **Delay**: cada nota hace entrar al LFO durante este tiempo, el vibrato retrasado de los leads del C64.
  Su parte en el filtro y en el realce entra de golpe.
- <Dot>18</Dot>**Matrix**: la [Matrix](/docs/orbiters/instruments#the-matrix) que comparten todos los instrumentos de notas. El LFO
  puede mover **Pitch**, **Width**, **Cutoff**, **Interval** y **Boost**; la velocity, la tecla, el pitch bend,
  la presión, la rueda de modulación y un valor al azar por nota mueven **Pitch**, **Width**, **Interval**, **Level**
  y **Vibrato**; el bend, la presión y la rueda mueven también **Cutoff** y **Boost** (un filtro y un
  realce para todas las notas), y pueden hacer entrar al **LFO**. LFO › Width es el clásico pulso que se mueve.
- <Dot>19</Dot>**Voice**: **Mono**, **Legato**, **Glide** y **Voices** (3 al cargar, hasta 16).

## La pantalla

<Dot>20</Dot>**El ordenador doméstico.** Un monitor, el teclado debajo y un joystick. La onda suena en el
cristal del monitor en escalones de 8 bits, a través del filtro y del realce, y se ilumina mientras suena una nota; la
anchura del pulso es el acento de debajo. La nota que suena ilumina su tecla, el botón de disparo se ilumina en cada
golpe, y la palanca se inclina con la rueda de modulación.

Las esquinas: **Width** como número, **Boost** como medidor, **Cutoff** y **Resonance** como escaleras.

## Puntos de partida

| Sonido | Ajustes |
|---|---|
| **Lead de pulso** | Width 12 %, Matrix: LFO › Width 30 %, LFO › Pitch 3 %, Delay del LFO 300 ms, Release 300 ms |
| **Bajo con filtro** | Width 30 %, LP en el 6581, Cutoff 400 Hz, Resonance 60 %, Envelope +3 oct, Decay del filtro 250 ms, Mono y Legato, Glide 40 ms |
| **Acorde de chip** | Width 25 %, arpegio 4 · 7 · 12 a 50 pasos/s |
| **Grito de sync** | Saw, Sync encendido, Interval 19, Matrix: Mod › Interval 100 %, Boost 9 dB |
| **Campana de ring** | Triangle, Ring encendido, Interval 19, Fine 7, Decay 1.2 s, Sustain 0 % |
| **Bombo** | Triangle, Octave −2, Noise 8 ms, Drop 36 st en 60 ms, Decay 200 ms, Sustain 0 % |
| **Caja** | Pulse, Noise 40 ms, Drop 12 st en 40 ms, Decay 180 ms, Sustain 0 % |
| **SID al límite** | Pulse + Saw, BP en el 6581, Resonance 70 %, Boost 18 dB |
| **Hi-hat cerrado** | Noise, Octave +2, HP en el 8580 a 6 kHz, Decay 45 ms, Sustain 0 % |
| **Tom** | Triangle, Noise 3 ms, Drop 7 st en 120 ms, Decay 380 ms, Sustain 0 %: tócalo en varias teclas |
| **Zap** | Width 20 %, Drop 48 st en 160 ms, Decay 220 ms, Sustain 0 % |

### Baterías

El 8-bit synth toca las baterías de los juegos antiguos: una ráfaga de **Noise** en el golpe y un **Drop** hasta la
tecla hacen bombos, cajas y toms; la onda **Noise** hace hi-hats y platos. El ruido sigue a la tecla, así que
un hi-hat suena más brillante hacia arriba en el teclado (Octave +2 lo lleva ahí desde cualquier tecla). Un solo módulo toca bien un
sonido de batería: para un kit, pon uno en cada dimensión del Orbitador, o toca los sonidos desde teclas
distintas.

## Mapeo

En el modo **Mapear** del Studio, todas las perillas pueden seguir a un <Term id="axis">eje</Term>, y Chip, Ring, Sync,
Mono, Legato y el encendido del LFO a un botón: mira [Editar](/docs/orbiters/edit). Width, el Interval (con
Sync encendido), Cutoff y Boost son los primeros que conviene probar.

## En una sala

Todos los jugadores de una <Term id="room">sala</Term> oyen las mismas notas con el mismo sonido: el arpegio,
la caída, el golpe de ruido, el retraso del LFO y la envolvente del filtro empiezan todos en el golpe de cada nota, que
es común a todos. El ruido en sí varía un poco entre jugadores. El pitch bend, la presión y la rueda
de modulación son solo tuyos.
