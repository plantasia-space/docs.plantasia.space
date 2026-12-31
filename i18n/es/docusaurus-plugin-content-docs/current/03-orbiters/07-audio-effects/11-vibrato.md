---
title: Vibrato
sidebar_position: 11
sidebar_custom_props:
  icon: AudioWaveform
---

El **Vibrato** hace oscilar el tono, por igual por encima y por debajo de la nota: el vibrato de un cantante en un lead de
sinte, un gorjeo lento en un pad, una cinta deformada con un ritmo lento y mucha profundidad. Va en cualquier rack de efectos,
casi siempre como **inserción** en un lead, un pad, un órgano o una voz.

La nota oscila **sin sonar más fuerte, más floja ni más ancha**. Esa es la diferencia con un trémolo,
donde el nivel sube y baja, y con un chorus, que mezcla copias que oscilan con el original.

:::tip[Carga sin hacer nada]

El Vibrato carga con Depth en 0 ct: el sonido pasa exactamente como entró, sin retraso. Sube Depth
para empezar la oscilación.

:::

<TryModule module="vibrato" set="depth:40" source="pad">
<ModulePicture
  src="/img/orbiters/audio-effects/vibrato.jpg"
  wide
  alt="El Vibrato con Depth a 40 ct, 5 Hz: la pantalla de la judía trepadora, después Motion y Output."
  dots={[[1, 82.2, 14.7], [2, 59.9, 58.3], [3, 73.9, 58.3], [4, 84.8, 58.3], [5, 95.4, 45.3], [6, 95.4, 68.8], [7, 25.3, 14.2]]}
/>
</TryModule>

## Motion

| Control | Qué hace |
|---|---|
| **LFO** | La oscilación es uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module). El menú de la pestaña elige cuál (el X de la dimensión al cargar) y el hexágono enciende y apaga la oscilación. Su **Rate in** (Hz, Beats o un valor del Mundo), su **Rate**, su **Shape** y su **LFO depth** son de ese LFO, compartidos con todo lo demás que lo lea. |
| <Dot>2</Dot>**Depth** | Cuánto se aleja el tono por encima y por debajo de la nota, en **cents**: 100 ct es un semitono, hasta 300 ct (tres semitonos). **0 ct** al cargar: el sonido tal como entró. |
| <Dot>4</Dot>**Spread** | Separa la oscilación de los dos lados: **0 %** al cargar (los dos lados juntos), 100 % un lado sube mientras el otro baja. |

**Depth en cents.** Depth significa lo mismo con cualquier Rate: 25 ct es un cuarto de semitono hacia cada
lado, sea la oscilación lenta o rápida. El vibrato de un cantante ronda los 10 … 50 ct a 5 … 7 Hz; un destello
suave queda por debajo de 12 ct, un gorjeo a partir de 40 ct, y pasados 150 ct se convierte en una sirena. La perilla es más fina
cerca de 0: su primera mitad cubre 0 … 60 ct, la segunda 60 … 300 ct. Con los ritmos más lentos, los
ajustes más profundos se contienen un poco, y la pantalla dice **(held)**.

**El Rate del LFO.** Lento (por debajo de 1.5 Hz más o menos), el tono se mece como una cinta deformada. Alrededor de 5 Hz canta.
Rápido (por encima de 8 Hz), aletea; cerca de 21 Hz, lo más rápido del LFO, se convierte en un zumbido. Depth está ajustado para una senoidal; otra Shape dobla el tono a su manera (una cuadrada salta entre dos tonos).

**A tiempo.** Con el Rate in del LFO en **Beats**, la oscilación va atada al pulso del Orbitador, no solo a su velocidad:
cada oscilación empieza en el pulso, afinada y subiendo. Todos los jugadores de una sala oscilan a la vez. Arranca, detén o salta con el
transporte y la oscilación vuelve al pulso deslizándose, sin clic.

## Output

| Control | Qué hace |
|---|---|
| <Dot>5</Dot>**Dry/wet** | Cuánto oyes del sonido que oscila. **100 %** al cargar: un vibrato. Más bajo, vuelve a entrar la nota seca. 0 %: el sonido tal como entró. |
| <Dot>6</Dot>**Level** | El nivel después del efecto. |

**Dry/wet por debajo del 100 % es una mezcla parecida a un chorus.** La copia que oscila suena unos milisegundos después de la
nota seca, así que al 50 % las dos baten una contra otra: un destello algo hueco, el sonido de un
chorus sencillo. Para una mezcla más exuberante y ancha, con varias voces y un low cut que mantiene los graves
firmes, usa mejor el [Chorus](/docs/orbiters/audio-effects/chorus).

En una <Term id="moon">Luna</Term> devuelve solo su copia que oscila, con Dry/wet al 100 %, junto al
sonido seco del Mundo: los dos juntos suenan como un chorus (mira [Efectos de audio](/docs/orbiters/audio-effects)).

## La pantalla

<Dot>7</Dot>**Una judía trepadora.** Una judía trepadora se enrosca en un hilo, y el hilo es la nota.

- **Rate** es la longitud de onda: cuanto más rápida la oscilación, más cortas las vueltas.
- **Depth** es cuánto se aleja la judía del hilo, y el número pequeño de la esquina inferior
  izquierda. En 0 la judía desaparece y el hilo se vuelve gris: **Still · 0 ct**.
- **Spread** es una segunda judía, más fina: el lado derecho.
- **La palabra** de encima del dibujo dice **Shimmer**, **Sing**, **Warble**, **Wow** o **Flutter**.

## Pruébalo

- **El vibrato de un cantante en un lead.** Depth **25 ct**, el Rate del LFO a **5.5 Hz**. Mapea Depth a un eje y hazlo entrar solo en las notas largas.
- **Una cinta deformada en un pad o un piano.** Depth **60 ct**, el Rate del LFO a **0.8 Hz**: el tono se mece despacio, como un disco descentrado.
- **Un destello ancho.** Depth **10 ct**, el Rate del LFO a **6 Hz**, Spread **100 %**: los dos lados oscilan por separado y el sonido se abre.

## Mapeo

Todos los controles del Vibrato se pueden mapear a los ejes del Orbitador, y el encendido del LFO a sus botones: mira [Editar](/docs/orbiters/edit).
