---
title: MIDI monitor
sidebar_position: 7
sidebar_custom_props:
  icon: Activity
---

El **MIDI monitor** muestra lo que llega a su sitio en una cadena, y no cambia nada. Las notas, los controladores,
el pitch bend y la presión pasan por él exactamente como llegaron; la pantalla te dice qué teclas están pulsadas,
qué acorde forman, dónde están el bend y la rueda de modulación, o hace una lista con cada mensaje y su origen.

Es un efecto MIDI, y puedes ponerlo **en cualquier sitio** de la cadena. Pon dos alrededor de un efecto para
ver el antes y el después: el primero muestra lo que entró, el segundo lo que hizo con ello el efecto.

:::tip[Carga neutro]

No tiene sonido ni ningún ajuste que toque una nota: añadirlo no cambia nada de lo que oyes.

:::

<TryModule module="midiMonitor" source="piano">
<ModulePicture
  src="/img/orbiters/midi-effects/midi-monitor.jpg"
  alt="El MIDI monitor en la vista Keys mientras suena una frase de piano: el teclado con las teclas pulsadas iluminadas, las lecturas de nota y acorde, después los botones View y Freeze."
  dots={[[1, 92.5, 23.1], [2, 92.5, 36.1], [3, 42.5, 14]]}
/>
</TryModule>

## Controles

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**View** | Cambia lo que muestra la pantalla: **Keys** o **Log**. |
| <Dot>2</Dot>**Freeze** | Para la pantalla donde está, en las dos vistas: la línea de estado dice "Frozen" y nada se mueve. Las notas siguen pasando; al apagar Freeze la pantalla se pone al día. |

## La pantalla

<Dot>3</Dot>La pantalla tiene dos vistas.

- **Keys** (al cargar): un teclado de tres a seis octavas que sigue las notas que tocas. Las teclas
  pulsadas se iluminan con el color de acento, más brillantes cuanto más fuerte las tocaste; los C de cada octava llevan su nombre. Debajo, dos
  lecturas: **Note** (la última que tocaste, con su velocidad, "B3 · 88") y **Chord** (su nombre; el
  intervalo si son dos notas, "C maj / E" cuando la más grave es otra, "—" cuando ningún nombre encaja). Bajo las
  teclas: **Bend** (desde su centro, −100 a +100 %), **Mod** (0 a 100 %) y **Last CC**, el
  último controlador que se movió, con su nombre y su valor.
- **Log**: todo lo que le llega, lo más nuevo primero, doce filas: **Ago** (hace cuánto), **Type**, **Data**,
  **Value** y **Source**. Las notas muestran la tecla y la velocidad; los controladores su nombre ("64 Sustain",
  "CC 23") y su valor; el bend un porcentaje; la presión, el canal o la tecla.

**Source** dice de dónde vino un mensaje: el teclado MIDI **por su nombre**, **Keys** (las teclas del
propio instrumento), **Room · nombre** (otro jugador de la misma sala), o el nombre del módulo anterior al
monitor que creó la nota ("Chord", "Arpeggiator"). Pon un MIDI monitor justo después del módulo que quieres
observar.

Si aún no ha sonado nada, Keys muestra un C maj7 de ejemplo ("Example · C maj7"), y Log dice que no ha llegado
nada.

## Pruébalo

- **Mira qué hace un Chord con una tecla.** Pon un MIDI monitor después de un Chord, vista **Keys**: toca una tecla y lee el nombre del acorde bajo el teclado.
- **Antes y después.** Un MIDI monitor delante de un Scale y otro detrás: el primero muestra las teclas que tocas, el segundo las que recibe el instrumento.
- **Encuentra el número de un controlador.** Vista **Log**, y mueve una perilla de tu teclado MIDI: su fila muestra el controlador y su valor. **Freeze** para leerlo.

## Mapeo

Los botones pueden cambiar **View** y **Freeze**. No tiene nada que un eje pueda mover.

## En una sala

Cada jugador de una <Term id="room">sala</Term> ve los mensajes que llegan a su propio dispositivo: las notas que tocan los demás aparecen como
"Room · nombre".
