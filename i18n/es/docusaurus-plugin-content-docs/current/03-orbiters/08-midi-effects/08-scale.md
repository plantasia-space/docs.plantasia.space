---
title: Scale
sidebar_position: 8
sidebar_custom_props:
  icon: KeyboardMusic
---

**Scale** mantiene las notas en una tonalidad: una nota fuera de la escala pasa a una nota de la escala, o no
suena. Toca cualquier tecla y nada suena mal; ponlo después de un [Random](/docs/orbiters/midi-effects/random)
o de un generador y su línea se queda en la tonalidad.

Es un efecto MIDI: va en la cadena de un Orbitador antes del instrumento, después del generador si hay
uno. Un cambio se aplica desde la nota siguiente.

:::tip[Cómo carga]

Scale carga tocando en la tonalidad del Orbitador: mueve las notas de fuera a la más cercana de ella. Si el Orbitador no tiene escala,
todas las notas están dentro, así que no cambia nada; en cuanto el Orbitador tiene una tonalidad, Scale sujeta las notas a ella.

:::

<TryModule module="scale" set="followTonality:off,scale:minor,root:9" source="piano">
<ModulePicture
  src="/img/orbiters/midi-effects/scale.jpg"
  alt="Scale en su propio la menor: la pantalla Notes, después Tonality (Follow, el menú Scale, Root y las teclas), Snap con Transpose, y Acts on (Lowest, Range)."
  dots={[[1, 4, 57.3], [2, 37.8, 51.5], [3, 13.1, 79.6], [4, 38.5, 67], [5, 58, 60.8], [6, 67.1, 83.3], [7, 81.3, 69.1], [8, 81.3, 81.9], [9, 50, 12.5]]}
/>
</TryModule>

## Tonality

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Follow** | Encendido (al cargar), Scale toca en la tonalidad y la escala del Orbitador y las sigue cuando cambian. Apagado, tiene una fundamental y una escala propias, y aparecen los tres controles siguientes. |
| <Dot>2</Dot>**Scale** | Su propia escala, de un menú de 35 (Major, Minor, los modos, pentatónicas, blues y más), o **User**. |
| <Dot>3</Dot>**Root** | Su propia fundamental, de C a B. |
| <Dot>4</Dot>**Las teclas** | Una octava desde la fundamental, con las notas de la escala iluminadas. Toca una tecla para meterla o sacarla: la escala pasa a ser **User**. La fundamental siempre está dentro. |

## Snap

<Dot>5</Dot>**Snap** es adónde va una nota fuera de la escala:

| Snap | Una nota fuera de la escala |
|---|---|
| **Nearest** (al cargar) | va a la nota de la escala más cercana; justo entre dos, baja |
| **Down** | va a la nota de la escala que tiene debajo |
| **Up** | va a la nota de la escala que tiene encima |
| **Block** | no suena |

<Dot>6</Dot>**Transpose** mueve todas las notas sobre las que actúa Scale antes del ajuste, −36 … +36 st, así que el resultado
sigue en la escala.

## Acts on

<Dot>7</Dot>**Lowest** y <Dot>8</Dot>**Range** ponen sobre qué notas de entrada trabaja Scale: desde Lowest,
hasta Range semitonos por encima. Las notas de fuera pasan intactas, así que una línea de bajo en las teclas graves puede seguir
libre mientras las agudas se sujetan a la escala.

## La pantalla

<Dot>9</Dot>**La tira.** Una octava en trece casillas, de la fundamental a la izquierda a la fundamental a la
derecha; las casillas con el contorno brillante son las notas de la escala. Una nota entra como un punto encima de su
columna, cae y se desliza de lado hasta la casilla donde se queda. Con **Block**, una nota que no suena
deja una cruz.

### Tócala

**Toca una casilla** para oír esa nota por Scale. Con la escala User, **toca una casilla con Mayús, o mantenla pulsada**,
para meter o sacar esa nota (nunca la fundamental; no mientras sigue al Orbitador).

### Las esquinas

- **Transpose** es el número de arriba a la izquierda: arrástralo hacia arriba o hacia abajo.
- **Scale** es la escalera de arriba a la derecha: arrastra para recorrer las escalas. Su primer paso, **Orbiter**,
  toca en la tonalidad del Orbitador y la sigue; cualquier otro es propio de Scale.
- **Root** (abajo a la izquierda) es una fila de doce puntos: toca para pasar al siguiente. Mientras sigue al Orbitador es
  solo una lectura, la fundamental del Orbitador.
- **Snap** (abajo a la derecha) es una fila de puntos: toca para pasar al siguiente (la más cercana, abajo, arriba o no suena).

Doble clic en un número lo devuelve a su valor de entrada.

## Pruébalo

- **Nada suena mal.** Con la tonalidad del Orbitador puesta, añade Scale delante de cualquier instrumento y toca con libertad: todas las teclas caen en la escala.
- **Su propia tonalidad.** **Follow** apagado, Root **A**, Scale **Minor**: esta dimensión se queda en la menor haga lo que haga el Orbitador.
- **Solo las notas de la escala.** Snap **Block**: las teclas fuera de la escala no suenan, así que un glissando toca la escala y nada entre medias.
- **Una línea errante, siempre en la tonalidad.** Pon Scale después de un Random en semitonos: los saltos siguen siendo al azar y las notas se quedan en la tonalidad.

## Mapeo

Los <Term id="axis">ejes</Term> pueden mover **Transpose**, **Lowest** y **Range**; los botones pueden cambiar
**Follow**. La fundamental y la escala son elecciones, nunca van en un eje.

## En una sala

Todos los jugadores de una <Term id="room">sala</Term> oyen las mismas notas movidas de la misma manera: el ajuste depende solo de la nota y de la escala.
