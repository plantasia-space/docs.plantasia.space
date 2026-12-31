---
title: Drum sequencer
sidebar_position: 1
sidebar_custom_props:
  icon: Grid3x3
---

El **Drum sequencer** toca patrones de batería en el instrumento de un Orbitador. Funciona como un controlador
de pads: <Dot>1</Dot>16 pads (u 8) cuyo trabajo cambia con la <Dot>2</Dot>**función de los pads** que eliges, una
<Dot>3</Dot>pantalla pequeña con <Dot>4</Dot>cuatro perillas, dos tiras de <Dot>5</Dot>**FX en tiempo real** y hasta 32 **ritmos**, cada uno de 1 a 8 compases.

Sus controles aparecen en el <Term id="drawer">cajón</Term> del Studio y, mientras tocas, en la
<Term id="play-surface">superficie de juego</Term>; los dos muestran el mismo estado.

<ModulePicture
  src="/img/orbiters/midi-effects/drum-sequencer.jpg"
  wide
  alt="El Drum sequencer en Sound, en un Analog drum synth: las tiras de FX en tiempo real a la izquierda, la función de los pads, sus opciones y la fila de edición sobre los 16 pads, después la pantalla, sus perillas y Generar a la derecha."
  dots={[[1, 66.6, 74.7], [2, 11.6, 20.7], [3, 83.6, 14.8], [4, 69.5, 44.6], [5, 3.4, 56.7], [6, 38.7, 28.5], [7, 52, 28.5], [8, 78, 76.5], [9, 11.6, 38.6], [10, 5.9, 97]]}
/>

## Tu primer ritmo

1. Pon el Drum sequencer delante de un instrumento de batería.
2. En **Sound**, toca el bombo; en **Steps**, toca los pads 1, 5, 9 y 13.
3. De vuelta en Sound, toca la caja; en Steps, pon los pasos 5 y 13.
4. Pulsa reproducir.

## Funciones de los pads

Elige qué hacen los pads: **Beats** y **Mutes** trabajan con el ritmo, **Sound**, **Steps** y **Tunings** con sus notas. Los botones
de alrededor siguen a la función: una acción que ahí no haría nada queda en gris.

| Función | Los pads… | También disponible |
|---|---|---|
| **Beats** | eligen el ritmo que suena | Beat roll, Bank B, Copiar/Pegar/Borrar el ritmo entero, Duración |
| **Mutes** | silencian o activan cada voz | Beat roll, Bank B, Activar todas |
| **Sound** | tocan cada voz de la batería (banco A, o banco B con **Bank B**) y la eligen | Roll, Accent, Rec, Generar, Copiar/Pegar/Borrar |
| **Steps** | ponen los pasos de la voz elegida; mantén un pad para editar ese paso con las perillas | Roll, Accent, Página, Generar, Copiar/Pegar/Borrar la fila de la voz |
| **Tunings** | tocan la voz elegida más aguda o más grave: el mismo sonido con un tono distinto en cada pad | Roll, Accent, Rec |

Las cuatro perillas de debajo de la pantalla también cambian con la función.

<Dot>6</Dot>**Roll** sigue a la función. En Beats y Mutes es **Beat roll**: el ritmo repite un trozo corto,
a la velocidad del roll (la perilla Roll en Beats), desde donde lo encendiste. En las demás funciones,
**Roll** repite un pad mientras lo mantienes. Sus nombres y valores se ven en
la pantalla.

## Cambiar de ritmo

En **Beats**, toca un pad para elegir un ritmo. Con el transporte detenido cambia enseguida. Mientras
suena, el ritmo nuevo empieza en la <Term id="launch-grid">cuadrícula de lanzamiento</Term> del Orbitador (el selector de cuadrícula de la cabecera, que es también la
primera perilla en Beats), así que el cambio cae siempre en el inicio de un compás. Un silencio espera a la cuadrícula
igual.

Mientras un cambio espera, su pad parpadea y cuenta los tiempos que faltan, como hace el botón de reproducir cuando espera
a la cuadrícula. Toca el ritmo que está sonando para cancelar el cambio.

## Poner nombre a los ritmos

En **Beats**, mantén un pad (o haz doble clic) para poner nombre a su ritmo, hasta 12 caracteres. Los nombres se guardan
con el Drum sequencer y los comparten todos en una sala.

## Tunings

Elige un sonido en **Sound** y abre **Tunings**: cada pad toca ese mismo sonido con otro tono. Una
caja sigue siendo una caja, más aguda o más grave. En un instrumento de batería (el Analog drum synth, el Hybrid drum
synth, un kit del Sampler) el pad conserva su sonido y solo se mueve el tono; en un sinte los pads tocan
notas distintas.

<ModulePicture
  src="/img/orbiters/midi-effects/drum-sequencer-tunings.jpg"
  wide
  alt="Tunings con la caja elegida y sin escala: los dieciséis pads tocan la caja de F♯0 a A1, a un semitono uno de otro, con Base y Spread en las dos primeras perillas."
  dots={[[1, 72.3, 44.6], [2, 79.8, 44.6]]}
/>

Los pads siguen la **tonalidad y la escala** del Orbitador: cada pad está a un paso de la escala del siguiente.
Sin escala, un paso es un semitono.

- <Dot>1</Dot>**Base** pone qué paso toca el pad del centro. En 0 es el tono propio del sonido.
- <Dot>2</Dot>**Spread** pone cuántos pasos hay entre un pad y el siguiente (de 1 a 3).

Cada pad muestra su paso y la nota que toca. Los sonidos de un kit del Sampler se mueven dos octavas como mucho,
arriba o abajo. Un sonido que es solo ruido, como unas palmas, no tiene un tono que mover y suena tal cual.

## Shift

**Shift** da la vuelta a lo que hace un toque. Mantén la tecla **Mayús**, o usa el botón **Shift**: mantenlo para un
solo toque, o tócalo para dejarlo puesto (queda iluminado) hasta que lo toques otra vez. Es el mismo Shift en todas las
superficies de juego del Orbitador.

| Función | Un toque… | Con Shift |
|---|---|---|
| **Beats** | cambia en la cuadrícula de lanzamiento | cambia enseguida |
| **Mutes** | silencia o activa en la cuadrícula de lanzamiento | silencia o activa enseguida |
| **Sound** | toca la voz y la elige (con Escucha previa encendida) | la elige sin que suene |

Con la cuadrícula de lanzamiento apagada, Shift espera al compás. El extremo derecho de la línea de estado dice siempre
qué hace ahora un toque, por ejemplo «Tocar lanza: en 1 compás».

## Grabar

Pulsa <Dot>7</Dot>**Rec** para grabar lo que tocas en el ritmo que está sonando:

1. Elige **Sound** o **Tunings**.
2. Pulsa **Rec**. El botón se ilumina; graba mientras el transporte está en marcha.
3. Toca los pads, con el dedo o desde pads MIDI mapeados a ellos.

Cada golpe cae en el paso más cercano a cuando lo oíste y conserva cuánto se salía de la cuadrícula, su
velocidad (Accent graba a velocidad máxima) y, en Tunings, su tono (se queda con ese tono aunque la tonalidad o la escala cambien después). El resultado son pasos normales:
abre **Steps** para editarlos, o **Deshacer** para quitar un golpe. Pulsa **Rec** otra vez para parar.

<LoopVideo
  src="https://herbarium.plantasia.space/docs/en/media/orbiters/midi-effects/drum-sequencer/record-drum-pads"
  caption="Reproducir, Rec, después C1 cuatro veces y F♯1 unas cuantas. Rec otra vez para parar; Steps muestra los golpes de F♯1 como pasos normales, cada uno con cuánto se salió de la cuadrícula."
  label="Arranca el transporte, se pulsa Rec en el Drum sequencer, se toca el pad C1 cuatro veces y el pad F♯1 varias; se pulsa Rec otra vez y después Steps, que muestra los pasos grabados de F♯1 con sus desplazamientos."
/>

## Generar

<Dot>8</Dot>**Generar** escribe ritmos para la voz elegida (en Sound o Steps):

- **Euclid** toca la fila de la voz como un ritmo uniforme, en vivo: **Hits** por compás, girados con **Rotate**,
  con una probabilidad (**Chance**) por golpe. **Mutate** mueve golpes y añade notas fantasma nuevas en cada compás. No se escribe
  nada mientras suena.
- **Aplicar** escribe el ritmo en la fila y apaga Euclid.
- **Mutate** (el botón) varía una vez la fila escrita, según la cantidad de Mutate.

## Editar

<Dot>9</Dot>**Copiar**, **Pegar** y **Borrar** actúan sobre la fila de la voz en Sound y Steps, y sobre el ritmo entero
en Beats: copia un ritmo, elige otro, pega. **Deshacer** quita la última edición.

## FX en tiempo real

Dos tiras transforman las notas al salir: **Beat roll**, **Stutter**, **Skip**, **Reverse**,
**Density**, **Velocity**, **Swing** o **Transpose**. Elige el efecto en el menú de encima de cada
tira (el botón con la flecha), y después pulsa y desliza en la tira; al soltar vuelve a
0. Con <Dot>10</Dot>**Latch** encendido, la tira conserva su cantidad al soltar. Latch es el mismo en el módulo
y en la superficie de juego.

## La pantalla

Con el panel del Drum sequencer en **Pantalla** (el paso Visuales del Studio), su pantalla se ve
en el monitor mientras tocas, siempre que vaya el primero de la cadena: las voces del ritmo que suena a lo largo del compás, el cursor de reproducción,
y el ritmo que suena y el que espera, por su nombre.

También puedes editar ahí: **toca una casilla** para poner un golpe, y tócala otra vez para quitarlo. Escribe en el ritmo
que está sonando, y la pantalla ofrece siempre unas filas donde escribir, incluso en un ritmo vacío. Para la
velocidad, la probabilidad, el ratchet y el desplazamiento, usa **Steps**.

## Pruébalo

- **Hi-hats sin dibujarlos.** Elige el hi-hat cerrado, abre **Generar**, enciende **Euclid** y pon **Hits** en 11: suena un patrón uniforme al momento. **Aplicar** lo escribe en la fila.
- **Una caja por todos los pads.** Toca la caja en **Sound** y abre **Tunings**: los dieciséis pads tocan la misma caja con dieciséis tonos, en la tonalidad del Orbitador. Pulsa **Rec** y toca un relleno.
- **Un segundo ritmo para el estribillo.** En **Beats**, **Copiar** el ritmo 1, toca el pad 2 y **Pegar**, y después cámbialo. Mientras suena, un toque en cualquiera de los dos cambia en el compás siguiente.

## Mapeo

Hay dos clases de mapeo, una en cada sitio.

**Ejes y botones (el módulo).** En el modo **Mapear** del Studio, los controles del módulo muestran insignias de
mapeo como los de cualquier módulo:

- los ejes pueden mover **Swing**, **Human**, **Roll rate**, la cantidad de las tiras de **FX** y las perillas de
  Euclid (**Hits**, **Rotate**, **Chance**, **Mutate**);
- los botones pueden cambiar **Roll**, **Beat roll**, **Euclid**, el **Latch** de cada tira y el **silencio** de cada voz (pasa
  a **Mutes** para ver las insignias en los pads).

Un control que mueve un eje o un botón queda bloqueado en el editor y lo sigue.

**Equipo MIDI (la superficie de juego).** En el modo de aprendizaje MIDI se puede aprender cualquier control de la superficie;
los pads conservan tu velocidad.

## En una sala

Todos en una <Term id="room">sala</Term> oyen el mismo ritmo en los mismos pasos. Los ritmos y sus nombres los comparten todos los jugadores.
