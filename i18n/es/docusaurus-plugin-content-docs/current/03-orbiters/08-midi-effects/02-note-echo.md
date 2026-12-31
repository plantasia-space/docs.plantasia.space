---
title: Note echo
sidebar_position: 2
sidebar_custom_props:
  icon: Repeat
---

**Note echo** vuelve a tocar cada nota después de un tiempo, un número fijo de veces. Cada repetición puede ser
más floja o más fuerte que la anterior, y puede subir o bajar de tono. Un acorde hace eco como acorde.

Es un efecto MIDI: va en la cadena de un Orbitador antes del instrumento, después del generador si
hay uno, así que un arpegio o una línea de pasos también puede hacer eco.

:::tip[Carga en silencio]

Note echo carga con Level al 0 %, así que añadirlo no cambia nada hasta que subes Level.

:::


<TryModule module="noteEcho" set="level:70" source="piano">
<ModulePicture
  src="/img/orbiters/midi-effects/note-echo.jpg"
  alt="Note echo tal como carga, con Level al 0 %: la pantalla Bounce, después Delay, Per repeat e Input."
  dots={[[1, 22.0, 58.2], [2, 9.2, 80], [3, 25.2, 80], [4, 43.2, 78.8], [5, 59.2, 78.8], [6, 75.2, 78.8], [7, 92, 66.6], [8, 50, 14.2]]}
/>
</TryModule>

## Delay

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Sync** | Encendido: Delay es una figura del tempo del Orbitador. Apagado: va en milisegundos. |
| <Dot>2</Dot>**Delay** | El tiempo entre repeticiones. Sincronizado: de 1/2 a 1/32, con puntillos y tresillos ("1/8D"). Libre: hasta 1 s. Con la perilla abajo del todo dice **0 ms**: todas las repeticiones suenan a la vez que la nota, así que con **Pitch** puesto una tecla toca un acorde. |
| <Dot>3</Dot>**Repeats** | Cuántas veces vuelve a sonar cada nota, de 1 a 15. Cada repetición usa una de las 16 voces del instrumento, así que las **Voices** del instrumento pueden bajar para que quepan; la pantalla lo dice. |

Los ecos conservan la duración de la nota que tocaste. También suenan con el transporte detenido.
Si cambias el tiempo mientras quedan repeticiones, se frenan o se aceleran como una cinta: cada una suena igualmente
una vez.

## Per repeat

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**Level** | Lo fuerte que suena la primera repetición, como parte de la nota que tocaste. |
| <Dot>5</Dot>**Feedback** | Cada repetición siguiente se multiplica por esto. Por debajo del 100 % los ecos se apagan, por encima crecen (hasta la velocidad máxima). |
| <Dot>6</Dot>**Pitch** | Se suma en cada repetición, en semitonos. +7 st toca las repeticiones una quinta, después una novena, después dos octavas… más arriba. Una repetición que se saldría del teclado no suena. |

## Input

<Dot>7</Dot>**Thru** toca la nota que tocaste y después sus repeticiones. **Mute** toca solo las repeticiones: un delay
puro.

## La pantalla

<Dot>8</Dot>**Bounce.** La nota cae en la línea del centro y rebota una vez por repetición. El espacio entre caídas es el
tiempo (los puntos tenues son los tiempos del compás), la altura de cada arco es lo fuerte que suena esa repetición, y cada
caída está más arriba o más abajo según su tono. Una repetición que no va a sonar queda como un fantasma discontinuo: silenciada,
demasiado floja, fuera del teclado o más allá del alcance máximo del eco (la línea discontinua, unos 2.7 s).

**Toca una caída para silenciar esa repetición** y hacer ecos rítmicos; toca la primera para silenciar la nota que
tocaste. El número de la izquierda cuenta las repeticiones que suenan.

### Las esquinas y la cruz

**Level** es el medidor de abajo a la izquierda; **Repeats** (arriba) y **Pitch** (abajo) son las escaleras
de la derecha. Arrastra uno hacia arriba o hacia abajo; doble clic lo devuelve a su valor de entrada. La cruz mueve
**Delay** (de lado: una figura con Sync, si no milisegundos) y **Feedback** (arriba o abajo); el
triángulo del borde inferior mueve solo Delay, y el del borde derecho solo Feedback.

En el cajón más pequeño la pantalla se esconde, y con ella los toques: los silencios se quedan como los pusiste.

## Pruébalo

- **Un eco con puntillo en notas sueltas.** Sync encendido, Delay **1/8D**, Repeats **3**, Level **70 %**, Feedback **70 %**: cada nota vuelve tres veces, cada vez más suave.
- **Un eco que sube.** Pitch **+7 st**, Repeats **2**: las repeticiones tocan una quinta y después una novena sobre la nota.
- **Un crecimiento.** Feedback **120 %**, Level **40 %**, Repeats **4**: los ecos suenan cada vez más fuerte en lugar de apagarse.
- **Solo los ecos.** **Mute** en la entrada, Level **70 %**: oyes solo los ecos.

## Mapeo

Los <Term id="axis">ejes</Term> pueden mover **Delay** (la figura, o los milisegundos), **Level**, **Feedback** y
**Pitch**: estira el eco como una cinta, haz entrar las repeticiones poco a poco o lleva una subida de cuartas a octavas.
Los botones pueden cambiar **Sync** e **Input**. **Repeats** cambia las voces del instrumento, así que no se puede
mapear.

## En una sala

El dispositivo de cada jugador de una <Term id="room">sala</Term> crea los ecos a partir de las notas que oye, así que un eco nunca se separa de su
nota.
