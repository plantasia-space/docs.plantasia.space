---
title: Chorus
sidebar_position: 4
sidebar_custom_props:
  icon: AudioLines
---

Dos chorus hacen un sonido más ancho y más denso sin hacerlo más fuerte, más oscuro ni desafinado: el
**Chorus**, con todos los controles a mano, y el **One Chorus**, una sola perilla con un vaivén lento hacia un lado y
un destello rápido hacia el otro. Los dos van en cualquier rack de efectos, casi siempre como **inserción** en un pad, una voz de
sinte o una parte tipo guitarra. El Chorus también funciona en una **<Term id="moon">Luna</Term>**.

Un chorus toca unas cuantas copias del sonido, cada una con unos milisegundos de retraso, y no deja de mover ese
retraso. Las copias en movimiento se desafinan un poco respecto al original, y esa deriva es lo que
oyes como anchura y movimiento.

:::tip[Cómo cargan]

En un Mundo el Chorus carga con Dry/wet al 50 %, así que lo oyes en cuanto lo añades; en una Estrella carga al 0 %, y en una Luna al 100 %. El One Chorus carga sin hacer nada (Amount 0): súbelo para oírlo.

:::

## Chorus

<TryModule module="chorus" set="mix:50" source="pad">
<ModulePicture
  src="/img/orbiters/audio-effects/chorus.jpg"
  wide
  alt="El Chorus sonando con Dry/wet al 50 %: la pantalla Voices con dos voces a la deriva, después Motion, Colour y Output."
  dots={[[1, 49.0, 14.7], [2, 57.7, 14.7], [3, 60, 58.3], [4, 48.6, 58.3], [5, 70, 57.1], [6, 78.8, 57.1], [7, 87.6, 57.1], [8, 96.3, 45.3], [9, 96.3, 68.8], [10, 20.5, 14.2]]}
/>
</TryModule>

### Motion

| Control | Qué hace |
|---|---|
| **LFO** | El vaivén es uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module). El menú de la pestaña elige cuál (el X de la dimensión al cargar) y el hexágono enciende y apaga el vaivén (las copias se quedan quietas). Su **Rate in** (Hz, Beats o un valor del Mundo), su **Rate**, su **Shape** y su **LFO depth** son de ese LFO, compartidos con todo lo demás que lo lea. Los vaivenes lentos derivan; los rápidos destellan. |
| <Dot>4</Dot>**Depth** | Cuánto se alejan las copias del sonido: más profundidad, más movimiento y más desafinación. Al 0 % las copias no se mueven (un doblaje quieto). |

**Rate y Depth juntos deciden cuánto se desafina.** A 0.8 Hz y Depth al 50 %, Classic
desafina unos ±13 cents, un engrosamiento suave. Un ritmo rápido con toda la profundidad (3 Hz, 100 %) llega
a un semitono más o menos: más un vaivén que un chorus. La pantalla muestra la desafinación en cents mientras giras.

**A tiempo.** Con el Rate in del LFO en **Beats**, el chorus hace un vaivén por figura o por cierto número de
compases, así que un vaivén de 1 o 2 compases respira con la música. Arranca, detén o salta con el transporte y
nunca hace clic: el vaivén vuelve al pulso doblándose. Una cuadrada o una rampa con toda la profundidad tampoco hace correr
las copias hacia atrás: se deslizan hasta ahí.

### Colour

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Mode** | En el título de Colour: **Classic** (al cargar), dos copias, una por lado, que derivan una contra otra: el chorus de sinte. **Ensemble**: tres copias y un destello rápido encima, más exuberante y líquido, como una máquina de cuerdas. |
| <Dot>5</Dot>**Feedback** | Devuelve las copias por el chorus: más afilado y un poco metálico. Hasta 50 %; más allá es el sonido de un flanger. |
| <Dot>6</Dot>**Width** | Lo separadas que están las copias: al 100 % (al cargar) son tan anchas como las hace el modo, al 0 % el chorus está en el centro. El sonido seco no se toca nunca. |
| <Dot>7</Dot>**Low cut** | Deja todo lo que está por debajo de esta frecuencia **fuera del chorus**, así que los graves siguen limpios, centrados y afinados. **Off** en 20 Hz (al cargar). |

**El low cut deja los graves secos, no los quita.** Por debajo del corte el sonido pasa como entró;
por encima, lleva chorus. Así, un chorus en una línea de bajo, o en una mezcla entera, puede engordar los
agudos mientras los graves siguen firmes: pon Low cut entre 150 y 250 Hz más o menos.

### Output

<Dot>8</Dot>**Dry/wet** mezcla el sonido seco con las copias; 50 % es la mezcla clásica de chorus.
<Dot>9</Dot>**Level** ajusta el nivel que sale. Un sonido mono se abre a estéreo; uno estéreo conserva su
imagen.

En una Luna empieza con Dry/wet al 100 % y devuelve solo el efecto; el nivel de la Luna decide cuánto
oyes (mira [Efectos de audio](/docs/orbiters/audio-effects)).

### La pantalla

<Dot>10</Dot>**Voices.** El sonido entra por la izquierda como una línea y se divide en las voces: dos en Classic,
tres en Ensemble (la del centro en el color de acento). Tras dividirse se separan y se cruzan, como una trenza:
esa deriva es la desafinación.

- **El número grande, arriba a la izquierda, es Dry/wet.** Al 0 % el dibujo se vuelve gris: **Dry · 0 %**.
- **Depth** es cuánto se alejan las voces, y **Width**, lo separadas que están; al 0 % se
  quedan en una sola línea.
- **Low cut** es una barra corta sobre la línea: el sonido sigue siendo una sola línea hasta la barra y se divide
  después.

## One Chorus

<TryModule module="oneChorus" set="amount:60" source="pad">
<ModulePicture
  src="/img/orbiters/audio-effects/one-chorus.jpg"
  alt="El One Chorus con Amount al 60 %: dos hebras que se enrollan alrededor de una línea en la pantalla Voices, junto a la perilla Amount."
  dots={[[1, 89.5, 54.2], [2, 39.5, 12.2]]}
/>
</TryModule>

Una sola perilla, <Dot>1</Dot>**Amount**, con la insignia One. Va hacia los dos lados desde 0, y cada lado es un chorus
distinto; en 0 no hace nada, y hacia cualquier lado el nivel se queda donde estaba y los graves (por debajo de
120 Hz) nunca llevan chorus, así que es seguro en cualquier cosa, incluida una línea de bajo.

- **Gírala a la derecha: Sway.** El sonido se ensancha y se mueve con suavidad. Un poco da un leve doblaje
  estéreo que notas más cuando se va; a tope, un vaivén claro, lento y ancho, muy marcado
  al final.
- **Gírala a la izquierda: Shimmer.** El sonido tiembla, rápido y poco profundo, un destello cristalino en los agudos, como
  un conjunto de cuerdas o la bocina de un altavoz giratorio.

Mapea Amount a un <Term id="axis">eje</Term> y un solo gesto va de un destello, pasando por el sonido seco, a un vaivén.

### La pantalla

<Dot>2</Dot>**Chorus waves.** Lleva el nombre de las ondas de coro del campo magnético de la Tierra, que suenan como
el canto de los pájaros. Una línea sube recta desde el sonido, y las dos copias se enrollan a su alrededor: una onda que viaja
hacia arriba, y una hebra de puntos que viaja hacia abajo y se apiña por el camino. Donde pasan por detrás de la línea se
atenúan. En Sway se enrollan anchas, largas y despacio; en Shimmer, apretadas, cortas y rápido. En 0 descansan,
estrechas, grises y quietas. La escalera de la derecha sigue lo fuerte que suenan las copias. El número grande es Amount: arrástralo hacia arriba o hacia abajo para girarlo, como harías con la perilla.

## Pruébalo

- **El chorus de sinte en un pad o en una sierra sola.** En un Mundo: **Classic**, el Rate del LFO a **0.8 Hz**, Depth **50 %**, Dry/wet **50 %**. Una voz se convierte en una pareja ancha.
- **Una máquina de cuerdas.** Mode **Ensemble**, Depth **60 %**, el Rate del LFO a **0.5 Hz**: tres copias y un destello encima.
- **Un bajo ancho que sigue afinado.** Low cut **200 Hz**, Depth **40 %**: los graves pasan directos y solo se ensanchan los agudos.
- **Un solo gesto.** El One Chorus con Amount en un eje.

## Mapeo

Todos los controles del Chorus se pueden mapear a los ejes del Orbitador, y Mode y el encendido del LFO a sus botones; el Amount del One
Chorus se mapea como cualquier perilla, con el reposo en 0: mira [Editar](/docs/orbiters/edit).
