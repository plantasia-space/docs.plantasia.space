---
title: Blur
sidebar_position: 1
sidebar_custom_props:
  icon: Wind
---

El **Blur** desenfoca el cielo alrededor de un cuerpo mientras el sonido suena, y lo enfoca cuando el sonido se apaga: las
estrellas se estiran en trazos y vuelven a su punto. El cuerpo
en sí sigue nítido. Funciona en una <Term id="world-dimension">dimensión del Mundo</Term>, en una
<Term id="moon">Luna</Term> o en la <Term id="star">Estrella</Term>, y desenfoca alrededor del cuerpo en el que está.

![El Blur en un Mundo: las estrellas se estiran hacia fuera desde el Mundo, que sigue nítido.](/img/orbiters/visual-modules/blur.jpg)

Es el visual de las reverbs: con **Visuales automáticos** encendido, añadir una [Reverb o una One Reverb](/docs/orbiters/audio-effects/reverb)
añade un Blur a la misma dimensión. También puedes añadirlo solo con **Módulo visual +**. En los dos casos
es un módulo aparte: sigue el sonido de su cuerpo, haya o no una reverb.

:::tip[Sigue al sonido]

Un Blur carga escuchando a su propio cuerpo, con **Sensibilidad** al 100 %: se ve solo tanto como suena
ese sonido, y nada en silencio. Sube rápido con el sonido y se suelta despacio, como una cola. Baja la
Sensibilidad para conservar algo de desenfoque suene lo que suene.

:::

## Controles

| Control | Qué hace |
|---|---|
| **Amount** | Cuánto se desenfoca el cielo. 100 % al cargar; al 0 % no se ve nada. |
| **Room** | El tamaño de la sala: una pequeña desenfoca un poco incluso con el sonido a tope, una grande desenfoca todo el cielo. 50 % al cargar. |
| **Reach** | A qué distancia del cuerpo crece el desenfoque: bajo lo deja pegado al cuerpo, alto lo extiende por el cielo. 10 … 60 %, 30 % al cargar. |

Entrada de sonido, Sensibilidad y En pausa son iguales que en todo
[módulo visual](/docs/orbiters/visual-modules).

## Conviene saber

- En reposo no cuesta nada: la imagen se dibuja como si el módulo no estuviera.

## Mapeo

Amount, Room y Reach se pueden mapear cada uno a los ejes de la dimensión: mira [Editar](/docs/orbiters/edit).
Con Room en el mismo eje que el Decay de una reverb, la imagen se abre con la cola.
