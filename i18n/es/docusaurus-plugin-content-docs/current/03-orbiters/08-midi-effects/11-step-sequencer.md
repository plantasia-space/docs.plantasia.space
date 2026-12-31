---
title: Step sequencer
sidebar_position: 1.6
sidebar_custom_props:
  icon: Footprints
---

El **Step sequencer** toca una línea que dibujas, a tiempo: una figura de bajo, un lead secuenciado, un pulso en la
fundamental con un salto de octava en el último paso. Hasta 32 pasos, cada uno con su tono, su octava, su duración,
su velocidad y su probabilidad, y 16 patrones entre los que cambiar.

Es un **generador**: va el primero de la cadena de un Orbitador, antes de los efectos MIDI y del instrumento, y una
dimensión tiene como máximo uno. A diferencia de los demás módulos, suena en cuanto lo añades: carga con
un patrón sencillo (una nota en los pasos 1, 5, 9 y 13), y se silencia con su botón de encendido.

Sus perillas están en el Studio; los pasos se dibujan en la <Term id="play-surface">superficie de juego</Term>: la
pestaña **Secuenciador por pasos** del panel **Reproducción**, junto al Piano roll. Los dos muestran el mismo estado.

## Dibujar el patrón {#drawing-the-pattern}

<ModulePicture
  src="/img/orbiters/midi-effects/step-sequencer-surface.jpg"
  wide
  alt="La superficie de juego del Step sequencer en Notas: el interruptor Notas y Patrones con la tira de dieciséis patrones y Guardar, Euclid y Mutate en la misma línea, la regla del loop, las seis pistas con sus herramientas a la derecha y los controles de reproducción debajo."
  dots={[[1, 13.6, 2.8], [2, 25, 4.5], [3, 40, 4.5], [4, 4.6, 19.3], [5, 4.9, 50.3], [6, 93.1, 19.3], [7, 72, 4.5], [8, 93.7, 4.5], [9, 27, 89]]}
/>

Abre el panel **Reproducción** y elige la pestaña <Dot>1</Dot>**Secuenciador por pasos**. <Dot>2</Dot>**Notas** muestra
las pistas, con los dieciséis patrones al lado en una tira numerada: toca un número para cambiar.
<Dot>3</Dot>**Guardar** conserva lo que suena en su patrón.

<Dot>4</Dot>**El loop** es la barra de encima de los pasos: los que quedan debajo suenan, los demás se conservan, atenuados.

<Dot>5</Dot>Cada paso tiene seis valores, una pista para cada uno. Toca un paso en **On**; arrastra en las demás.

| Pista | Qué pone |
|---|---|
| **On** | Si el paso suena o descansa. |
| **Pitch** | El tono, en semitonos por encima de la fundamental (ajustado a la escala). |
| **Octave** | Octavas arriba o abajo. |
| **Length** | Cuánto suena la nota, en pasos, multiplicado por Gate. |
| **Velocity** | Con cuánta fuerza suena la nota. |
| **Chance** | Con qué frecuencia suena el paso. El sorteo es el mismo para todos en una sala. |

<Dot>6</Dot>Todas las pistas tienen las mismas herramientas al final, en los mismos sitios: **−** y **+** (todos los pasos
uno abajo, uno arriba), el **dado** para una fila al azar, **Euclid** para escribir un ritmo uniforme en esa fila (cada
pulsación escribe otra forma: subida, bajada, arco, plana), el interruptor del **loop** (la pista sigue al
loop, o tiene una longitud propia) y su número de **pasos**.

<Dot>7</Dot>**Euclid** toca un ritmo uniforme en lugar de los pasos que encendiste, en vivo, sobre el loop:
**Hits** es cuántas notas caen en el loop, repartidas lo más igual posible, y **Rotate** las gira
hacia después, paso a paso. Tus propios pasos se conservan, dibujados atenuados, y vuelven cuando apagas Euclid. <Dot>8</Dot>**Mutate**
varía un poco el ritmo escrito en la fila On cada vez que lo pulsas, según la cantidad que tiene al lado;
**Deshacer** quita lo último que se escribió.

<Dot>9</Dot>Debajo de las pistas quedan a mano los controles de reproducción: **Rate**, **Dirección**, **Gate**,
**Swing**, **Octave** y **Transponer con teclas**.

## Patrones

El Step sequencer guarda **16 patrones**. Pasa a **Patrones**, en la superficie o en el recuadro
**Patrones** del módulo (<Dot>16</Dot> en la imagen del módulo, más abajo), y dieciséis pads redondos los muestran, cada uno como un anillo de sus
pasos con su número y su nombre; uno sin usar dice **Vacío**.

<ModulePicture
  src="/img/orbiters/midi-effects/step-sequencer-patterns.jpg"
  wide
  alt="La superficie de juego en Patrones: Shift y lo que hace un toque, Guardar, Copiar, Pegar, Vaciar y Deshacer, después los dieciséis pads de patrones, con el patrón 1 sonando y los demás vacíos."
  dots={[]}
/>

- **Toca un pad** para cambiar. Mientras el transporte está en marcha, el cambio espera a la <Term id="launch-grid">cuadrícula de lanzamiento</Term> del Orbitador,
  así que cae en su línea siguiente (un compás, con el ajuste de 1 compás); toca otra vez el pad que espera para
  cancelarlo. Detenido, o con la cuadrícula apagada, cambia enseguida. La
  línea junto a **Shift** dice qué hace un toque ahora, y **Shift** le da la vuelta.
- **Guardar** conserva lo que suena en su patrón; Guardar, y después un pad, lo guarda en ese pad.
- **Copiar**, **Pegar** y **Vaciar** trabajan con patrones enteros, y **Deshacer** quita lo último que hicieron.
- **Pon nombre** a un patrón (hasta 12 caracteres): mantén pulsado su pad, haz doble clic, o pulsa
  **Ctrl + R** (o **F2**). Intro guarda el nombre, Esc lo deja como estaba.

El ritmo, la dirección, el gate, el swing, los ajustes de tono y Euclid pertenecen al módulo y los comparten los
dieciséis.

## El módulo

Las perillas alrededor del patrón, en el Studio.

<TryModule module="stepSequencer" source="piano">
<ModulePicture
  src="/img/orbiters/midi-effects/step-sequencer.jpg"
  wide
  alt="El módulo del Step sequencer en el Studio: la pantalla Orbit, el recuadro Patrones, después Play (Direction, Rate, Gate, Swing), Loop (Start, Length) con su pestaña Lanes, Pitch (Follow, Keys, Scale, Octave, Root) y Euclid (Hits, Rotate)."
  dots={[[1, 34.9, 19.8], [2, 38.1, 60.9], [3, 43.8, 60.9], [4, 49.5, 60.9], [5, 53, 14.1], [6, 56, 58.2], [7, 61.7, 58.2], [8, 68.3, 27.8], [9, 73.8, 27.8], [10, 81.1, 27.8], [11, 72.5, 60.9], [12, 80.2, 60.9], [13, 90.3, 27.8], [14, 91, 60.9], [15, 96.7, 60.9], [16, 33.6, 39.5], [17, 10.9, 12.5]]}
/>
</TryModule>

## Play

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Direction** | Hacia dónde corren los pasos: **Forward**, adelante; **Backward**, atrás; **Ping-pong**, ida y vuelta, con los extremos una sola vez; o **Random**, al azar. |
| <Dot>2</Dot>**Rate** | Cuánto dura un paso: una figura del tempo del Orbitador, de 8 compases a notas cortas, con puntillos y tresillos. **1/16** al cargar. O [los golpes de otra dimensión](./14-another-dimension.md): cada golpe toca su siguiente paso encendido. |
| <Dot>3</Dot>**Gate** | Multiplica la duración de todos los pasos, 10 … 200 %: corto para staccato, por encima del 100 % para notas que se enlazan. |
| <Dot>4</Dot>**Swing** | Retrasa uno de cada dos pasos, hasta medio paso. |

## Loop

<Dot>5</Dot>Dos pestañas: **Loop** para el patrón entero, **Lanes** para la longitud propia de cada pista (mira [Más: pistas](#more-lanes)).

| Control | Qué hace |
|---|---|
| <Dot>6</Dot>**Start** | El primer paso del loop, 1 … 32. El loop da la vuelta por los 32 pasos, así que mover Start desliza una ventana por el patrón. |
| <Dot>7</Dot>**Length** | Cuántos pasos tiene el loop, 1 … 32 (16 al cargar). 14 pasos a 1/16 son un compás de 7/8. |

Los pasos fuera del loop se conservan: devuelve el loop a su sitio y vuelven a sonar.

## Pitch

| Control | Qué hace |
|---|---|
| <Dot>8</Dot>**Follow** | Encendido (al cargar), el patrón toca en la tonalidad y la escala del Orbitador, y las sigue cuando cambian. Apagado, tiene una **Root** y una **Scale** propias. |
| <Dot>9</Dot>**Keys** | Encendido (al cargar), mantén una tecla mientras corre y el patrón se mueve a esa tecla, en la escala; **C3 lo toca como está dibujado**. Suelta y vuelve. Apagado, las teclas no suenan. |
| <Dot>10</Dot>**Scale** | Su propia escala, mientras no sigue al Orbitador. |
| <Dot>11</Dot>**Octave** | Mueve el patrón entero por octavas, −3 … +3. |
| <Dot>12</Dot>**Root** | Su propia fundamental, mientras no sigue al Orbitador. |

El tono de cada paso es un número de semitonos por encima de la fundamental. Con una escala, un tono fuera de ella baja a la
nota de la escala anterior, así que pasar de mayor a menor cambia con ella las terceras.

## Euclid

<Dot>13</Dot>**Euclid**, con <Dot>14</Dot>**Hits** y <Dot>15</Dot>**Rotate**, es el mismo que en la superficie
de juego: mira [Dibujar el patrón](#drawing-the-pattern).

## Más: pistas {#more-lanes}

Las pistas Octave, Length, Velocity y Chance pueden repetirse cada una con una longitud propia: en la pestaña
**Lanes** del módulo, o con el interruptor del loop al final de una pista. Una pista de velocidad de 3 pasos bajo un patrón
de 16 pone el acento en un sitio nuevo en cada vuelta. En 0, una pista sigue a Length.

## La pantalla

<Dot>17</Dot>**Orbit.** El loop es un anillo, un rayo por paso, en el sentido de las agujas del reloj desde arriba. Una luna en un
rayo es una nota: más afuera es más aguda, su parte iluminada es su velocidad, una cola es su duración.

### Edita las notas en Orbit

- **Toca un rayo vacío** para añadir ahí una nota, en el anillo que tocaste (un anillo por octava).
- **Toca una luna** para quitarla (un silencio).
- **Arrastra una luna hacia dentro o hacia fuera** para cambiar su nota; **arrástrala alrededor** para llevarla a otro paso (conserva
  su nota; sobre otra luna, las dos se intercambian). Un arrastre mantiene la dirección en la que empezó.

### Las esquinas

**Length** es el número de arriba a la izquierda y **Rate** la escalera de arriba a la derecha: arrastra uno hacia arriba o
hacia abajo. **Direction** (abajo a la izquierda) es una fila de puntos: toca para pasar al siguiente. Abajo a la derecha, los **patrones**: ocho recuadros
a la vez (con el banco A o B debajo); toca uno para que suene (en marcha, espera a la cuadrícula de lanzamiento,
como en los pads). **Ctrl o ⌘ + clic** en un recuadro guarda en ese patrón lo que suena ahora.

El icono de cuadrícula junto a los bancos muestra los 16 patrones en la pantalla, como anillos que puedes tocar; ahí mismo, el icono
de órbita te devuelve a Orbit.

## Pruébalo

- **Una línea de bajo.** Delante de un sinte: además de los cuatro pasos con los que carga, enciende los pasos 4, 7 y 11, sube el **Pitch** de uno o dos, y sube 1 la **Octave** del último.
- **Tócalo en otras tonalidades con un dedo.** Con **Keys** encendido, mantén **F3** mientras corre: la línea sube una cuarta, en la escala. Suelta y vuelve.
- **Una figura que nunca se repite igual.** Pon la **Chance** de unos pasos al 50 %, y la pista Velocity a **3** pasos.
- **Un loop más corto en un eje.** Mapea **Length** de 16 a 4: el patrón se cierra sobre sus primeros pasos a medida que el eje se aleja del reposo.
- **Un segundo patrón para el cambio.** En Patrones, toca **Guardar** y después el pad 2: el patrón queda también ahí. Toca el pad 2, cambia sus notas en Notas y guarda. Mientras suena, un toque en cualquiera de los dos cambia en la línea siguiente de la cuadrícula de lanzamiento.

## Mapeo

Los ejes pueden mover **Gate**, **Swing**, **Start**, **Length**, las cuatro longitudes de pista, **Octave**,
**Hits** y **Rotate**; los botones pueden cambiar **Follow**, **Keys** y **Euclid**. Los pasos en sí
se dibujan, no se mapean.

## En una sala

Todos en una <Term id="room">sala</Term> oyen las mismas notas en los mismos pasos: lo que toca un paso depende solo del pulso, y los
sorteos se comparten. Un cambio de patrón llega a todos los jugadores en el mismo tiempo.
