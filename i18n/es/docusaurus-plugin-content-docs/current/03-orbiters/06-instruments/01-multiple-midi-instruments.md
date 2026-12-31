---
title: Varios instrumentos MIDI
sidebar_position: 1
sidebar_custom_props:
  icon: Layers
---

Un Orbitador de Notas puede tocar hasta tres instrumentos de notas a la vez, uno por dimensión del Mundo: un bajo
y un lead, o un bajo, un pad y un lead. Aquí tienes cómo. (Para Audio o Notas, mira
[Instrumentos](/docs/orbiters/instruments#audio-or-notes).)

![Un Orbitador de Audio toca su audio en el Mundo I y le da forma en II y III, uno tras otro. Un Orbitador de Notas toca hasta tres instrumentos MIDI en paralelo.](/img/orbiters/multiple-midi-instruments/audio-or-notes.svg)

## Añadir un segundo o un tercer instrumento

1. En el paso **Audio** del Studio, pon al Mundo **I** su instrumento de notas.
2. Abre la pestaña **Dimensiones** y enciende **II**. Las dimensiones se encienden en orden: II antes que III.
3. Selecciona el **Mundo II** y añade un instrumento de notas. Si quieres, pon delante un generador o efectos
   MIDI, como el **Arpeggiator** o el **Step sequencer**.
4. Para un tercero, enciende **III** y construye su cadena de la misma manera.

Cada instrumento tiene su propia cadena de módulos. Dos instrumentos son un Orbitador tan completo como tres.

:::note[Solo el Mundo I toca audio]

En un Orbitador de Notas, el Mundo II y el III ofrecen instrumentos de notas y efectos. Ahí no se ofrecen el Audio player ni Granular.

:::

![El selector de módulos en el Mundo II de un Orbitador de Notas: primero el Subtractive synth, después los efectos.](/img/orbiters/multiple-midi-instruments/notes-picker.jpg)

## Cada instrumento en su sitio

Cada <Term id="world-dimension">dimensión del Mundo</Term> con un instrumento suena junto a las demás, a través de sus
propios efectos: el bajo de II nunca se oye por los efectos de III. La pestaña **Dimensiones** muestra estas conexiones.

![La pestaña Dimensiones con tres Subtractive synths en paralelo, uno en cada dimensión del Mundo: I, II y III.](/img/orbiters/multiple-midi-instruments/notes-wiring.jpg)

Una dimensión que apagas no cuesta nada: su instrumento ni siquiera se carga.

## Tocar cada uno

- **Superficie:** la superficie de juego sigue a la dimensión en foco. Pon el foco en **II** y tocas su
  instrumento: primero el piano roll, después una pestaña por cada generador de su cadena (las teclas del
  Arpeggiator, los pasos del Step sequencer, los pads del Drum sequencer).
- **MIDI:** cada dimensión tiene su propia **Entrada** y su propio **Canal**, en la cabecera de mapeo MIDI. Con
  **Todas las entradas** y **Todos los canales** (lo predeterminado), una dimensión escucha mientras tiene el foco. Pon
  un canal para tocarlos todos a la vez desde un solo controlador: por ejemplo **Ch. 1** para I y
  **Ch. 2** para II.

## Cambiar un Orbitador a Audio

Si reemplazas el instrumento de notas del Mundo I por el Audio player o Granular, el Orbitador pasa a ser de
Audio. El Studio pregunta antes y nombra lo que se va: los instrumentos de II y III y los módulos que van
delante de ellos. Sus efectos se quedan. **Deshacer** lo recupera todo.

![El menú Reemplazar del sinte del Mundo I: el Audio player y Granular hacen cada uno que el Orbitador sea de Audio y quitan los instrumentos de II y III.](/img/orbiters/multiple-midi-instruments/replace-to-audio.jpg)

![La pregunta ¿Cambiar a Audio?, que nombra los sintes que salen del Mundo I, II y III.](/img/orbiters/multiple-midi-instruments/switch-to-audio.jpg)

## Guardarlos juntos en un preset

Para conservar juntos tus instrumentos, guarda un preset del cuerpo **Mundo**: en la cabecera del Studio, abre
**Más** (⋯) → los presets del cuerpo, ponle nombre y pulsa **Guardar el actual**. Al cargarlo vuelven todas las
cadenas, qué dimensiones están encendidas y sus conexiones.

![La ventana de presets del Mundo: un nombre de preset y Guardar el actual.](/img/orbiters/multiple-midi-instruments/world-presets.jpg)
