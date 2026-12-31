---
title: Frequency shifter
sidebar_position: 5
sidebar_custom_props:
  icon: Orbit
---

El **Frequency shifter** mueve todas las frecuencias de un sonido el mismo número de Hz. Va en cualquier
rack de efectos, como inserción o en una <Term id="moon">Luna</Term>: un loop de batería, un pad, una voz, una
mezcla entera.

**Lo que hace y un pitch shifter no.** Un [pitch shifter](/docs/orbiters/audio-effects/pitch-shifter) multiplica: una octava arriba, 100 Hz
pasa a 200 Hz y 1 000 Hz pasa a 2 000 Hz, así que los armónicos siguen alineados y el sonido sigue
afinado consigo mismo. Un frequency shifter **suma**: movido 50 Hz hacia arriba, 100 Hz pasa a 150 Hz pero
1 000 Hz pasa a 1 050 Hz. Los armónicos dejan de alinearse, así que el sonido se vuelve metálico, como una campana,
como una radio rota. Cuanto más lejos vas, más extraño se pone.

:::tip[Cómo carga]

Carga puesto para mover 50 Hz hacia arriba. En un Mundo carga con Dry/wet al 50 %, así que lo oyes en cuanto lo añades; en una Estrella carga al 0 %, y en una Luna al 100 %.

:::

<TryModule module="frequencyShifter" set="mix:100,spread:60,feedback:80" source="piano">
<ModulePicture
  src="/img/orbiters/audio-effects/frequency-shifter.jpg"
  wide
  alt="El Frequency shifter con Dry/wet al 100 %, Shift +50 Hz, Spread 60 Hz y Feedback 80 %: la pantalla Shift, después Shift, Spiral y Output."
  dots={[[1, 46.3, 57.1], [2, 57.1, 57.1], [3, 65.6, 57.1], [4, 86.0, 14.7], [5, 77.4, 58.3], [6, 88.2, 58.3], [7, 96.4, 45.3], [8, 96.4, 68.8], [9, 19.5, 14.2]]}
/>
</TryModule>

## Cómo suena un desplazamiento

- **Unos pocos Hz.** El tono apenas se mueve, pero con **Dry/wet al 50 %** el sonido seco y el desplazado
  baten uno contra otro: un remolino lento, como un phaser que nunca vuelve a empezar.
- **Decenas de Hz.** Desafinado consigo mismo: metálico, resonante, un sonido de otra habitación.
- **De cientos a miles de Hz.** Los armónicos se rompen: alienígena, estridente.
- **Hacia arriba** da brillo y adelgaza el sonido; **hacia abajo** lo oscurece.
- **A través de cero.** Mueve un sonido hacia abajo más allá de sus propias frecuencias y se pliegan de vuelta hacia arriba: un
  tono de 200 Hz movido 500 Hz hacia abajo sale a 300 Hz. Barrer Shift por 0 y hacia abajo es el
  gruñido clásico, y nunca hace clic.

## Shift

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Shift** | La perilla grande: cuántos Hz se mueve cada frecuencia, **−5 kHz … +5 kHz**, **+50 Hz** al cargar. Junto a su nombre dice Up o Down. Fino cerca de 0 (décimas de Hz en el centro del giro), grueso en los extremos; hace tope en **0** a las doce en punto. |
| <Dot>2</Dot>**Spread** | Mueve el lado izquierdo hacia arriba y el derecho hacia abajo la mitad de esta cantidad, **0 … 1 kHz**. Los dos lados baten uno contra otro, así que el sonido gira por el campo estéreo. Con Shift en 0 es solo un ensanchador: izquierda arriba, derecha abajo. De vuelta en 0, los dos lados se juntan otra vez en unos segundos. |
| <Dot>3</Dot>**Low cut** | Deja fuera del efecto todo lo que está por debajo: los graves pasan secos, firmes y **afinados**, bajo unos agudos desplazados. **Off** en 20 Hz. |

## Spiral

Spiral devuelve el sonido desplazado a través de un delay, así que **cada repetición se desplaza una vez
más**: un escalón arriba, y otro más, una escalera sin fin (o hacia abajo, si el desplazamiento baja).

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**Sync** | Apagado (al cargar), pones **Time** en milisegundos. Encendido, Time es una figura del tempo del Orbitador, de **1/2** a **1/32T**; **1/8** al cargar. |
| <Dot>5</Dot>**Feedback** | La perilla grande: cuánto vuelve a dar la vuelta, **0 … 95 %**. En 0 no hay Spiral y Time no hace nada. Subirlo no hace el sonido más fuerte: el nivel se mantiene, solo se alarga la estela. |
| <Dot>6</Dot>**Time** | El tiempo entre una repetición y la siguiente, **1 ms … 1 s**, **120 ms** al cargar. Corto (por debajo de unos 30 ms), las repeticiones se funden en un destello que sube o baja; largo, oyes cada escalón. Al moverlo, las repeticiones se doblan como una cinta. |

:::note[Una frecuencia puede destacar]

Con mucho Feedback una nota puede sonar más fuerte que las demás; baja un poco el Feedback.

:::

## Output

<Dot>7</Dot>**Dry/wet** mezcla el sonido seco con el desplazado, y <Dot>8</Dot>**Level** ajusta el nivel que sale.
**Al 50 %, los desplazamientos pequeños baten como un phaser**: el sonido seco y el desplazado al mismo nivel. Al
100 % oyes el sonido desplazado solo (con Low cut puesto, los graves de debajo siguen secos).

En una Luna empieza con Dry/wet al 100 % y devuelve solo el efecto; el nivel de la Luna decide cuánto
oyes (mira [Efectos de audio](/docs/orbiters/audio-effects)).

## La pantalla

<Dot>9</Dot>Un dodecaedro quieto, el sonido tal como entra, contiene un icosaedro que gira, el sonido desplazado.

- **El sólido de dentro gira** hacia un lado si el desplazamiento sube y hacia el otro si baja, más rápido cuanto
  más lejos de 0 está la perilla. Con Shift en 0 está quieto.
- **El número grande, abajo a la izquierda, es Dry/wet**; el dial, abajo a la derecha, **Feedback**. Con Dry/wet al 0 %
  el dibujo se apaga.
- **La palabra** es **Up ·** o **Down ·** y **Beating** (por debajo de 10 Hz), **Metallic** (hasta 200 Hz) o
  **Clang**; **Wide** con Shift en 0 y Spread puesto, **Still** en 0 sin él.

## Pruébalo

- **Un remolino lento en un pad.** Shift **0 Hz**, Spread **1 Hz**, Dry/wet **100 %**: los dos lados baten uno contra otro una vez por segundo, y el pad gira.
- **Una campana a partir de un piano.** Shift **+120 Hz**, Dry/wet **50 %**: la copia desplazada ya no está afinada con la nota, y las dos suenan juntas como metal.
- **Una espiral que sube.** Shift **+30 Hz**, Feedback **70 %**, Time **1/8** con Sync encendido: cada repetición sube un poco más que la anterior.
- **Unos agudos desplazados sobre un bajo limpio.** Low cut **200 Hz** con cualquiera de los anteriores.

## Mapeo

Todos los controles se pueden mapear a los ejes del Orbitador, y Sync a sus botones: mira
[Editar](/docs/orbiters/edit).
