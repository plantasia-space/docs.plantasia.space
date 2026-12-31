---
title: Note length
sidebar_position: 4
sidebar_custom_props:
  icon: Ruler
---

**Note length** da a cada nota una duración nueva: la que tocaste, estirada; un tiempo fijo; o una
figura del tempo. Puede hacer que las teclas graves duren más que las agudas, tocar las notas cuando
**sueltas** las teclas, o mantener un acorde hasta que toques el siguiente. Nunca cambia qué tecla suena.

Es un efecto MIDI: va en la cadena de un Orbitador antes del instrumento, después del generador si
hay uno, así que un arpegio puede recortarse o estirarse hasta ser un pad.

:::tip[Carga neutro]

Note length carga en Played, con Gate al 100 %: todas las notas pasan exactamente como llegaron, así que añadirlo no cambia
nada hasta que mueves algo.

:::

<TryModule module="noteLength" set="length:time,timeMs:60" source="piano">
<ModulePicture
  src="/img/orbiters/midi-effects/note-length.jpg"
  alt="Note length con un tiempo fijo de 60 ms: la pantalla Lengths, después Length (el interruptor Played, Time y Sync, Time, Gate), Shape (Key scale, Decay) y Trigger (Down o Up, Latch)."
  dots={[[1, 5, 63.9], [2, 11, 82.9], [3, 30, 82.9], [4, 51.5, 78.8], [5, 70.5, 78.8], [6, 90.5, 66.6], [7, 90.5, 79.6], [8, 50, 14.2]]}
/>
</TryModule>

## Length

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Length** | **Played**: cada nota conserva la duración que tocaste. **Time**: todas las notas duran el mismo tiempo, de 1 ms a 4 s, mantengas lo que mantengas la tecla. **Sync**: todas las notas duran una figura del tempo del Orbitador, de 1/2 a 1/32, con puntillos y tresillos. |
| <Dot>2</Dot>**Time** | El tiempo, o la figura. |
| <Dot>3</Dot>**Gate** | Una parte de esa duración: 50 % la reduce a la mitad, 200 % la dobla. Con Played, Gate por encima del 100 % deja sonar la nota después de soltar la tecla. |

Cada nota conserva las reglas con las que empezó: girar una perilla, o cambiar el tempo, actúa desde la nota
siguiente. Note length también funciona con el transporte detenido. Ninguna nota dura más de 60 s.

## Shape

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**Key scale** | Con Time y Sync: teclas graves más largas (+) o más cortas (−). En +100 %, una nota dos octavas por debajo de C3 dura el doble, y dos octavas por encima la mitad. |
| <Dot>5</Dot>**Decay** | Solo con Up: cuanto más mantuviste una tecla, más floja suena su nota. Si la mantienes el tiempo de Decay o más, no suena. Arriba del todo, **∞**, cada nota conserva la velocidad que tocaste. |

## Trigger

| Control | Qué hace |
|---|---|
| <Dot>6</Dot>**Trigger** | **Down** (al cargar): una nota suena cuando baja su tecla. **Up**: una nota suena cuando **sueltas** su tecla, como el clic de un órgano al soltar o un punteo al subir; su duración es el tiempo o la figura que pones o, con Played, el tiempo que la mantuviste × Gate. |
| <Dot>7</Dot>**Latch** | Solo con Down: las notas siguen sonando cuando sueltas, hasta que empiezas un **acorde nuevo**. Las teclas que añades mientras mantienes otra se unen al acorde. Apagar Latch, pasar a Up, desactivar el módulo, detener el transporte o saltar, o el botón de pánico las suelta. |

Los controles que un ajuste no usa se ven atenuados.

## La pantalla

<Dot>8</Dot>**Lengths.** Una fila por nota. El contorno discontinuo es la nota tal como la tocaste; la barra sólida de dentro es la
nota que sale, iluminada mientras suena. Si no suena nada, tres notas de ejemplo mantenidas una semicorchea,
un tiempo y dos tiempos muestran cómo las tratan los ajustes. Mientras tocas, pasan las cuatro notas más recientes,
la más nueva arriba, con el momento actual a tres cuartos del ancho.

Con **Up**, la barra empieza donde acaba el contorno. Una nota demasiado floja después de Decay es un anillo con una
raya. Una nota fijada con Latch, o que sigue abierta, se desvanece en el borde derecho.

### Las esquinas

Los cuatro rótulos de encima y de debajo del dibujo son controles: **Length** (arriba a la izquierda), **Time** (arriba
a la derecha: una figura o milisegundos, según lo que use Length; con Played es solo una
lectura), **Gate** (abajo a la izquierda) y **Decay** (abajo a la derecha). Arrastra uno hacia arriba o hacia abajo; la barra fina de debajo
de cada rótulo muestra dónde está, y un doble clic devuelve un número a su valor de entrada.

## Pruébalo

- **Un arpegio en staccato.** Después de un Arpeggiator: Length **Sync**, **1/16**, Gate **50 %**. Cada nota se recorta a media semicorchea.
- **Un pad a partir de notas cortas.** Length **Time**, **2 s**, delante de un sinte lento: las teclas que tocas siguen sonando y se superponen.
- **Mantén un acorde mientras se mueven tus manos.** Trigger **Down**, **Latch** encendido: toca un acorde, suelta, y suena hasta que toques el siguiente.
- **Un punteo al subir.** Trigger **Up**, Length **Time**, **120 ms**: cada nota suena al soltar su tecla.

## Mapeo

Los <Term id="axis">ejes</Term> pueden mover **Time** (los milisegundos o la figura), **Gate**, **Key
scale** y **Decay**: de recortado a sostenido en un solo gesto. Los botones pueden cambiar **Trigger** y
**Latch**.

## En una sala

El dispositivo de cada jugador de una <Term id="room">sala</Term> crea las duraciones a partir de las notas que oye. Latch cuenta las teclas de todos los jugadores:
mientras uno mantiene una tecla, las notas de otro se unen al acorde.
