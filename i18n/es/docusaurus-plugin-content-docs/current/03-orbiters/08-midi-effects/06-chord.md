---
title: Chord
sidebar_position: 6
sidebar_custom_props:
  icon: Piano
---

**Chord** convierte cada nota que tocas en un acorde de hasta seis notas. Toca con un dedo, oye un acorde:
novenas bajo una línea de un dedo, una guitarra rasgueada en cada paso de una secuencia, stabs de house a partir de una
línea de bajo.

Es un efecto MIDI: va en la cadena de un Orbitador antes del instrumento, después del generador si
hay uno. Siempre toca en la tonalidad del Orbitador (la tonalidad y la escala de la barra de transporte): para tocarlo
en otra tonalidad, pon **Pitch** o **Scale** antes.

:::tip[Carga en silencio]

Chord carga con Level al 0 %, así que añadirlo no cambia nada hasta que subes Level: solo suena la nota que
tocas.

:::

<ModulePicture
  src="/img/orbiters/midi-effects/chord.jpg"
  alt="Chord tal como carga, en el juego Triads con el acorde de C a la vista: la pantalla Keys bajo los doce acordes del juego, después Chord (Set, Capture, el juego y Notes), Voicing (Level, Tilt, Invert) y Strum."
  dots={[[1, 14.1, 65], [2, 9.6, 83], [3, 24.4, 83], [4, 26, 65], [5, 42.7, 83], [6, 57.5, 83], [7, 72.4, 83], [8, 90.5, 83], [9, 94, 65], [10, 50, 12.5]]}
/>

## Chord

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Source** | **Set** toca un acorde guardado para cada nota; **In key** construye el acorde sobre la escala del Orbitador. Con Set, cada una de las doce notas de la octava tiene su propio acorde, contado desde la fundamental del Orbitador: subir por las teclas blancas recorre una progresión, y el juego entero se mueve cuando el Orbitador cambia de tonalidad. Con In key, una melodía en do mayor toca C major, D minor, E minor… y sigue a la escala cuando cambia. |
| <Dot>2</Dot>**Set** o **Shape** | Elige el juego de acordes (con Set), o la forma del acorde (con In key: una tríada, una séptima, una novena…), en el mismo sitio. |
| <Dot>3</Dot>**Notes** | Cuántas notas toca cada acorde, de 2 a 6. Un acorde con más notas pierde las de arriba. |
| <Dot>4</Dot>**Capture** | Con Set: enciéndelo y mantén un acorde, en las teclas o en un teclado MIDI. Al soltar, se guarda en el acorde que estás editando, contado desde su nota más grave, y Capture se apaga. |

### Los juegos

| Juego | Qué toca |
| -- | -- |
| **Triads** | la tríada propia de la tonalidad en cada una de sus notas |
| **Sevenths** | acordes de séptima, abiertos: fundamental y séptima abajo, la tercera y la quinta una octava arriba |
| **Ninths** | novenas de neo-soul, anchas y suaves |
| **Minor pop** | tríadas menores con la octava, y un V mayor para volver a casa |
| **House** | una novena menor en cada nota: 4 notas tocan una séptima menor, 5 la novena |
| **Gospel** | novenas y sextas mayores, una decimotercera de dominante, acordes disminuidos de paso |
| **Fifths** | quintas apiladas en cada nota: abierto, post-rock |
| **Quartal** | cuartas apiladas en las notas de la tonalidad |

Una nota fuera de la tonalidad toca un acorde de paso. La nota que tocas es siempre la más grave de su acorde. Después de una edición en la
pantalla, el juego dice **Custom**.

Cada nota del acorde usa una de las 16 voces del instrumento; la pantalla dice cuándo baja **Voices** para que
quepan.

## Voicing

| Control | Qué hace |
|---|---|
| <Dot>5</Dot>**Level** | Lo fuerte que suenan las notas añadidas, como parte de la nota que tocaste. |
| <Dot>6</Dot>**Tilt** | Equilibra el acorde. Hacia arriba da brillo a las notas agudas y suaviza las graves; hacia abajo, al revés. |
| <Dot>7</Dot>**Invert** | Inversiones. +1 sube una octava la nota más grave (C E G pasa a E G C), +2 las dos más graves; −1 baja la más aguda. Más allá del tamaño del acorde, el acorde entero se mueve una octava. |

## Strum

| Control | Qué hace |
|---|---|
| <Dot>8</Dot>**Strum** | El tiempo entre dos notas del acorde, hasta 500 ms. Abajo del todo dice **0 ms**: el acorde entero a la vez. |
| <Dot>9</Dot>**Order** | Hacia arriba (la nota más grave primero) o hacia abajo. |

Todas las notas del acorde acaban con la tecla: un toque rápido con un rasgueo largo toca solo sus primeras notas, como en una
guitarra. Un cambio en cualquier control suena desde el acorde siguiente: uno que ya suena conserva sus notas.

## La pantalla

<Dot>10</Dot>**Keys.** Dos octavas de teclas, que siguen al acorde, bajo una fila con los doce acordes del juego, uno por
cada nota de la octava desde la fundamental (una línea marca el de la fundamental).

- La tecla que tocas tiene un anillo y una marca. Las notas que salen son puntos, más grandes cuanto más fuertes (Tilt
  se ve como el tamaño del punto). Un anillo abierto es una nota a la que el rasgueo aún no ha llegado.
- En la fila, el acorde que suena está relleno y el que se edita, con contorno; una barra en el pie de cada uno muestra
  su tamaño.
- El número de la izquierda dice cuántas notas suenan: es una lectura.

### Tócala

La pantalla se puede tocar. **Toca un acorde** de la fila para oírlo y elegirlo para editar; **toca una tecla**
para oír esa nota por el acorde. Para editar un juego (con Set), **toca una tecla con Mayús, o mantenla pulsada**, para añadirla
al acorde que estás editando o quitarla, hasta seis notas; cada edición es un paso de deshacer. Las dos
**flechas de octava** de debajo de las teclas las mueven una octava abajo o arriba, para llegar a una nota más allá (hasta
dos octavas desde la tecla). Elegir otro acorde devuelve las teclas a él; mientras suena una nota,
la siguen.

### Las esquinas

**Level** es el medidor de abajo a la izquierda; **Strum** (arriba) y **Tilt** (abajo) son las escaleras de
la derecha. Arrastra uno hacia arriba o hacia abajo; doble clic lo devuelve a su valor de entrada.

Si no suena nada, las teclas muestran el acorde que estás editando a nivel completo, así que ves su forma incluso
con Level al 0 %. En el cajón más pequeño la pantalla se esconde: el juego conserva lo que pusiste.

## Pruébalo

- **Acordes con un dedo.** Source **In key**, con la tonalidad del Orbitador puesta: Notes **3**, Level **80 %**. Cada tecla toca la tríada de su grado, así que nada cae fuera de la tonalidad.
- **Un acorde rasgueado.** Strum **40 ms**, Order hacia **arriba**, Notes **4**: las notas llegan una tras otra, como una mano por las cuerdas.
- **Tu propio acorde.** Source **Set**, **Capture** encendido, y mantén un acorde: se convierte en el acorde de esa nota del juego.
- **Una disposición más ancha.** Invert **+1** o **+2** para subir una octava las notas más graves, y Tilt hacia arriba para destacar las agudas.

## Mapeo

Los <Term id="axis">ejes</Term> pueden mover **Level**, **Tilt**, **Invert**, **Strum** y **Shape**: haz
entrar el acorde bajo la nota que tocas, lleva las inversiones teclado arriba o abre un rasgueo. Un botón puede
cambiar **Source** y **Order**. **Notes** cambia las voces del instrumento, así que no se puede mapear, y
el juego se edita en la pantalla.

## En una sala

El dispositivo de cada jugador de una <Term id="room">sala</Term> crea los acordes a partir de las notas que oye, con el mismo juego y la misma tonalidad.
