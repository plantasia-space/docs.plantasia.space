---
title: Lens
sidebar_position: 2
sidebar_custom_props:
  icon: Aperture
---

La **Lens** cambia el objetivo con el que se ve el Orbitador. No dibuja nada: abre y cierra el
campo de visión, y desliza la imagen hacia un lado. Añádela con **Módulo visual +** en cualquier cuerpo; ningún
módulo de sonido la trae.

<IsoFigure name="orbiters/lens" label="La cámara del Orbitador en la cubierta de su casco: un barril de objetivo que entra y sale, dos líneas sobre la cubierta para el campo de visión, un carro transversal bajo la cámara, y una consola con una perilla y un visor.">
  Pasa por encima de la cámara: a lo ancho para Width, arriba y abajo para Shift.
</IsoFigure>

Piensa en la Lens como la cámara del propio Orbitador, atornillada a su casco:

| En la cámara | En el módulo Lens |
|---|---|
| **El barril del objetivo** entra y sale | **Width**: hacia dentro, el objetivo se abre y el Mundo se aleja; hacia fuera, se cierra y el Mundo se agranda |
| **Las dos líneas de la cubierta** | el campo de visión, tan ancho como abierto está el objetivo |
| **El carro transversal** bajo la cámara | **Shift**: la cámara va hacia un lado y la imagen se desliza hacia el otro |
| **La perilla de la consola** | **Amount**: cuánto mueven Width y Shift el objetivo |
| **El visor** de la consola | lo que ves: el Mundo, más grande o más pequeño, a un lado o al otro |

A tope, Width abre el objetivo hasta 20° o lo cierra hasta 14°, y Shift desliza la
imagen hasta un 12 % del encuadre. La línea bajo la imagen dice qué hace el objetivo en ese momento.

:::note[Carga sin hacer nada]

Con **Width** y **Shift** al 0 % la vista es la del propio Orbitador. Gira uno de los dos, o mapéalo a un
<Term id="axis">eje</Term>, para verla.

:::

## Controles

| Control | Qué hace |
|---|---|
| **Width** | El campo de visión. Por encima del 0 % el objetivo se abre y el mundo se aleja en el espacio; por debajo del 0 % se cierra y el mundo se agranda. −100 … 100 %. |
| **Shift** | Desliza la imagen hacia un lado: por encima del 0 % a la derecha, por debajo a la izquierda. −100 … 100 %. |
| **Amount** | Cuánto mueven Width y Shift el objetivo. 100 % al cargar; al 0 % la vista es la del propio Orbitador. |

Entrada de sonido, Sensibilidad y En pausa son iguales que en todo
[módulo visual](/docs/orbiters/visual-modules). Con la Sensibilidad subida, el objetivo se mueve solo tanto como
suena el sonido, así que respira con lo que se oye.

## Conviene saber

- Cambia solo el objetivo: dónde está la cámara y hacia dónde mira siguen igual.
- De vuelta al 0 %, la vista es otra vez exactamente la del Orbitador.
- El objetivo se mueve un poco menos con los gráficos en bajo, donde un gran vaivén en una pantalla pequeña
  resulta incómodo.

## Mapeo

Width, Shift y Amount se pueden mapear cada uno a los ejes de la dimensión: mira [Editar](/docs/orbiters/edit).
Con Shift en el mismo eje que el Pan de un panner, la imagen sigue al sonido de lado a lado.
