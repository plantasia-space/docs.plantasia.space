---
title: Tocar con los golpes de otra dimensión
sidebar_position: 1.9
sidebar_custom_props:
  icon: Waypoints
---

El **Rate** de un generador puede seguir a otra <Term id="world-dimension">dimensión</Term> del mismo
Orbitador en lugar de a una figura. Escribe una melodía en el Step sequencer del Mundo II y elige
**I · Kick** como su Rate: la melodía avanza un paso con cada bombo, así que toca el ritmo de la batería y
no se separa de ella, haga lo que haga. Añade el hi-hat abierto y avanza más rápido donde están los hi-hats.

No hay nada nuevo que aprender: es una sección más de la lista de Rate que ya conoces.

## Quién sigue, quién dirige

| Módulo | Sigue (su Rate) | Dirige (lo que toca) |
|---|---|---|
| **Step sequencer** | sí: el paso siguiente en cada golpe | sí: cada nota que toca |
| **Arpeggiator** | sí: su nota siguiente en cada golpe | no |
| **Axis notes** | sí: sus notas caen en los golpes | no |
| **Latent space** | sí: la nota siguiente del loop en cada golpe | sí: la percusión por pistas, una melodía cada nota, un modelo de Voces por sus voces |
| **Drum sequencer** | no (conserva su propia cuadrícula) | sí: por voz (Kick, Snare, Closed hat …) |

- La fuente es siempre **otra** dimensión del mismo Orbitador, nunca la del propio generador.
- Un generador que sigue a otro **no** es a su vez una fuente: elige directamente la batería.

## Elegir una fuente

Abre **Rate**: en la <Term id="play-surface">superficie de juego</Term> del módulo, o en el Studio, donde
Rate es un menú en el panel del módulo. La lista muestra primero las figuras, y después **Desde otra
dimensión**, una fila por cada dimensión que puede dirigir, con el número que le da el Orbitador:

- **Drum sequencer** y **Latent space · Percusión**: sus pistas. Toca una para seguirla, y toca
  más para añadirlas ("Kick + Open hat"). Al quitar la última pista iluminada vuelve a la figura.
- **Step sequencer** y **Latent space · Melodía**: **Cada nota**.
- Una dimensión que toca **Voces** de un Latent space: bajo esa dimensión, con el nombre de sus voces
  (**Chords+Bass · desde I**), **Cada nota** (un acorde cuenta una vez); la voz de batería sola, por pistas.

Cerrado, el botón dice a qué sigue: **I · Kick+Snare**, y **+2** cuando hay más pistas iluminadas. La esquina Rate
de la pantalla dice lo mismo. Elige una figura para volver a ella.

## Qué hace un golpe

La fuente decide **cuándo**, el que la sigue decide **qué**: cada golpe toca su nota siguiente.

- **Step sequencer**: cada golpe toca su siguiente paso **encendido**, saltando los silencios, en su Direction y
  desde Start; Euclid elige qué pasos están encendidos, como en la cuadrícula. La **Length** de un paso se mide
  hasta el golpe siguiente: 1 dura hasta él, 0.5 la mitad de ese hueco. Chance todavía puede saltarse un golpe.
- **Arpeggiator**: su nota siguiente en cada golpe. **Restart** sigue en el compás: el primer golpe en la línea que marca, o después de
  ella, vuelve a empezar la figura.
- **Axis notes**: con **Repeat on hits** (encendido al cargar), cada golpe toca la nota en la que está la entrada
  Pitch, así que una entrada quieta la repite con el ritmo de la fuente y moverla cambia el tono. Apagado, solo
  suena al llegar a una nota nueva, en el golpe siguiente.
- **Latent space**: cada golpe toca la nota siguiente del loop, saltando los silencios, con la velocidad del loop,
  durante el tiempo hasta el golpe siguiente (dos tiempos como mucho). Con una figura, su **Rate** toca
  el loop a otra velocidad (**1/16** como se hizo, **1/8** a media velocidad).

## Avanzar con los golpes o Sonar con los golpes

Cuando ya hay una fuente elegida, la lista muestra dos maneras de seguirla:

- **Avanzar con los golpes** (así empieza): cada golpe toca la nota siguiente, como arriba. El que sigue
  avanza al paso de la fuente; su propia figura espera.
- **Sonar con los golpes**: el que sigue conserva su figura, sus notas y sus silencios, como si
  no siguiera a nadie. Un paso suyo suena solo cuando uno de los golpes de la fuente cae dentro, así que
  una nota suena donde tocan los dos, y un silencio de cualquiera sigue siendo un silencio. La figura sigue elegida en la
  lista y se puede cambiar; el botón dice las dos cosas (**1/16 · I · Kick**).

Mientras un generador sigue golpes, **Swing** no hace nada (los golpes traen su propio feeling) y se queda puesto
para cuando vuelva a una figura.

Los golpes son los que suenan de verdad: cuando la fuente se salta uno (por su Chance, su Euclid, una voz
silenciada), el que la sigue también se lo salta. Para añadir más probabilidad, usa su propia Chance.

## En una sala y después de un salto

El paso que toca el que sigue es el número de golpes de la fuente **desde el tiempo 0**, nunca una cuenta desde que
empezó. Todos en una <Term id="room">sala</Term>, quien llega tarde y un salto en la línea de tiempo
caen en el mismo paso.

## Cuando la fuente se va

Si la fuente se apaga, se quita o empieza a su vez a seguir a otra, el que la sigue toca con su
última figura. Su elección queda guardada y se ve atenuada ("I · Kick · apagado"); vuelve a seguirla en cuanto
la fuente regresa.
