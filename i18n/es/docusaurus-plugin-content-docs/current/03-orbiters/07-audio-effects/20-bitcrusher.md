---
title: Bitcrusher
sidebar_position: 20
sidebar_custom_props:
  icon: Binary
---

El **Bitcrusher** hace un sonido tosco y digital a propósito: menos bits, menos muestras y un techo
duro que recorta, pliega o da la vuelta a lo que lo supera. Es el sonido de los viejos samplers y de las
consolas de videojuegos, de un grano ligero a ruido roto. Va en cualquier rack de efectos, casi siempre como **inserción**
en la batería, una línea de sinte o un loop.

:::tip[Carga sin hacer nada]

El Bitcrusher carga a 24 bit, Downsampling 1×, Clip level 0 dB y Drive 0 dB: el sonido pasa como
entró.

:::

<TryModule module="bitcrusher" set="resolution:8,downsample:6" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/bitcrusher.jpg"
  alt="El Bitcrusher a 8 bit, Downsampling 6×, modo Clip: la pantalla Output, después Distortion (Mode, Clip level, Drive), Crush (Resolution, Downsampling) y Output."
  dots={[[1, 4.5, 56.1], [2, 14.1, 79], [3, 38.4, 79], [4, 65.9, 68.5], [5, 65.9, 90.2], [6, 89.7, 63.3], [7, 89.7, 86.8], [8, 50, 12.5]]}
/>
</TryModule>

## Distortion

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Mode** | Qué pasa con los picos por encima del clip level: **Fold** los dobla hacia abajo, **Clip** (al cargar) los corta planos, **Wrap** los manda al otro lado, lo más áspero. |
| <Dot>2</Dot>**Clip level** | El techo por encima del cual actúa el modo, −48 … 0 dB. Es también lo más fuerte que llega a sonar la salida, así que bajarlo hace el sonido más flojo: recupéralo con Level. |
| <Dot>3</Dot>**Drive** | Ganancia contra el techo, 0 … 48 dB: con más drive, más sonido lo supera. |

## Crush

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**Resolution** | La profundidad de bits, 1 … 24 bit. **24** (al cargar) es apagado; más bajo es más tosco y ruidoso. Alrededor de 8 bit es un viejo sampler; por debajo de 4 el sonido se rompe en escalones. |
| <Dot>5</Dot>**Downsampling** | Mantiene cada muestra durante este número de muestras, 1× … 100×. **1×** (al cargar) es apagado; más alto es más apagado y añade un timbre metálico. El tono y la velocidad no cambian nunca. |

## Output

| Control | Qué hace |
|---|---|
| <Dot>6</Dot>**Dry/wet** | El equilibrio entre el sonido seco y el triturado. **100 %** al cargar. |
| <Dot>7</Dot>**Level** | Compensa el nivel que quita un Clip level o una Resolution bajos. |

## La pantalla

<Dot>8</Dot>**Output.** Un ciclo de una onda senoidal tal como la devolvería el Bitcrusher: la línea fina es la
onda que entra, la blanca la que sale. Los escalones de arriba abajo son la **Resolution**, los tramos
planos entre los puntos el **Downsampling**, y las dos líneas de puntos el **Clip level**, con una
marca a la izquierda que puedes arrastrar. La palabra de encima dice qué está trabajando: el modo (**Fold**, **Clip** o
**Wrap**) cuando Drive está subido o el Clip level bajado, **Crushed** cuando Resolution o Downsampling están puestos,
**Neutral** cuando no hay nada. Debajo, el clip level, y después los bits y el downsampling.

## Pruébalo

- **Un viejo sampler en la batería.** Resolution **12 bit**, Downsampling **3×**: un grano ligero y unos agudos más oscuros.
- **Un lead de consola.** En una línea de sinte sencilla: Resolution **6 bit**, Downsampling **8×**.
- **Una radio rota.** Mode **Wrap**, Drive **18 dB**, Clip level **−12 dB**, Dry/wet **60 %**, y después sube Level unos 12 dB.
- **Deterioro en un eje.** Mapea **Downsampling** de 1× a 30×: el sonido se deshace a medida que el eje se aleja del reposo y vuelve entero cuando regresa.

## Mapeo

Todas las perillas del Bitcrusher se pueden mapear a los ejes del Orbitador: mira [Editar](/docs/orbiters/edit). Mode es una
elección, nunca va en un eje.
