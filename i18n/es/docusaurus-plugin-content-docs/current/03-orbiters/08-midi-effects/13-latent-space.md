---
title: Latent space
sidebar_position: 1.8
sidebar_custom_props:
  icon: Sparkles
---

**Latent Space** toca loops creados por pequeños modelos entrenados: un ritmo de batería, una melodía o
varias voces que suenan juntas, de dos o cuatro compases. Cada modelo ha aprendido un espacio de loops, y los ejes **X**, **Y** y **Z** del Orbitador mueven un
punto por él, así que al inclinar el Planeta el loop se transforma: más denso, más escaso, un shuffle, un salto. El mismo
lugar toca siempre el mismo loop, así que puedes volver a encontrar un gesto que te gustó.

Es un **generador**: va el primero de la cadena de un Orbitador, antes de los efectos MIDI y del instrumento, y una
dimensión tiene como máximo uno. Toca mientras el transporte está en marcha. Cuando un loop merece la pena, envíalo
**Al piano roll** y edítalo a mano.

## El modelo

Un menú reúne todos los modelos, según lo que crean:

| Clase | Estilos |
|---|---|
| **Percusión** | **Groove** (rock, latin, funk y jazz de baterías reales) · **House** (house y techno de bombo a negras) |
| **Melodía** | **Bach** (líneas al estilo de J. S. Bach) |
| **Voces** | **Blue Ring** (batería, acordes, un bajo caminante y una melodía, a la manera del jazz) |

Los estilos nuevos aparecen en el menú a medida que se publican. Al cambiar de modelo el punto se queda donde está
y el loop del modelo nuevo suena desde el paso siguiente. La percusión toca las teclas de batería de General MIDI (bombo,
caja, hi-hats, toms, crash, ride); la tecla de cada pista se puede cambiar en **Lanes** para que encaje con otro kit.

La primera vez que un modelo suena en un dispositivo se descarga (unos cientos de kB, más, una sola vez, lo que hace funcionar los
modelos); después también suena sin conexión. Hasta entonces la pantalla dice **Loading model**.

## Voces

Un modelo de **Voces** toca varias voces desde un solo punto del espacio: Blue Ring tiene batería, acordes, bajo
y una melodía, y encajan porque el mismo punto las crea todas. Un solo Latent Space las toca
todas, y envía cada voz a una <Term id="world-dimension">dimensión</Term> propia, donde la tocan el
instrumento y los efectos de esa dimensión.

- **Dónde suena cada voz:** junto al nombre de cada una (en el panel, y al lado de su pista en la superficie
  de juego), su menú elige **I**, **II**, **III** o **Apagado**. Un modelo recién elegido toca su primera voz
  donde está el generador; las demás empiezan apagadas.
- **Las otras dimensiones no necesitan generador.** Dales un instrumento y efectos; la voz llega como
  notas, igual que desde el piano roll. Un Arpeggiator puesto ahí la arpegia, así que los acordes que recibe se convierten en una
  figura.
- **Lo que no puede recibir una voz** aparece atenuado y con su motivo: una dimensión encabezada por un módulo que crea sus propias
  notas (un Drum Sequencer, un Step Sequencer, un Axis Notes u otro Latent Space), o una cuyo
  instrumento no toca notas.
- **Un solo generador las dirige todas.** Sus X, Y y Z, Temperature, Variation, Density, Accent, Length,
  Rate y Octave mueven todas las voces, suenen donde suenen.
- **Los acordes** suenan como un pad mantenido: todas sus notas a la vez, alrededor del do central, tanto tiempo como el
  modelo los mantenga.
- **Su pantalla y su superficie muestran todas las voces a la vez**, una pista para cada una. En la pantalla, las rayas del
  final de una pista dicen dónde suena (una para I, dos para II, tres para III); una voz apagada se ve tenue.
- El piano roll de una dimensión suena junto con las voces que recibe. Un modelo de una sola voz no tiene menús de voz.

## Space

| Control | Qué hace |
|---|---|
| **X**, **Y**, **Z** | Dónde está el punto: 0 % es el loop más típico del modelo, ±100 % sus extremos. Mapéalos a los ejes, arrastra la cruz en la pantalla, o el pad de la superficie de juego (Z es la tira de debajo). |

## Toma y forma

| Control | Qué hace |
|---|---|
| **Temperature** | Con cuánta libertad se dibuja el loop. **50 %** es la propia del modelo. Más bajo toca su loop más probable (la percusión, recta en la cuadrícula al 0 %); más alto es más suelto y sorprendente (la percusión sortea golpes de más y su feeling). |
| **Variation** | Otra toma del mismo lugar: otros sorteos del mismo loop (en percusión, con Temperature por encima del 50 %). |
| **Length** | Cuánto del loop suena, una y otra vez: 1 tiempo, 2 tiempos, 1 compás, 2 compases o, en un modelo de Voces, los 4 compases. |
| **Rate** | Cuánto dura un paso del loop: **1/16** como se hizo, **1/8** a media velocidad. O [los golpes de otra dimensión](./14-another-dimension.md): la nota siguiente del loop en cada golpe. |
| **Density** | Percusión: más golpes hacia arriba, solo los más seguros hacia abajo. 0 % toca los golpes propios del modelo. |
| **Accent** | Melodía: cuánto siguen las notas los acentos de un batería. 0 % toca todas las notas con la misma velocidad. |

Una melodía sigue la tonalidad y la escala del Orbitador (**Follow**, encendido al cargar): el modelo toca en mayor o
menor según corresponda, y un Orbitador pentatónico recibe una línea pentatónica. Apaga Follow para elegir una fundamental y una
escala propias; **Octave** mueve la línea por octavas.

## Spots

16 pads que guardan lugares del espacio, como los patrones de un secuenciador: toca **Guardar** y después un pad (o
Ctrl + clic en un pad) para guardar dónde está el punto; toca un pad guardado para volver ahí. Los Spots son parte de la
interpretación y se guardan con las capturas.

## Al piano roll

**Al piano roll** escribe el loop que suena ahora en el piano roll de la dimensión (reemplaza el clip:
la percusión, como notas en las teclas de batería) y apaga el generador, así que el piano roll toca las mismas
notas, listas para editar. Vuelve a encender el generador para regresar al loop en vivo.

## De dónde vienen los modelos

Todos los modelos aprendieron de música que se puede compartir:

- **Groove** y **House**: el Groove MIDI Dataset de Jon Gillick, Adam Roberts, Jesse Engel, Mark
  Rubin y Peter Barhoum, Google Magenta (2019), [CC BY 4.0](https://magenta.tensorflow.org/datasets/groove).
  House también aprendió de loops propios de Plantasia Space.
- **Blue Ring**: música escrita para él con las reglas del estilo de Plantasia Space; sin música de fuera.
- **Bach**: ediciones del [Mutopia Project](https://www.mutopiaproject.org), de dominio público y CC BY
  3.0. Las piezas con CC BY 3.0, con quienes las transcribieron:
  - Concierto de Brandeburgo n.º 1 (primer movimiento, Allegro), BWV 1046, transcrito por Ben Stewart
    ([pieza 1136](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1136)).
  - Una pieza de J. S. Bach transcrita por Hermógenes Hebert Pereira Oliveira
    ([pieza 1902](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1902)).

Los créditos están en esta página; el menú de modelos muestra solo los modelos.
