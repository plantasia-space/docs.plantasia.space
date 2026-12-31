---
title: Saturator
sidebar_position: 19
sidebar_custom_props:
  icon: Flame
---

Dos saturadores añaden calidez, y después suciedad: el **Saturator**, con todos los controles a mano, y el **One
Saturator**, una sola perilla con un crujido cálido hacia un lado y la dulzura de una válvula hacia el otro. Un saturador empuja un
sonido contra una curva que redondea sus picos, y eso añade armónicos: un poco engorda un sonido, mucho
lo distorsiona. Los dos van en cualquier rack de efectos, casi siempre como **inserción** en la batería, un bajo, un sinte o una
voz.

**El nivel se queda donde estaba.** Subir Drive hace el sonido más denso, no más fuerte, así que puedes
juzgar el color de oído.

:::tip[Carga sin hacer nada]

El Saturator carga con Drive a 0 dB y el One Saturator con Amount 0: el sonido pasa como entró.

:::

## Saturator

<TryModule module="saturator" set="drive:18" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/saturator.jpg"
  alt="El Saturator con Drive a 18 dB, Warm, en una batería: las pantallas Curve y Harmonics, después Shape (Character, Drive, Tone) y Output."
  dots={[[1, 4.5, 56.1], [2, 22.8, 79], [3, 55.4, 79], [4, 85.6, 63.3], [5, 85.6, 86.8], [6, 28, 12.5], [7, 77, 12.5]]}
/>
</TryModule>

### Shape

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Character** | La curva. **Soft** es la más suave; **Warm** (al cargar) es más redonda y se espesa al saturar; **Tube** es asimétrica, y eso añade armónicos pares: cuerpo y dulzura. Cambia mientras suena, sin clic. |
| <Dot>2</Dot>**Drive** | Con cuánta fuerza se empuja el sonido contra la curva, 0 … 40 dB: calidez al principio, crujido más arriba. **0 dB** (al cargar) es apagado. |
| <Dot>3</Dot>**Tone** | Un pasa-bajos solo sobre el sonido saturado, 500 Hz … 20 kHz (8 kHz al cargar): más bajo doma el siseo. El sonido seco nunca se filtra. |

### Output

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**Dry/wet** | El equilibrio entre el sonido seco y el saturado. **100 %** al cargar. |
| <Dot>5</Dot>**Level** | El nivel de salida del módulo, incluido el sonido seco. |

### Las pantallas

<Dot>6</Dot>**Curve.** La línea blanca es lo que el Saturator hace a la onda: la diagonal fina es el
sonido intacto, y cuanto más se aplana la línea blanca arriba y abajo, más redondeados quedan los
picos. Se dibuja siempre a toda su altura sea cual sea el Drive: el dibujo es la forma, no el
volumen. Encima, el Character (**Off** con Drive en 0); debajo, el Drive.

<Dot>7</Dot>**Harmonics.** Una barra por cada armónico que añade la curva, el más grave a la izquierda, con una
marca donde **Tone** empieza a quitarlos. La palabra de encima dice **Odd** con Soft y Warm, y
**Odd + even** con Tube.

## One Saturator

<TryModule module="oneSaturator" set="amount:60" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/one-saturator.jpg"
  alt="El One Saturator con Amount al 60 %: la planta en flor de la pantalla Harmonics, junto a la perilla Amount."
  dots={[[1, 89.5, 54.2], [2, 39.5, 12.2]]}
/>
</TryModule>

Una sola perilla, <Dot>1</Dot>**Amount**, con la insignia One. Va hacia los dos lados desde 0, y cada lado es un
saturador distinto; en 0 no hace nada, y hacia cualquier lado el nivel se mantiene.

- **Gírala a la derecha: Warm.** De la calidez a un poco de crujido, con los agudos cerrándose mientras
  giras.
- **Gírala a la izquierda: Tube.** Cuerpo y dulzura, con los agudos abiertos.

Mapea Amount a un <Term id="axis">eje</Term> y un solo gesto va de la válvula, pasando por el sonido limpio,
al crujido.

### La pantalla

<Dot>2</Dot>**La flor.** Una planta cuyos pétalos son los armónicos que añade la perilla. En 0 es un capullo
cerrado; hacia cualquier lado, el tallo crece y florece. A la derecha (Warm) es una estrella de pétalos
puntiagudos: un par por cada armónico impar que se llega a oír, cada uno tan largo como fuerte suena, los de fuera
más cortos a medida que se cierran los agudos; pasada la mitad a los pétalos les salen dientes y saltan chispas: el crujido.
A la izquierda (Tube) es un tulipán: una copa de tres pétalos anchos, con un estambre dentro por cada armónico
par, y un brillo suave alrededor pasada la mitad. La escalera de la derecha cuenta los armónicos que
se oyen. El número grande es Amount: arrástralo hacia arriba o hacia abajo para girarlo, como harías con la perilla. Mientras hay sonido la planta respira y se inclina con su
nivel; en reposo es un dibujo quieto.

## Pruébalo

- **Un bajo más grueso.** Character **Tube**, Drive **10 dB**: el bajo gana armónicos por encima de su nota y se oye mejor en altavoces pequeños.
- **Batería con mordida.** Character **Warm**, Drive **18 dB**, Tone **6 kHz**, Dry/wet **50 %**: el crujido queda bajo los golpes limpios.
- **Un borde suave en un pad.** Character **Soft**, Drive **6 dB**: un poco de densidad, sin distorsión audible.
- **De limpio a crujido en un eje.** Mapea **Drive** de 0 a 24 dB. El nivel se mantiene, así que solo se mueve el color.

## Mapeo

Drive, Tone, Dry/wet y Level se pueden mapear a los ejes del Orbitador, y el Amount del One Saturator se mapea
como cualquier perilla: mira [Editar](/docs/orbiters/edit).
