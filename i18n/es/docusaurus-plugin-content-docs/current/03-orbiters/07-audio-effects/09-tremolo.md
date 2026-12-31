---
title: Tremolo
sidebar_position: 9
sidebar_custom_props:
  icon: Activity
---

El **Tremolo** mueve el nivel de un sonido arriba y abajo, por su cuenta: lento y suave, respira; de 4 a 6 veces por
segundo es el clásico trémolo de amplificador; cuadrado y a tiempo, corta un pad en un ritmo. Va en cualquier
rack de efectos, casi siempre como **inserción** en un pad, una guitarra, una línea de sinte o un loop, y se comporta
igual esté donde esté.

Lo que se mueve es el nivel: **los momentos fuertes siguen tan fuertes como el sonido que entra, y los suaves bajan
por debajo**. Esa es la diferencia con el [Auto-panner](/docs/orbiters/audio-effects/auto-panner),
que mueve el sonido de lado a lado y conserva su nivel.

:::tip[Carga sin hacer nada]

El Tremolo carga sin hacer nada (Depth 0 %): sube Depth para poner el nivel en movimiento.

:::

<TryModule module="tremolo" set="depth:60" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/tremolo.jpg"
  wide
  alt="El Tremolo con Depth al 60 %, Sine, 4 Hz: la pantalla Conversation, después Motion y Output."
  dots={[[1, 83.9, 14.7], [2, 54, 58.3], [3, 66.6, 58.3], [4, 76.4, 58.3], [5, 86.3, 58.3], [6, 95.8, 45.3], [7, 95.8, 68.8], [8, 22.8, 14.2]]}
/>
</TryModule>

## Motion

| Control | Qué hace |
|---|---|
| **LFO** | El latido es uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module). El menú de la pestaña elige cuál (el X de la dimensión al cargar) y el hexágono enciende y apaga el latido. Su **Rate in** (Hz, Beats o un valor del Mundo), su **Rate**, su **Shape** y su **LFO depth** son de ese LFO, compartidos con todo lo demás que lo lea: un eje en el mismo LFO se mueve con el latido. |
| <Dot>2</Dot>**Depth** | Cuánto baja el nivel en cada latido. Al 50 % baja a la mitad, al 100 % al silencio. **0 %** al cargar: el sonido tal como entró. |
| <Dot>5</Dot>**Spread** | Cuánto se retrasa el latido del lado derecho respecto al izquierdo: **0°** al cargar (los dos lados a la vez) hasta **90°**, un cuarto de latido después. |

**Depth y volumen.** A medida que sube Depth, el sonido se vuelve un poco más flojo de media; **Level** lo
recupera. El Tremolo nunca empuja los picos por encima del sonido que entra.

**Shape: maneras de latir.** La Shape del LFO: la senoidal se entretiene arriba y abajo; la triangular sube y baja
por igual; las rampas crecen y caen; la cuadrada enciende y apaga, un corte; la aleatoria va a escalones. Mapea Shape a
un <Term id="axis">eje</Term> y pasa suavemente de un crecimiento a un corte.

**A tiempo.** Con el Rate in del LFO en **Beats**, el latido va atado al pulso del Orbitador, no
solo a su velocidad: cada latido empieza en el pulso. En **Square** y **1/8** el sonido suena la mitad
de cada corchea y calla la otra mitad. Todos los jugadores de una sala laten a la vez. Arranca, detén o
salta con el transporte y el latido vuelve al pulso deslizándose, sin clic.

**Spread: un latido que destella.** En 0° los dos lados laten juntos, un trémolo sencillo (un sonido mono sigue
siendo mono). Sube Spread y el lado derecho sigue al izquierdo un momento después, así que el latido empieza a la izquierda
y cae a la derecha: destella por la imagen estéreo. En 90° el lado derecho va un cuarto de
latido por detrás. Spread se detiene ahí a propósito: más separados, el sonido deja de latir y empieza
a viajar de lado a lado, que es el trabajo del Auto-panner.

## Output

| Control | Qué hace |
|---|---|
| <Dot>6</Dot>**Dry/wet** | El equilibrio entre el sonido constante y el que late. **100 %** al cargar: solo el trémolo. Al 50 % las bajadas son la mitad de profundas, así que es una segunda manera de suavizar el latido, útil en un eje que ya mueve Depth. |
| <Dot>7</Dot>**Level** | El nivel después del trémolo, para recuperar lo que quitan las bajadas. |

## Los graves también laten

El Tremolo mueve el sonido entero, incluidos el bajo y el bombo. Para que el bombo y el bajo de un loop sigan firmes mientras
laten los pads y los hi-hats, pon el Tremolo **después de las partes que quieres que laten**, no en la mezcla entera:
en el rack del propio pad o del sinte, antes de que se junten con la batería.

## La pantalla

<Dot>8</Dot>**Conversation.** Hay dos plantas a los lados, la izquierda y la derecha del sonido, con las cabezas
a la misma altura. Entre ellas corre el latido que se envían.

- **Cada cabeza** brilla tanto como suena su lado ahora, y la banda que tiene al lado dibuja el nivel reciente de ese
  lado: rampas, ondas o bloques, según Shape.
- **Spread** es el hueco donde se encontrarían las dos bandas: la cabeza derecha contesta más tarde.
- **Depth** es el número pequeño de la esquina inferior izquierda. Al 0 % el dibujo se vuelve gris: **Still · 0 %**.
- **La palabra** de encima del dibujo sigue a Shape: **Ramp**, **Swell**, **Throb** o **Chop**.

## Pruébalo

- **Un trémolo de amplificador en un sonido sostenido.** En un pad o una nota larga de sinte: Depth **40 %**, el Rate del LFO a **5 Hz**, Shape **Sine**. El sonido late con suavidad y sigue entero.
- **Un pad cortado en un ritmo.** En el rack del propio pad: el Rate in del LFO en **Beats**, Rate **1/8**, Shape **Square**, Depth **100 %**. El pad suena la mitad de cada corchea. Sube **Level** unos 3 dB para compensar los huecos.
- **Un destello de lado a lado.** En un pad ancho: Depth **30 %**, el Rate del LFO a **0.5 Hz**, Spread **90°**. El latido empieza a la izquierda y cae a la derecha.

## Mapeo

Todos los controles del Tremolo se pueden mapear a los ejes del Orbitador, y el encendido del LFO a sus botones: mira
[Editar](/docs/orbiters/edit).
