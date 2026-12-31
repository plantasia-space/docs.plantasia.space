---
title: Pitch
sidebar_position: 9
sidebar_custom_props:
  icon: MoveVertical
---

**Pitch** transpone las notas: todo una quinta arriba, un bajo una octava abajo, una línea movida tres
grados hacia arriba en la tonalidad. También mantiene las notas dentro de un **rango**, para que una parte transpuesta nunca acabe demasiado
aguda o demasiado grave para su instrumento.

Es un efecto MIDI: va en la cadena de un Orbitador antes del instrumento, después del generador si hay
uno. Un cambio se aplica a todas las notas que empiezan después: una nota que ya suena conserva su tono.

:::tip[Carga neutro]

Pitch carga con Transpose en 0 y el rango completo: todas las notas pasan como llegaron.

:::

<TryModule module="pitch" set="semitones:7" source="piano">
<ModulePicture
  src="/img/orbiters/midi-effects/pitch.jpg"
  alt="Pitch a +7 st, Fold, rango completo: la pantalla Semitones con su escalera, después Pitch (st o deg, Transpose) y Range (Block, Fold o Limit, Lowest, Range)."
  dots={[[1, 41, 58.2], [2, 21.7, 80], [3, 45, 63.9], [4, 51.3, 82.9], [5, 74.8, 82.9], [6, 50, 12.5]]}
/>
</TryModule>

## Pitch

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**st** o **deg** | Lo que cuenta Transpose. **st** (al cargar) son semitonos. **deg** son grados de la escala del Orbitador, así que una línea transpuesta sigue en la tonalidad: +2 deg toca cada nota una tercera más arriba, mayor o menor según la escala. Cada unidad conserva su propio Transpose. |
| <Dot>2</Dot>**Transpose** | Cuánto se mueve cada nota, −48 … +48 st o −28 … +28 deg. |

## Range

| Control | Qué hace |
|---|---|
| <Dot>3</Dot>**Block**, **Fold** o **Limit** | Qué hace una nota fuera del rango. **Block**: no suena. **Fold** (al cargar): se mueve por octavas enteras hasta quedar dentro, así que conserva su nombre. **Limit**: suena en el borde más cercano del rango. |
| <Dot>4</Dot>**Lowest** | La nota más grave que sale. |
| <Dot>5</Dot>**Range** | Cuántos semitonos por encima de Lowest pueden llegar las notas. En 127 (al cargar) el rango es el teclado entero. |

## La pantalla

<Dot>6</Dot>**La escalera.** Una octava como una escalera: el anillo es la nota que entró, la
bola brillante es donde cae, y el arco es el movimiento entre las dos. Las dos columnas de la derecha son el
teclado entero, iluminado donde pueden salir notas. La palabra de encima dice qué le pasó a la última nota:
**In range**, **Folded**, **Limited** o **Blocked** (**Neutral** mientras Pitch no cambia nada).

### Las esquinas

- **Transpose** es el número de arriba a la izquierda: arrástralo hacia arriba o hacia abajo (en semitonos o grados, según
  la unidad).
- **Range mode** (abajo a la izquierda) es una fila de puntos: toca para pasar al siguiente (Block, Fold o Limit).
- **Top** (la columna de arriba a la derecha) es la nota más aguda que sale, y **Lowest** (la de abajo)
  la más grave: arrástralas hacia arriba o hacia abajo. Top pone Range por ti, como Lowest más Range.

Doble clic en uno lo devuelve a su valor de entrada.

## Pruébalo

- **Una quinta arriba.** Transpose **+7 st**: todo suena una quinta más arriba.
- **Terceras en la tonalidad.** **deg**, Transpose **+2**, con la tonalidad del Orbitador puesta.
- **Un bajo que sigue siendo un bajo.** Lowest **C1**, Range **24 st**, **Fold**: toques lo que toques sale en esas dos octavas.
- **Un cambio de tonalidad en un eje.** Mapea **Transpose** en **st** de 0 a +5: la parte entera sube una cuarta a medida que el eje se aleja del reposo.

## Mapeo

Los <Term id="axis">ejes</Term> pueden mover **Transpose** (el de cada unidad), **Lowest** y **Range**. Los botones
pueden cambiar la unidad.

## En una sala

Todos los jugadores de una <Term id="room">sala</Term> oyen las mismas notas movidas de la misma manera.
