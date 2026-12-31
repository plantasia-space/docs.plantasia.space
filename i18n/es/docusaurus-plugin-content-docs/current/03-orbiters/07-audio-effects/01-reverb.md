---
title: Reverb
sidebar_position: 1
sidebar_custom_props:
  icon: Waves
---

Dos reverbs ponen un sonido en un espacio, de una sala pequeña a un gran salón: la **Reverb**, con todos
los controles a mano, y la **One Reverb**, una sola perilla que lo hace todo. Las dos van en cualquier rack de efectos. La
casa de la Reverb es una **<Term id="moon">Luna</Term>**; la One Reverb suele ser una inserción en una <Term id="world-dimension">dimensión del Mundo</Term> o en la <Term id="star">Estrella</Term>.

:::tip[Cómo cargan]

En un Mundo la Reverb carga con Dry/wet al 50 %, así que la oyes en cuanto la añades; en una Estrella carga al 0 %, y en una Luna al 100 %. La One Reverb carga sin hacer nada (Amount 0 %): súbela para oírla.

:::

## Reverb

<TryModule module="reverb" set="mix:50" source="piano">
<ModulePicture
  src="/img/orbiters/audio-effects/reverb.jpg"
  wide
  alt="La Reverb sonando con Dry/wet al 50 %: la pantalla Space, después Space (Freeze, Decay, Pre-delay, Bass), Tone y Output."
  dots={[[1, 41.3, 61.1], [2, 51, 61.1], [3, 58.5, 61.1], [4, 34.9, 20.4], [5, 67, 57.1], [6, 74.5, 57.1], [7, 82, 57.1], [8, 89.5, 57.1], [9, 96.8, 45.3], [10, 96.8, 68.8], [11, 17.4, 14.2]]}
/>
</TryModule>

### Space

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Decay** | Cuánto suena la cola: unos 0.5 s es una sala pequeña, de 2 a 4 s un salón, 10 s o más un baño de sonido. 0.2 … 20 s. |
| <Dot>2</Dot>**Pre-delay** | Un hueco antes de que empiece la reverb, 0 … 200 ms: mantiene el sonido delante de su sala. |
| <Dot>3</Dot>**Bass** | Cuánto suenan los graves, en comparación con Decay (×0.5 … ×2). Por debajo de ×1 las colas largas quedan limpias. |
| <Dot>4</Dot>**Freeze** | Mantiene la cola para siempre e impide que entre sonido nuevo: toca un acorde, congélalo y toca sobre el pad que deja. Apágalo y la cola vuelve a irse según Decay. Freeze se puede mapear a los botones del Orbitador. |

### Tone

Estos dan forma solo a la reverb; el sonido seco nunca se filtra.

| Control | Qué hace |
|---|---|
| <Dot>5</Dot>**Damping** | Por encima de esta frecuencia la cola se apaga más rápido: más bajo suena más oscuro y más lejano. 1 … 20 kHz. |
| <Dot>6</Dot>**Low cut** | Quita graves antes de la reverb, para que la cola no se enturbie. **Off** en 20 Hz. |
| <Dot>7</Dot>**High cut** | Quita agudos antes de la reverb, para una cola más suave y oscura. **Off** en 20 kHz. |
| <Dot>8</Dot>**Width** | Lo ancha que se abre la cola: 0 % es una cola mono. |

### Output

<Dot>9</Dot>**Dry/wet** mezcla el sonido seco con la reverb, y <Dot>10</Dot>**Level** ajusta el nivel que sale.

En una Luna empieza con Dry/wet al 100 % y devuelve solo el efecto; el nivel de la Luna decide cuánto
oyes (mira [Efectos de audio](/docs/orbiters/audio-effects)).

### La pantalla

<Dot>11</Dot>Un cubo de alambre cuelga en un cielo estrellado encima del sonido, y de él salen anillos.

- **El número grande, arriba a la izquierda, es Dry/wet**: cuánta reverb oyes. Al 0 % todo el dibujo
  se apaga (**Dry · 0 %**).
- **El tamaño del cubo es Decay**, y los anillos llegan más lejos cuanto más suena la cola.
- **La palabra** nombra el espacio según su Decay: **Room**, **Hall** o **Wash**.
- **Freeze** lo para todo donde está: **Frozen**.

## One Reverb

<TryModule module="oneReverb" set="amount:60" source="piano">
<ModulePicture
  src="/img/orbiters/audio-effects/one-reverb.jpg"
  alt="La One Reverb con Amount al 60 %: un pulpo que extiende los brazos sobre sus anillos de eco en la pantalla Space, junto a la perilla Amount."
  dots={[[1, 89.5, 54.2], [2, 39.5, 12.2]]}
/>
</TryModule>

Una sola perilla, <Dot>1</Dot>**Amount**, con la insignia One. Va hacia los dos lados desde 0, y cada lado es una reverb
distinta; en 0 no hace nada, y hacia cualquier lado el nivel se queda más o menos donde estaba.

- **Gírala a la derecha: Room, y después Hall.** El sonido pasa de una cabina seca a una sala cercana, y después a un
  salón largo y más oscuro. La primera mitad da aire a un sonido sin que suene "con reverb"; pasado +50 se abre
  a un salón.
- **Gírala a la izquierda: Plate, y después Bloom.** Una placa brillante y aireada con pocos graves. Más a la izquierda
  espera más antes de empezar y suena más tiempo, así que florece después de la nota.

Todo lo demás está decidido por ti: el decay, cómo se apagan los graves y los agudos, el pre-delay y los cortes.
Mapea Amount a un <Term id="axis">eje</Term> y un solo gesto va del florecimiento, pasando por el sonido seco, al salón.

### La pantalla

<Dot>2</Dot>Un pulpo flota encima del sonido, y sus brazos son la sala. En 0 se encogen bajo su cabeza,
grises y quietos. Hacia la derecha se estiran hacia abajo y hacia fuera sobre el suelo, cerca para una sala y lejos para un
salón; hacia la izquierda se abren a los lados y se curvan hacia arriba: la placa que florece. Unos anillos se extienden por el suelo
debajo de él, uno por cada segundo de cola más o menos, y mientras hay sonido los brazos se mecen y las manchas de
su cabeza se iluminan con el nivel de la reverb, igual que la escalera de la derecha. El número grande es Amount: arrástralo hacia arriba o hacia abajo para girarlo, como harías con la perilla.

## Pruébalo

- **Una sala alrededor de un piano seco.** Como inserción: Decay **0.8 s**, Pre-delay **10 ms**, Dry/wet **20 %**. El piano sigue delante y deja de sonar encerrado.
- **Un solo salón para todo el Mundo.** Una Reverb en la Luna I con Decay a **3 s** y Low cut a **200 Hz**, y después sube **Send Moon I** en cada dimensión que deba estar en el salón. El low cut evita que la cola se enturbie.
- **Un acorde congelado para tocar encima.** Toca un acorde, pulsa **Freeze** y toca una melodía sobre el pad que deja. Mapea Freeze a un botón para hacerlo mientras te mueves.
- **Un solo gesto.** La One Reverb con Amount en un eje: el florecimiento hacia un lado, el sonido seco en el centro, el salón hacia el otro.

## En la escena

Las dos reverbs sugieren el [Blur](/docs/orbiters/visual-modules/blur), un módulo visual: con **Visuales automáticos**
encendido, añadir una añade un Blur a la misma dimensión, y el cielo alrededor del cuerpo se desenfoca con el sonido.

## Mapeo

Todos los controles de la Reverb se pueden mapear a los ejes del Orbitador, y Freeze a sus botones; el Amount de la One
Reverb se mapea como cualquier perilla: mira [Editar](/docs/orbiters/edit).
