---
title: Arpeggiator
sidebar_position: 1.3
sidebar_custom_props:
  icon: ListMusic
---

El **Arpeggiator** toca las notas que mantienes una tras otra, a tiempo: mantén un acorde y se convierte en
una línea que corre, arriba, abajo, en patrones, por varias octavas. Cambia el acorde y la línea lo sigue.

Es un **generador**: va el primero de la cadena de un Orbitador, antes de los efectos MIDI y del instrumento, y una
dimensión tiene como máximo uno. Toca al tempo del Orbitador, y todos en una sala oyen la misma línea.

<TryModule module="arpeggiator" set="steps:1" source="piano">
<ModulePicture
  src="/img/orbiters/midi-effects/arpeggiator.jpg"
  alt="El Arpeggiator con un acorde mantenido, Up a 1/16 por dos octavas: la pantalla de la enredadera en el pentagrama, después la pestaña Play (Order, Rate, Gate, Swing) y los botones Hold y Grid."
  dots={[[1, 56, 55.9], [2, 62, 64.3], [3, 14, 84.9], [4, 38.2, 84.9], [5, 62.4, 84.9], [6, 81.2, 58.6], [7, 81.2, 71.6], [8, 50, 12.5]]}
/>
</TryModule>

## Play

<Dot>1</Dot>Sus perillas están en cuatro pestañas: **Play**, **Shift**, **Velocity** y **Cycle**. Play es la primera:

| Control | Qué hace |
|---|---|
| <Dot>2</Dot>**Order** | El orden en que suenan las notas que mantienes, desde el paso siguiente. Mira la tabla de abajo. |
| <Dot>3</Dot>**Rate** | Cuánto dura un paso: una figura del tempo del Orbitador, normal, con puntillo o de tresillo. **1/16** al cargar. O [los golpes de otra dimensión](./14-another-dimension.md): su nota siguiente en cada golpe. |
| <Dot>4</Dot>**Gate** | Cuánto suena cada nota, como parte de su paso, 1 … 150 % (50 % al cargar). Por encima del 100 % una nota se superpone a la siguiente: legato. |
| <Dot>5</Dot>**Swing** | Retrasa uno de cada dos pasos, hasta medio paso. |

Con cuatro notas mantenidas, numeradas desde la más grave:

| Order | Toca |
|---|---|
| **Up** · **Down** | 1 2 3 4 · 4 3 2 1 |
| **Up-down** | 1 2 3 4 3 2: los extremos suenan una vez |
| **Up & down** | 1 2 3 4 4 3 2 1: los extremos suenan dos veces |
| **Outside-in** · **Inside-out** | 4 1 3 2 · 3 2 4 1 |
| **Pinky** | 1 4 2 4 3 4: la nota más aguda entre todas las demás |
| **Thumb** | 1 2 1 3 1 4: la nota más grave entre todas las demás |
| **Threes** | 1 2 3 2 3 4: grupos de tres que suben |
| **Pairs** | 2 1 4 3 |
| **Random** | cualquiera de las notas, sorteada en cada paso |
| **Shuffle** | cada nota una vez, en un orden nuevo en cada vuelta |
| **Chord** | todas las notas a la vez en cada paso |

## Shift

La pestaña **Shift** (no es el botón Shift de los secuenciadores). Después de las notas que mantienes, la línea puede volver a tocarlas, movidas: así sube un arpegio por
las octavas.

| Control | Qué hace |
|---|---|
| **Shift by** | **Semitones**, semitonos; **degrees**, grados de la escala del Orbitador (la línea sigue en la tonalidad); o **inversions**, inversiones (cada vuelta es la inversión siguiente del acorde). |
| **Distance** | Cuánto se mueve cada vuelta: −24 … +24 st (12, una octava, al cargar) o −14 … +14 deg. Las inversiones no lo usan. |
| **Steps** | Cuántas vueltas movidas siguen a la que tocas, 0 … 8. **0** (al cargar) toca solo las notas que mantienes; 1 con 12 st cubre dos octavas. |

Una nota que se saldría por arriba o por abajo del teclado vuelve por octavas, así que el ritmo nunca pierde
un paso.

## Velocity

| Control | Qué hace |
|---|---|
| **Played** | Cuánto se conserva de la velocidad que tocaste, 0 … 100 %. El resto es Fixed. |
| **Fixed** | La velocidad a la que tienden todas las notas cuando Played está por debajo del 100 %. |
| **Random** | Mueve la velocidad de cada nota arriba o abajo al azar, igual para todos en una sala. |

## Cycle

| Control | Qué hace |
|---|---|
| **Restart every** | Dónde vuelve la línea a su primera nota: cada tiempo (**1 beat**), cada compás (**1 bar**) o cada 2, 4 u 8 compases (**2 bars**, **4 bars**, **8 bars**). **Off** (al cargar), sigue corriendo sin más. |
| **Repeats** | Con un reinicio: cuántas veces suena la figura antes de descansar hasta el siguiente. **∞** (al cargar) no descansa nunca. |
| **Crescendo** | Se suma a la velocidad cada vez que suena la figura desde el reinicio: una línea que crece, o que se apaga con un valor negativo. |

## Hold y Grid

<Dot>6</Dot>**Hold** mantiene la línea sonando cuando sueltas las teclas. Las notas mantenidas son todas las teclas
pulsadas desde el último momento en que no había ninguna abajo: añade teclas mientras mantienes una y se unen; la primera tecla
después de soltarlas todas empieza un acorde nuevo. Detener lo vacía, y apagar Hold también.

<Dot>7</Dot>**Grid** deja que un patrón de 16 pasos dé forma al ritmo. Cada paso puede **descansar** (la nota espera
al siguiente paso que suena), tener su propio **Level** y su propia **Length**, o tocar el **Chord** entero a la
vez; **Length** pone cuántos de los dieciséis pasos se repiten. Con Grid apagado suenan todos los pasos, y el
patrón se guarda para cuando lo vuelvas a encender.

## La pantalla

<Dot>8</Dot>**La enredadera en el pentagrama.** La línea es una enredadera en un pentagrama: una hoja por nota, tan larga como su
Gate y tan ancha como fuerte suena; la hoja que suena está iluminada. El número es cuántas notas mantienes.

### Las esquinas y la cruz

Los cuatro rótulos de las filas de encima y de debajo del dibujo son controles: **Order** (arriba a la izquierda),
**Rate** (arriba a la derecha), **Gate** (abajo a la izquierda) y **Cycles** (abajo a la derecha, el ajuste Steps: cuántos
ciclos movidos siguen). Arrastra uno hacia arriba o hacia abajo; una elección como Order pasa por sus opciones,
y la barra fina de debajo de cada rótulo muestra dónde está. Doble clic en un número lo devuelve a
su valor de entrada.

La cruz sobre el pentagrama mueve dos más: arrastra el punto **de lado** para **Swing** y **arriba o
abajo** para **Distance** (cuánto se mueve cada ciclo, en semitonos o grados, según lo que use
Shift by). El triángulo del borde inferior mueve solo Swing, y el del borde derecho solo Distance.

## Pruébalo

- **El clásico.** Mantén un acorde de tres notas: **Up**, **1/16**, Steps **1** a **12 st**. El acorde sube corriendo por dos octavas.
- **Una línea que respira.** Gate **30 %** para una sensación de punteo, y después Gate **120 %** hacia un sinte de ataque lento: las mismas notas se convierten en una nube.
- **Manos libres.** **Hold** encendido, toca un acorde y suelta. Cambia el acorde cuando quieras; entre medias, toca los ejes.
- **Un ritmo, no una carrera.** **Grid** encendido, deja descansar unos pasos y pon uno en **Chord**: el arpegio se convierte en un riff.
- **En la tonalidad.** Shift by en **degrees**, Distance **2**, Steps **3**: la figura sube por terceras de la escala del Orbitador.

## Mapeo

Los <Term id="axis">ejes</Term> pueden mover **Gate**, **Swing**, **Distance**, **Steps**, las tres
perillas de Velocity, **Repeats**, **Crescendo** y la **Length** de Grid. Los botones pueden cambiar **Hold** y
**Grid**. El orden es una elección, nunca va en un eje.

## En una sala

Todos los jugadores de una <Term id="room">sala</Term> oyen la misma línea en los mismos pasos: lo que toca un paso depende solo del pulso y de las
notas mantenidas, y los sorteos se comparten.
