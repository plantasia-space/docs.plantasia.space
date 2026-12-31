---
title: Flanger
sidebar_position: 3
sidebar_custom_props:
  icon: Wind
---

Dos flangers hacen que un sonido silbe, como si pasara volando o corriera por un tubo cuya longitud
no deja de cambiar: el **Flanger**, con todos los controles a mano, y el **One Flanger**, una sola perilla que lo
hace todo. Los dos van en cualquier rack de efectos, **sobre todo como inserción**: un bus de batería, un pad, una parte tipo guitarra, un
riser.

Un flanger toca el sonido junto a una copia suya con unos milisegundos de retraso, y desliza sin parar
ese retraso de un lado a otro. Donde se encuentran, unas frecuencias se suman y otras se cancelan: un peine de
picos y huecos que barre el espectro arriba y abajo. Ese peine en movimiento es el sonido de avión.

:::tip[Cómo cargan]

En un Mundo el Flanger carga con Dry/wet al 50 %, así que lo oyes en cuanto lo añades; en una Estrella carga al 0 %, y en una Luna al 100 %. El One Flanger carga sin hacer nada (Amount 0 %): súbelo para oírlo.

:::

## Flanger

<TryModule module="flanger" set="mix:50" source="pad">
<ModulePicture
  src="/img/orbiters/audio-effects/flanger.jpg"
  wide
  alt="El Flanger sonando con Dry/wet al 50 %: la pantalla Sweep, después Motion, Comb y Output."
  dots={[[1, 56.4, 14.7], [2, 42.4, 58.3], [3, 50.5, 58.3], [4, 58.6, 58.3], [5, 81.5, 14.7], [6, 70.1, 58.3], [7, 80.5, 58.3], [8, 88.6, 58.3], [9, 96.6, 45.3], [10, 96.6, 68.8], [11, 18.9, 14.2]]}
/>
</TryModule>

### Motion

| Control | Qué hace |
|---|---|
| **LFO** | El barrido es uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module). El menú de la pestaña elige cuál (el X de la dimensión al cargar) y el hexágono enciende y apaga el barrido. Su **Rate in** (Hz, Beats o un valor del Mundo), su **Rate**, su **Shape** y su **LFO depth** son de ese LFO, compartidos con todo lo demás que lo lea. Un barrido, abajo y de vuelta, tarda un ciclo: lento (2 compases, o 0.25 Hz) es un silbido largo; rápido (1/16, o unos pocos Hz) se vuelve un gorjeo. |
| <Dot>3</Dot>**Depth** | Cuánto viaja el barrido. Al 100 % el silbido se mueve dos octavas hacia cada lado; al 0 % se queda quieto en un color. |
| <Dot>4</Dot>**Phase** | Separa el barrido del lado derecho del izquierdo. En 0° los dos lados se mueven juntos; 90° (al cargar) mueve el barrido por la imagen estéreo; 180° los barre uno contra otro, lo más ancho. En mono sigue siendo un flanger, nunca se cancela. |

Al arrancar, detener o saltar con el transporte, un barrido en **Beats** vuelve deslizándose al compás sin clic. Un barrido cuadrado o muy rápido y profundo nunca hace correr el sonido hacia atrás: el barrido se retrasa un poco.

### Comb

| Control | Qué hace |
|---|---|
| <Dot>5</Dot>**Mode** | **Classic** (al cargar): el barrido suena por encima del sonido. **Through-zero**: el avión del flanger de cinta, mira más abajo. Mode se puede mapear a los botones del Orbitador. |
| <Dot>6</Dot>**Feedback** | La perilla grande. Devuelve el sonido por el flanger: más anillos con tono, como un avión (por encima de +60 % más o menos canta de verdad). **Por debajo de cero se vuelve hueco y nasal.** −95 … +95 %, +50 % al cargar. Subirlo no hace el sonido más fuerte: el nivel se mantiene. |
| <Dot>7</Dot>**Time** | Dónde se sitúa el barrido, 0.2 … 5 ms. Más corto es más agudo y brillante; más largo es más grave, y hacia 5 ms se acerca a un chorus. |
| <Dot>8</Dot>**Low cut** | Deja fuera del flanger todo lo que está por debajo de esta frecuencia, así que los graves siguen firmes, centrados y sin flanger bajo un bus de batería. **Off** en 20 Hz. |

### Output

<Dot>9</Dot>**Dry/wet** mezcla el sonido seco con la copia barrida, y <Dot>10</Dot>**Level** ajusta el nivel que sale.
Alrededor del 50 % el silbido es más profundo; al 100 % oyes la copia sola, un vaivén sin silbido.

En una Luna empieza con Dry/wet al 100 % y devuelve solo el efecto; el nivel de la Luna decide cuánto
oyes (mira [Efectos de audio](/docs/orbiters/audio-effects)).

### Through-zero

Through-zero deja que la copia **atraviese** el sonido seco, como lo hacían dos máquinas de cinta: un silbido
hueco en el cruce. En una <Term id="moon">Luna</Term> el retorno llega 5 ms tarde, lo que pone el flanger
en toda la mezcla, y a menudo es lo que quieres.

### La pantalla

<Dot>11</Dot>Una estación con forma de anillo gira en un cielo estrellado: un anillo inclinado hacia ti alrededor del hexágono del Orbitador.

- **El número grande, abajo a la izquierda, es Dry/wet.** Al 0 % todo el dibujo se apaga (**Dry · 0 %**).
  A su lado, un dial muestra **Feedback**: a la izquierda del punto más alto es negativo, a la derecha positivo.
- **Los radios son el silbido**: se juntan arriba del anillo y vuelven a repartirse hacia abajo en
  cada barrido.
- **La palabra** es **Swirl**, **Jet** (Feedback a partir de +60 %), **Hollow** (por debajo de 0),
  **Through-zero** o **Dry · 0 %**.

## One Flanger

<TryModule module="oneFlanger" set="amount:60" source="pad">
<ModulePicture
  src="/img/orbiters/audio-effects/one-flanger.jpg"
  alt="El One Flanger con Amount al 60 %: una medusa de largos tentáculos en la pantalla Sweep, junto a la perilla Amount."
  dots={[[1, 89.5, 54.2], [2, 39.5, 12.2]]}
/>
</TryModule>

Una sola perilla, <Dot>1</Dot>**Amount**, con la insignia One. Va hacia los dos lados desde 0, y cada lado es un flanger
distinto; en 0 no hace nada, y hacia cualquier lado el nivel se queda donde estaba y los graves (por debajo de
120 Hz) siguen limpios, así que es seguro en un bus de batería o en una mezcla entera.

- **Gírala a la derecha: el Jet.** Un silbido lento atraviesa el sonido (un barrido en 10 s, hasta 5 s
  al final). Un poco es un **remolino** suave y aireado; a tope es un barrido profundo que suena con
  tono, el **avión** que pasa por encima.
- **Gírala a la izquierda: el Hollow.** Un barrido más rápido y menos profundo (más o menos uno por segundo) con un color
  hueco y nasal, como hablar por un tubo. Un poco es un leve destello metálico; a tope, un
  barrido de tubo muy marcado.

Mapea Amount a un <Term id="axis">eje</Term> y un solo gesto va del tubo, pasando por el sonido seco, al avión.

### La pantalla

<Dot>2</Dot>Una medusa flota encima del sonido: en 0, una campana quieta sin tentáculos. Hacia cualquier lado la
campana late con el barrido y le crecen tentáculos: largos hacia la derecha (el Jet), más cortos y
acabados en anillos hacia la izquierda (el Hollow), y dos brazos cuelgan de su centro mientras el sonido resuena.
El número grande es Amount: arrástralo hacia arriba o hacia abajo para girarlo, como harías con la perilla.

## Pruébalo

- **Un silbido lento en un pad.** El LFO en **Beats**, Rate **4 bars**, Depth **70 %**, Feedback **+40 %**, Dry/wet **50 %**.
- **El avión en un loop de batería.** Mode **Through-zero**, Feedback **+70 %**, el Rate del LFO a **2 bars**, Low cut **150 Hz**: el barrido atraviesa el sonido y el bombo sigue firme.
- **Un color hueco y nasal.** Feedback **−60 %**, Depth **0 %**, y después gira **Time** a mano, o mapéalo a un eje: el color se mueve solo cuando tú lo haces.
- **Un solo gesto.** El One Flanger con Amount en un eje.

## Mapeo

Todos los controles del Flanger se pueden mapear a los ejes del Orbitador, y el encendido del LFO y Mode a sus botones; el Amount del One
Flanger se mapea como cualquier perilla: mira [Editar](/docs/orbiters/edit).
