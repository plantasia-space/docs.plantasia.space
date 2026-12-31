---
title: Auto-panner
sidebar_position: 6
sidebar_custom_props:
  icon: MoveHorizontal
---

Dos auto-panners mueven un sonido entre la izquierda y la derecha, por su cuenta: el **Auto-panner**, con todos
los controles a mano, y el **One Auto-panner**, una sola perilla con un corte seco a tiempo hacia un lado y una
deriva lenta hacia el otro. Los dos van en cualquier rack de efectos, casi siempre como **inserción** en un pad, un hi-hat o una
línea de sinte, y se comportan igual estén donde estén.

El sonido viaja por la imagen estéreo y vuelve **sin sonar más fuerte ni más flojo por el
camino**: esté donde esté, los dos altavoces juntos lo tocan al mismo nivel. Esa es la diferencia
con un trémolo, donde es el nivel lo que sube y baja.

:::tip[Carga sin hacer nada]

Los dos cargan sin hacer nada (Amount 0): sube Amount para poner el sonido en movimiento.

:::

## Auto-panner

<TryModule module="autoPanner" set="amount:80" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/auto-panner.jpg"
  wide
  alt="El Auto-panner sonando con Amount al 80 %, Glide: la pantalla Position dibuja el camino del sonido a 1.0 Hz, después Motion, Colour y Output."
  dots={[[1, 73.1, 14.7], [2, 53.4, 58.3], [3, 65.8, 58.3], [4, 75.5, 58.3], [5, 86.4, 57.1], [6, 95.9, 57.1], [7, 22.5, 14.2]]}
/>
</TryModule>

### Motion

| Control | Qué hace |
|---|---|
| **LFO** | El movimiento es uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module). El menú de la pestaña elige cuál (el X de la dimensión al cargar) y el hexágono enciende y apaga el movimiento. Su **Rate in** (Hz, Beats o un valor del Mundo), su **Rate** (un viaje de lado a lado y de vuelta), su **Shape** y su **LFO depth** son de ese LFO, compartidos con todo lo demás que lo lea. |
| <Dot>2</Dot>**Amount** | Cuánto viaja el sonido: al 100 % va del todo a la izquierda y del todo a la derecha, al 50 % hasta la mitad de cada lado. **0 %** al cargar: el sonido tal como entró. |

**Shape: maneras de viajar.** La Shape del LFO: la senoidal se entretiene en cada lado; la triangular barre por igual; la cuadrada
salta y se queda, el paneo cortado de un hi-hat o un pad; las rampas barren hacia un lado y saltan de vuelta; la aleatoria
cae en un sitio nuevo en cada viaje. Mapea Shape a un <Term id="axis">eje</Term> y pasa
suavemente de deslizarse a cortar.

**A tiempo.** Con el Rate in del LFO en **Beats**, el movimiento va atado al pulso del Orbitador,
no solo a su velocidad: un viaje empieza en el pulso. En **1/2** y **Square** el sonido cambia de lado en
cada tiempo. Todos los jugadores
de una sala se mueven a la vez. Arranca, detén o salta con el transporte y el movimiento vuelve al
pulso deslizándose, sin clic.

### Colour

| Control | Qué hace |
|---|---|
| <Dot>5</Dot>**Low cut** | Deja todo lo que está por debajo de esta frecuencia **en el centro**, así que el bajo y el bombo no van de oreja a oreja. **Off** en 20 Hz (al cargar), hasta 1 kHz. |

**El low cut deja los graves en el centro, no los quita.** Por debajo del corte el sonido se queda donde
estaba con cualquier Amount; por encima, viaja. Así, un auto-panner en un loop completo puede mover los hi-hats y los
pads mientras el bombo y el bajo siguen en el centro: pon Low cut entre 150 y 250 Hz más o menos.

### Output

<Dot>6</Dot>**Level** ajusta el nivel que sale. No hay Dry/wet: mezclar una copia que viaja con el
sonido quieto es lo mismo que menos Amount, así que Amount es el "cuánto".

**Un sonido estéreo** se mueve como un balance, así que un hi-hat que ya está a la izquierda solo sube y baja; pon el
Auto-panner antes de cualquier efecto estéreo para que un sonido viaje.

### La pantalla

<Dot>7</Dot>**Flight.** Un cable cruza la parte de arriba, y el sonido es el punto que lleva encima, donde está ahora. Debajo del
cable su camino va bajando, como una pluma sobre un rollo de papel en movimiento.

- **Shape** es la forma del camino: una triangular hace un zigzag regular, una senoidal se desliza, una cuadrada son tramos planos
  unidos por saltos.
- **Amount** es lo ancho que oscila el camino, y el número pequeño de la esquina inferior izquierda. Al 0 % el
  dibujo se vuelve gris: **Still · 0 %**.
- **La palabra** de encima del dibujo sigue a Shape: **Sweep**, **Glide**, **Swing** o **Chop**.
- **El pájaro** del cable tiene vida propia: descansa, se da la vuelta, aletea y de vez en cuando
  vuela a otro sitio. No indica nada; vive ahí mientras hay sonido.

## One Auto-panner

<TryModule module="oneAutoPanner" set="amount:60" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/one-auto-panner.jpg"
  alt="El One Auto-panner con Amount al 60 %: un reloj de cuco con su péndulo en la pantalla Position, junto a la perilla Amount."
  dots={[[1, 89.5, 54.2], [2, 39.5, 12.2]]}
/>
</TryModule>

Una sola perilla, <Dot>1</Dot>**Amount**, con la insignia One. Va hacia los dos lados desde 0, y cada lado es un paneo
distinto; en 0 no hace nada. Hacia cualquier lado el nivel se queda donde estaba y los graves (por debajo de 120 Hz)
siguen en el centro, así que es seguro en un loop o en una mezcla entera.

- **Gírala a la derecha: Drift.** El sonido flota despacio por el campo estéreo y vuelve. Un poco, respira
  ligeramente fuera del centro; a tope, vaga de un lado al otro, un viaje cada
  5 segundos más o menos. Drift no sigue el pulso.
- **Gírala a la izquierda: Chop.** El sonido salta de lado a lado a tiempo, a la izquierda en un tiempo, a la derecha en
  el siguiente. Un poco es una inclinación suave que marca el pulso; a tope, todo a la izquierda y todo a la derecha
  con bordes afilados.

Mapea Amount a un <Term id="axis">eje</Term> y un solo gesto va del corte, pasando por el sonido
quieto, a la deriva.

### La pantalla

<Dot>2</Dot>**Un reloj de cuco.** Su péndulo cuelga sobre el sonido, y su ángulo es donde está el sonido: con
Chop marca el pulso de lado a lado, con Drift oscila despacio. Un arco de puntos debajo muestra
hasta dónde lo deja oscilar Amount. De vez en cuando, cuando le parece, el cuco se asoma a su puerta para
cantar. En 0 el péndulo cuelga recto y quieto. La escalera de la derecha sigue el nivel del
sonido. El número grande es Amount: arrástralo hacia arriba o hacia abajo para girarlo, como harías con la perilla.

## Pruébalo

- **Hi-hats que viajan.** En una línea de hi-hat o de shaker: Amount **70 %**, el Rate in del LFO en **Beats**, Rate **1/2**, Shape **Sine**. Los hi-hats cruzan la imagen una vez cada medio compás.
- **Un corte de ping-pong.** En un stab de sinte: el LFO en **Beats**, Rate **1/4**, Shape **Square**, Amount **100 %**. Un viaje de ida y vuelta dura una negra, así que cada corchea cae en el otro lado.
- **Un loop que se mueve con un bombo firme.** Amount **60 %**, el Rate del LFO a **0.25 Hz**, Low cut **150 Hz**: los agudos del loop derivan y los graves siguen en el centro.
- **Un solo gesto.** El One Auto-panner con Amount en un eje: Chop hacia un lado, el sonido quieto en el centro, Drift hacia el otro.

## Mapeo

Todos los controles del Auto-panner se pueden mapear a los ejes del Orbitador, y el encendido del LFO a sus botones; el Amount del One
Auto-panner se mapea como cualquier perilla, con el reposo en 0: mira [Editar](/docs/orbiters/edit).
