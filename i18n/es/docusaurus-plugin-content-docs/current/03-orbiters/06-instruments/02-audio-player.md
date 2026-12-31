---
title: Audio player
sidebar_position: 2
sidebar_custom_props:
  icon: CassetteTape
---

El **Audio player** toca el audio que eliges en un Orbitador de Audio. Va a la cabeza del
Mundo I, y todo lo que viene después en la cadena (los efectos, el mezclador) lo oye. Cambia su velocidad, su
tono y el color de la voz, y mapea cualquiera de ellos a los <Term id="axis">ejes</Term> del Orbitador.

Empieza con el audio que el Orbitador ya toca, así que todos los controles funcionan desde el primer momento. Elige otro
con el <Dot>1</Dot>botón de la cabecera del módulo, o con el botón de audio junto al botón
**Más** del Orbitador: los dos eligen el mismo audio.


<TryModule module="audioPlayer" set="speed:75" source="audio">
<ModulePicture
  src="/img/orbiters/instruments/audio-player.jpg"
  alt="El Audio player tal como carga: la pantalla con la velocidad, después Speed & Pitch, Character y Output."
  dots={[[1, 39, 4.1], [2, 33.4, 54.3], [3, 17.6, 78.9], [4, 38.3, 82.1], [5, 48.3, 54.3], [6, 60.4, 82.1], [7, 83.3, 54.3], [8, 76.4, 82.1], [9, 92.9, 85.6], [10, 50, 14.2]]}
/>
</TryModule>

## Con qué audio se abre un Orbitador

Abierto por su cuenta (desde su ficha o desde un enlace), un Orbitador de Audio toca el audio que su creador eligió en
el Studio. Si ese audio es privado o ya no está, toca en su lugar el audio predeterminado de Plantasia Space.
Quien lo toca puede elegir otro audio mientras suena; esa elección dura lo que dura la visita.

## Speed & Pitch

El interruptor <Dot>2</Dot>decide qué le hace Speed al tono:

- **Tape**: el tono sigue a la velocidad, como en un tocadiscos o una cinta. El doble de rápido es una octava más arriba.
  La velocidad es una sola perilla, **Speed & pitch**, y muestra las dos cosas (150 % · +7.02 st).
- **Stretch**: el tono se queda donde está mientras el tempo se mueve. Pitch tiene su propia perilla.

| Control | Qué hace |
|---|---|
| <Dot>3</Dot>**Speed** | 100 % suena como se grabó, 0 % se detiene, por debajo de 0 suena hacia atrás (hasta −100 %), hasta 400 %. Con el [Warp](/docs/orbiters/sync) del Orbitador encendido mueve el tempo, y la palabra que sigue a su nombre lo dice. |
| <Dot>4</Dot>**Pitch** | Transpone con el tempo fijo, −24 … +24 st. Solo en Stretch. |
| <Dot>5</Dot>**Quantize** | Pasos de semitono: Pitch cae en semitonos enteros en Stretch; Speed & pitch cae en proporciones de semitono en Tape. |

## Character

| Control | Qué hace |
|---|---|
| <Dot>6</Dot>**Formant** | Mueve las resonancias de la voz y del cuerpo sin mover el tono, −12 … +12 st. |
| <Dot>7</Dot>**Keep formants** | Deja las resonancias donde estaban mientras se mueven el tono o la velocidad de cinta, para que una voz no se convierta en una ardilla. |
| <Dot>8</Dot>**Tonality** | Por encima de esta frecuencia (1 … 16 kHz) el sonido se trata como siseo, no como notas. Bájala si una voz estirada suena acuosa. |

## Output

<Dot>9</Dot>**Level** ajusta el nivel del reproductor, −60 … +6 dB, para combinarlo con otros instrumentos.

## La pantalla

<Dot>10</Dot>La pantalla es un pequeño dibujo de cómo suena el audio: una planta que crece sobre un suelo en movimiento.

La pantalla también se toca. En **Stretch**, arrastra la planta a lo ancho para cambiar **Speed** y arriba o abajo para
cambiar **Pitch**. En **Tape** la velocidad y el tono son una sola cosa: a lo ancho cambia **Speed & pitch** a la vez, y
arriba o abajo cambia **Level**. Las esquinas también son controles: Speed en el número, **Level** en el
medidor de abajo a la izquierda, **Formant** arriba a la derecha, y el interruptor **Tape / Stretch** abajo
a la derecha.

- **El suelo corre a la velocidad de Speed.** La hierba y las semillas pasan mientras suena el audio, en sentido contrario
  hacia atrás, y se quedan quietas al detenerse.
- **La altura de la planta es el tono que oyes**, frente a una línea discontinua en el tono propio del audio,
  hasta una octava en cada sentido. Más allá, la planta espera en el borde y el pequeño dial de abajo a la
  izquierda sigue (±24 st).
- **La cabeza dice el modo.** En **Tape** es un pequeño casete cuyos carretes giran a la velocidad de Speed: si
  aceleras, sube. En **Stretch** es una vaina con la forma de onda del propio audio dentro, con las
  ondas tan apretadas como el tono que oyes: el suelo corre, la vaina se queda, y solo Pitch la mueve.
- **Con Quantize encendido:** la línea discontinua se estrecha y junto a la cabeza aparece un peine de semitonos, con el
  paso en el que está iluminado y las octavas marcadas más largas.
- **Character pone el fondo.** Tonality es la altura de la hierba. Formant es el tamaño de
  las semillas: más grandes para un cuerpo de voz más grave. Con Keep formants apagado las semillas encogen cuando el tono
  sube; encendido conservan su tamaño.

El número grande de arriba a la izquierda es Speed. Debajo del dibujo están, en palabras, Speed y el tono que oyes (o el tempo,
con Warp encendido). El dibujo se mueve solo mientras hay sonido; en reposo, y con el ajuste de
movimiento reducido de tu sistema, es una imagen fija de los valores actuales. La velocidad se ajusta con su perilla o con un
mapeo, no arrastrando la pantalla.

## Audios en streaming

Un audio **en streaming** (que suena mientras se descarga, sin cargarse entero) suena solo como cinta: Pitch, Quantize, los
controles de Character y Stretch quedan bloqueados (sus valores guardados se conservan), y Speed va solo hacia delante. En un
teléfono, Speed se queda en 100 %. **Cargar el audio completo**, en el módulo, lo desbloquea todo. La pantalla sigue
lo que suena: un audio en streaming siempre muestra el casete.

## Pruébalo

- **Media velocidad, mismo tono.** **Stretch**, Speed **50 %**: el audio suena a la mitad de tempo y el tono se queda donde estaba.
- **Una parada de cinta en un eje.** **Tape**, y mapea **Speed & pitch** a un eje de 100 % a 0 %: el audio frena y cae como un tocadiscos que se apaga.
- **Una canción en otra tonalidad.** **Stretch**, **Quantize** encendido, Pitch **+2 st**, **Keep formants** encendido: la voz sube un tono y sigue sonando como ella misma.
- **Hacia atrás.** Speed por debajo de 0: en **−100 %** el audio suena al revés a su propio tempo.

## Mapeo

Speed, Pitch, Formant, Tonality y Level se pueden mapear a los ejes del Orbitador, y los interruptores a
sus botones: mira [Editar](/docs/orbiters/edit).
