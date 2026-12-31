---
title: Compressor
sidebar_position: 18
sidebar_custom_props:
  icon: Gauge
---

Dos compresores igualan el nivel de un sonido: el **Compressor**, con todos los controles a mano, y el
**One Compressor**, una sola perilla que da cohesión a una mezcla hacia un lado y levanta sus detalles suaves hacia el otro. Un
compresor baja un sonido cuando se pone fuerte, así que las partes suaves y las fuertes quedan más
cerca. Los dos van en cualquier rack de efectos, como **inserción**: en la batería, un bajo, una voz o la
<Term id="star">Estrella</Term>.

:::tip[Carga sin hacer nada]

El Compressor carga con Ratio 1:1 y el One Compressor con Amount 0: el sonido pasa exactamente como
entró.

:::

## Compressor

<TryModule module="compressor" set="ratio:4,threshold:-24" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/compressor.jpg"
  wide
  alt="El Compressor con Threshold a −24 dB, Ratio 4:1, en una batería: las pantallas Transfer y Reduction, después Detector (Threshold, Ratio, Knee), Envelope (Attack, Release, SC high-pass) y Output (Makeup, Dry/wet, Level)."
  dots={[[1, 9.7, 78.8], [2, 24.1, 78.8], [3, 35.3, 78.8], [4, 48, 78.8], [5, 59.2, 78.8], [6, 70.5, 78.8], [7, 81.4, 78.8], [8, 88.3, 78.8], [9, 95.2, 78.8], [10, 40, 12.5], [11, 89.5, 12.5]]}
/>
</TryModule>

### Detector

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Threshold** | El nivel por encima del cual el compresor baja el sonido, −60 … 0 dB (−18 dB al cargar). Más bajo atrapa más sonido. |
| <Dot>2</Dot>**Ratio** | Con cuánta fuerza baja lo que pasa del umbral, 1:1 … 20:1. En **1:1** (al cargar) está apagado; de 2:1 a 4:1 es suave; a partir de 10:1 mantiene el nivel casi plano. |
| <Dot>3</Dot>**Knee** | Lo suave que empieza, 0 … 24 dB (6 dB al cargar). En 0 entra de golpe, en esquina; más ancho, entra poco a poco. |

### Envelope

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**Attack** | Lo rápido que aprieta cuando el sonido se pasa, 0.1 … 200 ms (12 ms al cargar). Más lento deja pasar el principio de cada golpe, así que la batería conserva su pegada. |
| <Dot>5</Dot>**Release** | Lo rápido que suelta cuando el sonido vuelve a bajar, 5 ms … 2 s (180 ms al cargar). Rápido bombea con el ritmo; lento se recupera con suavidad. |
| <Dot>6</Dot>**SC high-pass** | Un pasa-altos sobre lo que escucha el compresor (su side-chain), no sobre lo que oyes tú. Por debajo de esta frecuencia el compresor no escucha, así que un bombo no hunde la mezcla entera. Nunca filtra el sonido en sí. **Off** en 20 Hz, hasta 500 Hz. |

### Output

| Control | Qué hace |
|---|---|
| <Dot>7</Dot>**Makeup** | Ganancia sobre el sonido comprimido, 0 … 24 dB, para recuperar el nivel que quitó el compresor. Es manual: nunca sigue a la reducción. |
| <Dot>8</Dot>**Dry/wet** | El equilibrio entre el sonido seco y el comprimido. **100 %** al cargar; por debajo es compresión en paralelo: el sonido aplastado bajo el intacto. |
| <Dot>9</Dot>**Level** | El nivel de salida del módulo, incluido el sonido seco. |

### Las pantallas

<Dot>10</Dot>**Transfer.** La línea blanca es el nivel que sale frente al que entra: sigue la diagonal
fina hasta el umbral y después se dobla, tan plana como diga Ratio. La línea vertical es el
**Threshold** y la banda de alrededor, el **Knee**. Mientras hay sonido, el punto de la línea es el nivel
que oye el compresor (después de SC high-pass). Encima, el ratio y el knee; debajo, el umbral y el
ancho del knee o, con SC high-pass encendido, la frecuencia por encima de la cual escucha.

<Dot>11</Dot>**Reduction.** Cuánto baja el sonido el compresor en este momento: la barra
cae desde arriba mientras trabaja, hasta 40 dB, y el número de debajo es la reducción en dB.

## One Compressor

<TryModule module="oneCompressor" set="amount:60" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/one-compressor.jpg"
  alt="El One Compressor con Amount al 60 %: la prensa sobre el bloque en la pantalla Reduction, junto a la perilla Amount."
  dots={[[1, 89.5, 54.2], [2, 39.5, 12.2]]}
/>
</TryModule>

Una sola perilla, <Dot>1</Dot>**Amount**, con la insignia One. Va hacia los dos lados desde 0, y cada lado es un
compresor distinto; en 0 no hace nada, y hacia cualquier lado el nivel se queda donde estaba.

- **Gírala a la derecha: Glue.** La mezcla queda más unida. El umbral, el ratio y el attack se mueven juntos
  mientras giras.
- **Gírala a la izquierda: Lift.** Un compresor fuerte mezclado bajo el sonido seco, así que los detalles suaves suben y los
  golpes siguen enteros.

Mapea Amount a un <Term id="axis">eje</Term> y un solo gesto va de Lift, pasando por el sonido seco,
a Glue.

### La pantalla

<Dot>2</Dot>**La prensa.** La mezcla es un bloque sobre una placa, y una prensa baja sobre él tanto como
se está bajando el sonido: lejos del bloque a 0 dB, lo toca cuando empieza la cohesión, y pasados 6 dB lo aplasta
y le saca gotas. El bloque respira con el nivel del sonido mientras suena. La escalera
de la derecha se enciende de 0.3 a 24 dB de reducción. El número grande es Amount: arrástralo hacia arriba o hacia abajo para girarlo, como harías con la perilla.

## Pruébalo

- **Batería con pegada.** Threshold **−20 dB**, Ratio **4:1**, Attack **30 ms**, Release **120 ms**: el principio de cada golpe pasa y la cola queda sujeta. Recupera el nivel con **Makeup**.
- **Un bajo más constante.** Ratio **6:1**, Attack **5 ms**, Release **200 ms**, y baja el Threshold hasta que Reduction marque de 4 a 6 dB en las notas fuertes.
- **Cohesión en todo el Orbitador.** En la Estrella: Ratio **2:1**, el Threshold donde Reduction apenas se mueva (1 o 2 dB), SC high-pass **120 Hz** para que el bombo no haga bombear la mezcla.
- **Batería en paralelo.** Ratio **10:1**, Threshold **−30 dB**, Dry/wet **40 %**: una copia aplastada bajo la batería intacta.

## Mapeo

Todos los controles del Compressor se pueden mapear a los ejes del Orbitador, y el Amount del One Compressor se mapea como
cualquier perilla: mira [Editar](/docs/orbiters/edit).
