---
title: Phaser
sidebar_position: 10
sidebar_custom_props:
  icon: MoonStar
---

Dos phasers hacen que un sonido gire en remolino, como una voz que dice "ooo-aaa" sin palabras: el **Phaser**,
con todos los controles a mano, y el **One Phaser**, una sola perilla que lo hace todo. Los dos van en cualquier rack
de efectos, **sobre todo como inserción**: un pad, un piano eléctrico, una línea tipo guitarra, un loop de batería.

Un phaser toca el sonido junto a una copia suya con la fase desplazada, un poco en las
frecuencias graves y más en las agudas. Donde la copia queda justo opuesta al sonido seco,
los dos se cancelan: un **notch**, un hueco estrecho en el espectro. Un phaser tiene solo unos pocos notches, a distancias
desiguales, y no deja de deslizarlos arriba y abajo a la vez. Ese grupo de huecos en movimiento es el remolino.

A diferencia de un [Flanger](/docs/orbiters/audio-effects/flanger), nunca resuena con un tono: suena como un
filtro que se mueve.

:::tip[Cómo cargan]

En un Mundo el Phaser carga con Dry/wet al 50 %, así que lo oyes en cuanto lo añades; en una Estrella carga al 0 %, y en una Luna al 100 %. El One Phaser carga sin hacer nada (Amount 0 %): súbelo para oírlo.

:::

## Phaser

<TryModule module="phaser" set="mix:50" source="pad">
<ModulePicture
  src="/img/orbiters/audio-effects/phaser.jpg"
  wide
  alt="El Phaser con Dry/wet al 50 %, sincronizado a 1 compás: la pantalla Sweep, después Motion, Colour (Feedback, Notches, Centre, Low cut) y Output."
  dots={[[1, 52.3, 14.7], [2, 39.2, 58.3], [3, 46.7, 58.3], [4, 54.2, 58.3], [5, 64.8, 57.1], [6, 74.5, 57.1], [7, 82, 57.1], [8, 89.5, 57.1], [9, 96.8, 45.3], [10, 96.8, 68.8], [11, 17.4, 14.2]]}
/>
</TryModule>

### Motion

| Control | Qué hace |
|---|---|
| **LFO** | El barrido es uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module). El menú de la pestaña elige cuál (el X de la dimensión al cargar) y el hexágono enciende y apaga el barrido. Su **Rate in** (Hz, Beats o un valor del Mundo), su **Rate**, su **Shape** y su **LFO depth** son de ese LFO, compartidos con todo lo demás que lo lea. Un barrido, arriba y de vuelta, tarda un ciclo: lento (1 compás, o 0.5 Hz) es un remolino largo; rápido (1/16, o unos pocos Hz) se vuelve un latido. |
| <Dot>3</Dot>**Depth** | Cuánto viajan los notches. Al 100 % se mueven tres octavas hacia cada lado; al 50 % (al cargar), una y media; al 0 % se quedan quietos en un color. |
| <Dot>4</Dot>**Phase** | Separa el barrido del lado derecho del izquierdo. En 0° los dos lados se mueven juntos; 90° (al cargar) hace girar el barrido por la imagen estéreo; 180° los barre uno contra otro, lo más ancho. |

Arranca, detén o salta con el transporte y un barrido en **Beats** vuelve deslizándose al compás, sin clic.

### Colour

| Control | Qué hace |
|---|---|
| <Dot>5</Dot>**Feedback** | La perilla grande. Devuelve el phaser a sí mismo. **Positivo** afila los notches y hace resonar entre ellos un pico parecido a una vocal; **negativo** lo vuelve hueco y nasal. −95 … +95 %, +40 % al cargar, el color clásico que resuena un poco. Subirlo no hace el sonido más fuerte: el nivel se mantiene. |
| <Dot>6</Dot>**Notches** | Cuántos notches barren el sonido: **1**, **2** (al cargar, el pedal clásico), **3** o **4**, denso y acuoso. Puedes cambiarlo mientras suena, y mapearlo: pasa con un fundido. |
| <Dot>7</Dot>**Centre** | Dónde se sitúa el barrido, 100 Hz … 4 kHz (700 Hz al cargar). Más bajo es más oscuro y gutural, más alto es más aireado. |
| <Dot>8</Dot>**Low cut** | Deja fuera del phaser todo lo que está por debajo de esta frecuencia, así que los graves siguen firmes y sin phaser bajo un loop que lo lleva. **Off** en 20 Hz. |

### Output

<Dot>9</Dot>**Dry/wet** mezcla el sonido seco con la copia, y <Dot>10</Dot>**Level** ajusta el nivel que sale.

- **El 50 % es el punto justo:** el sonido seco y la copia al mismo nivel se cancelan por completo en los notches, así que
  el barrido es más profundo. Úsalo como ajuste normal.
- **El 100 % es el ajuste de vibe:** oyes la copia sola. Por sí solo, un cambio de fase no tiene
  notches, así que lo que queda es un vibrato suave y ondulante mientras se mueve la fase.

En una Luna empieza con Dry/wet al 100 % y devuelve solo el efecto; el nivel de la Luna decide cuánto
oyes (mira [Efectos de audio](/docs/orbiters/audio-effects)).

### La pantalla

<Dot>11</Dot>Una fila de lunas recorre el espectro, los graves a la izquierda, los agudos a la derecha, sobre un
horizonte marcado de 20 Hz a 20 kHz.

- **Las lunas oscuras son los notches.** Las lunas se quedan donde están; sus fases van rodando con el
  barrido.
- **El sol** que recorre el arco de puntos es donde está el barrido ahora.
- **El número grande, abajo a la izquierda, es Dry/wet.** Al 0 % todo el dibujo se apaga (**Dry · 0 %**).
  Abajo a la derecha, un dial muestra **Feedback**.
- **La palabra** es **Swirl**, **Throb** (2 Hz o más rápido), **Ringing** (Feedback a partir de +60 %),
  **Hollow** (por debajo de 0), **Vibe** (Dry/wet a partir del 95 %) o **Dry · 0 %**.

## One Phaser

<TryModule module="onePhaser" set="amount:60" source="pad">
<ModulePicture
  src="/img/orbiters/audio-effects/one-phaser.jpg"
  alt="El One Phaser con Amount al 60 %: la cara de la luna entre dos bancos de nubes en la pantalla Sweep, junto a la perilla Amount."
  dots={[[1, 89.5, 54.2], [2, 39.5, 12.2]]}
/>
</TryModule>

Una sola perilla, <Dot>1</Dot>**Amount**, con la insignia One. Va hacia los dos lados desde 0, y cada lado es un phaser distinto;
en 0 no hace nada, y hacia cualquier lado el nivel se queda donde estaba y los graves (por debajo de 120 Hz) siguen
limpios, así que es seguro en un loop o en una mezcla entera.

- **Gírala a la derecha: el Swirl.** Un barrido lento y ancho gira por el sonido, con los dos lados separados
  un cuarto de vuelta. Un poco es un movimiento suave en el aire; a tope, un remolino profundo y exuberante por
  tres octavas, una vuelta cada cinco segundos más o menos, con un pico que resuena suavemente.
- **Gírala a la izquierda: el Throb.** Un latido rápido de muchos notches, los dos lados a la vez, así que late más
  que girar. Un poco es un destello rápido a 2 o 3 Hz; a tope, un latido de 6 Hz con cuatro notches, hueco
  y nasal.

Mapea Amount a un <Term id="axis">eje</Term> y un solo gesto va del latido, pasando por el sonido seco, al remolino.

### La pantalla

<Dot>2</Dot>Viaje a la Luna, la película de Méliès de 1902: la cara de la luna entre dos bancos de nubes. En 0 es la
luna antes del alunizaje, quieta y apagada. Hacia cualquier lado, la cápsula entra volando desde arriba a la izquierda
hacia su ojo izquierdo, más cerca cuanto más crece Amount, y **al 30 % aterriza** en el ojo y ahí se queda.

- **En el Swirl** (derecha) la luz se desliza despacio por la cara con el barrido, con la sombra del lado
  derecho tenue y un cuarto de vuelta por detrás; la boca se abre y se cierra como una vocal, y las nubes se hinchan.
- **En el Throb** (izquierda) la luna hace una mueca cuando aterriza la cápsula: el otro ojo apretado y una
  gran mueca. El barrido es demasiado rápido para dibujarlo uno a uno, así que sus dos extremos se ven tenues.

El número grande es Amount: arrástralo hacia arriba o hacia abajo para girarlo, como harías con la perilla.

## Pruébalo

- **El remolino clásico en un piano eléctrico o un pad.** El Phaser en un Mundo: Dry/wet **50 %**, su LFO en **Beats** a **1 bar**, **2** notches, Feedback **+40 %**. Para un giro más lento pon el Rate a **4 bars**.
- **Un loop de batería con phaser y un bombo firme.** Low cut a **150 Hz**, Notches **4**, el Rate del LFO a **1/2**, Depth **70 %**. Los hi-hats y la caja giran; el bombo se queda donde estaba.
- **Un lead hueco que habla.** Feedback **−70 %**, Centre **1.2 kHz**, Depth **100 %**, Phase **0°**.
- **Un solo gesto.** El One Phaser con Amount en un eje: el Throb hacia un lado, el sonido seco en el centro, el Swirl hacia el otro.

## Mapeo

Todos los controles del Phaser se pueden mapear a los ejes del Orbitador, y el encendido del LFO a sus botones; el Amount del One Phaser
se mapea como cualquier perilla: mira [Editar](/docs/orbiters/edit).
