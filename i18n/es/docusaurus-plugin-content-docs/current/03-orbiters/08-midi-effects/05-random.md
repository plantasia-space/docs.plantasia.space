---
title: Random
sidebar_position: 5
sidebar_custom_props:
  icon: Dices
---

**Random** mueve una nota arriba o abajo, al azar: un arpegio que a veces salta una octava, una línea de pasos
que se desvía un grado arriba o abajo en la tonalidad, un bajo que alterna entre la fundamental y la quinta. Con poca
probabilidad añade alguna variación suelta; con mucha se convierte en una melodía nueva construida sobre la anterior.

Es un efecto MIDI: va en la cadena de un Orbitador antes del instrumento, después del generador si
hay uno. Un cambio se aplica desde la nota siguiente: una nota que ya suena conserva su tecla, y su
final suena ahí.

:::tip[Carga sin hacer nada]

Random carga con Chance al 0 %: todas las notas pasan exactamente como entraron. Sube Chance y las notas empiezan
a saltar una octava arriba o abajo.

:::

<TryModule module="random" set="chance:50" source="piano">
<ModulePicture
  src="/img/orbiters/midi-effects/random.jpg"
  alt="Random con Chance al 50 %, ± 12 st: la pantalla del sueño, después Draw (Random o Alternate, Chance, Choices) e Interval (+, − o ±, Follow, Interval)."
  dots={[[1, 12.1, 82.9], [2, 33, 82.9], [3, 4.5, 63.9], [4, 48.5, 63.9], [5, 72.2, 82.9], [6, 78.5, 63.9], [7, 50, 14.2]]}
/>
</TryModule>

## Draw

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Chance** | La probabilidad de que una nota se mueva. Al 0 % no se mueve ninguna; al 100 % se mueven todas. |
| <Dot>2</Dot>**Choices** | En cuántos intervalos puede caer una nota movida, hacia cada lado. Con Choices 3 y un intervalo de 12 st, una nota puede moverse una, dos o tres octavas. |
| <Dot>3</Dot>**Random** o **Alternate** | Cómo elige su movimiento una nota. **Random** sortea uno de los movimientos para cada nota. **Alternate** los toma por turnos: arriba, abajo, más arriba, más abajo… Las notas de un acorde ocupan lugares sucesivos, así que el acorde se abre. |

La luz junto a **Draw** parpadea cuando se acaba de mover una nota.

## Interval

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**+**, **−** o **±** | Hacia dónde se mueve una nota. **±** (al cargar) la mueve hacia cualquier lado, así que una línea que gira sobre sí misma conserva su registro. |
| <Dot>5</Dot>**Interval** | Un paso del movimiento. En semitonos (1 … 24 st, 12 st al cargar: una octava) o, con Follow encendido, en grados de la escala (1 … 14 deg, 7 deg al cargar). |
| <Dot>6</Dot>**Follow** | Encendido, el intervalo cuenta grados de la escala del Orbitador, así que una nota movida sigue en su tonalidad. Apagado (al cargar), cuenta semitonos. Enciende Follow cuando el Orbitador tenga una tonalidad: sin escala, un grado es solo un semitono. |

Random mueve la línea dentro de la tonalidad, no la corrige: para un resultado siempre en la tonalidad, pon **Scale**
detrás.

## Los extremos

Un movimiento más allá de la nota MIDI más grave o más aguda vuelve por octavas enteras, así que la nota conserva su
nombre. No tiene un rango propio: pon **Pitch** después de Random para mantener un registro.

## La pantalla

<Dot>7</Dot>La pantalla muestra un sueño del *Viaje a la Luna* de Méliès (1902): adónde fue la última nota entre los
movimientos que podía hacer.

- La **luna creciente** con su soñador es la nota que entra.
- Las **estrellas pequeñas** son los movimientos, una por cada uno, a su altura real: más alta es más aguda.
- La **estrella grande**, sostenida en una vara desde las rocas, es el movimiento que hizo la nota, con un arco desde
  la luna.
- **Saturno** se ilumina cuando la nota se quedó donde estaba.
- Con **Alternate**, una línea de puntos une las estrellas en el orden en que las recorre.

### Las esquinas y la cruz

El número de arriba a la izquierda es **Chance**: arrástralo hacia arriba o hacia abajo (doble clic lo restablece). Arriba a la
derecha, **Direction** (arriba, los dos lados o abajo) y abajo a la derecha, **Mode** (Random o Alternate)
son filas de puntos: toca para pasar al siguiente. La cruz es el cielo: arrástrala **de lado** para
**Choices** (cuántas estrellas) y **arriba o abajo** para **Interval** (hasta dónde llegan, en semitonos o
grados); los triángulos de los bordes mueven solo uno de los dos.

## Pruébalo

- **Un arpegio que salta.** Después de un Arpeggiator, antes del instrumento: Chance **30 %**, **±**, Interval **12 st**. De vez en cuando una nota salta una octava.
- **Una línea que pasea por la tonalidad.** Con la tonalidad del Orbitador puesta: **Follow** encendido, Interval **1 deg**, Choices **2**, Chance **50 %**.
- **Un bajo entre la fundamental y la quinta.** En una línea de bajo de una nota: **+**, Interval **7 st**, Choices **1**, Chance **40 %**.
- **Más, cuanto más lejos te mueves.** Mapea Chance a un eje: en reposo la línea suena como está escrita, y se suelta a medida que el eje se aleja.

## Mapeo

Los <Term id="axis">ejes</Term> pueden mover Chance, Choices y el intervalo: un Mundo que se aleja del
centro toca una línea más suelta (Chance), o más abierta (Choices). Random · Alternate y Follow pueden ir en
botones. Los dos intervalos se mapean por separado, así que cambiar Follow nunca cambia lo que significa un número
guardado.

## En una sala

Todos los jugadores de una <Term id="room">sala</Term> oyen las mismas notas movidas de la misma manera.
