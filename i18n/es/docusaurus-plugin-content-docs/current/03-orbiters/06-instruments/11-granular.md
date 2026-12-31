---
title: Granular
sidebar_position: 11
sidebar_custom_props:
  icon: Sparkles
---

**Granular** toca el audio que eliges en un Orbitador de Audio como una nube de **granos**: trocitos cortos del
audio, de unos pocos a decenas por segundo, cada uno con su propio tono, lugar y dirección. Una voz se convierte en un
destello, un acorde en una textura congelada, un loop de batería en golpes dispersos. Como el
[Audio player](/docs/orbiters/instruments/audio-player), va a la cabeza del Mundo I, y todo lo que viene
después en la cadena lo oye.

Es un Audio player con granos encima: el grupo **Player** es el mismo reproductor (velocidad, tono, stretch,
formantes), y **Dry/wet** mezcla el audio tal como lo toca el reproductor con los granos.

Elige el audio con el <Dot>1</Dot>botón de la cabecera del módulo.

<ModulePicture
  src="/img/orbiters/instruments/granular.jpg"
  wide
  alt="Granular tal como carga, siguiendo al audio: la pantalla Audio con la forma de onda, el grupo Player plegado, después Grain (Density, Size, Pitch, Shape, Spread), Position (Follow o Hold, Position, Spray, Seek, Reverse) y Output."
  dots={[[1, 72.5, 4.1], [2, 2.4, 62], [3, 10.2, 83], [4, 19.5, 83], [5, 28.8, 83], [6, 38.1, 83], [7, 47.4, 83], [8, 83, 50.4], [9, 58.4, 83], [10, 67.7, 83], [11, 77, 83], [12, 86.3, 83], [13, 95.9, 63.3], [14, 95.9, 86.8], [15, 50, 12]]}
/>

## Player

<Dot>2</Dot>El grupo **Player** empieza plegado; ábrelo desde su columna. Sus controles son los del Audio
player, y mueven el audio del que se cortan los granos: **Speed**, **Tape** o **Stretch**,
**Quantize**, **Pitch**, **Formant**, **Keep formants** y **Tonality**. Mira cada uno en
[Audio player](/docs/orbiters/instruments/audio-player).

## Grain

| Control | Qué hace |
|---|---|
| <Dot>3</Dot>**Density** | Cuántos granos nacen por segundo, 0.5 … 80 (12 al cargar). Con pocos oyes cada uno; con muchos se funden en una sola textura. |
| <Dot>4</Dot>**Size** | Cuánto suena cada grano, 20 … 500 ms (120 ms al cargar): polvo abajo, manchas largas arriba. Junto con Density decide cuántos granos se superponen, seis como mucho. |
| <Dot>5</Dot>**Pitch** | La transposición de cada grano, −24 … +24 st, sumada a la del reproductor. |
| <Dot>6</Dot>**Shape** | Dónde está el pico de nivel de un grano: bajo, un ataque afilado y un final largo; alto, un crecimiento suave. |
| <Dot>7</Dot>**Spread** | Cuánto se puede alejar cada grano del centro, a la izquierda o a la derecha. |

## Position

| Control | Qué hace |
|---|---|
| <Dot>8</Dot>**Follow · Hold** | **Follow** (al cargar): los granos leen donde suena el audio, así que la nube recorre la canción con él. **Hold**: leen en Position mientras el audio sigue por debajo: un momento congelado. |
| <Dot>9</Dot>**Position** | En qué punto del audio leen los granos con Hold, 0 … 100 % de su duración. Con Follow dice n/a. |
| <Dot>10</Dot>**Spray** | Cada grano empieza hasta esta distancia a cada lado del punto de lectura, 0 … 1 s. Un poco mantiene vivo un sonido retenido; mucho lo dispersa. |
| <Dot>11</Dot>**Seek** | Hace que el punto de lectura se desplace por su cuenta, más lento o más rápido que el audio, incluso hacia atrás (−3 … +3 veces la velocidad del audio). |
| <Dot>12</Dot>**Reverse** | La probabilidad de que un grano toque su trozo hacia atrás. |

## Output

| Control | Qué hace |
|---|---|
| <Dot>13</Dot>**Dry/wet** | Seco es el audio como lo toca el reproductor; procesado, los granos. **75 %** al cargar. |
| <Dot>14</Dot>**Level** | El nivel del instrumento, después de Dry/wet, −60 … +6 dB. |

## La pantalla

<Dot>15</Dot>**Audio.** La forma de onda del audio entero, quieta. Tres cosas se mueven sobre ella:

- **La línea gris** es el cabezal, donde suena el audio.
- **La línea brillante** es el punto de lectura, donde se cortan los granos, con la etiqueta **Follow** o **Hold**. En
  Hold es un tirador: arrástralo por la forma de onda para poner **Position**. La caja que la rodea es tan ancha como
  **Spray** y tan alta como **Spread**.
- **Los cuadraditos** son los granos que suenan ahora, más arriba o más abajo según caen a la izquierda o a la derecha,
  y huecos cuando suenan hacia atrás.

Desplázate con la rueda sobre la pantalla para acercarla alrededor del puntero.

### Las esquinas y la cruz

Los cuatro rótulos de encima y de debajo de la forma de onda son controles: **Density** y **Size** arriba, **Pitch**
y **Dry/wet** abajo. Arrastra uno hacia arriba o hacia abajo; la barra fina de debajo de cada uno muestra dónde está, y un
doble clic lo devuelve a su valor de entrada. En un audio en streaming, Dry/wet dice que necesita el audio
completo.

La cruz mueve la caja de los granos: **Spray** a los lados, **Spread** arriba o abajo; los triángulos de
los bordes mueven solo uno.

## Pruébalo

- **Un momento congelado.** **Hold**, Position en una nota o un acorde sostenido, Spray **80 ms**, Size **200 ms**, Density **20 /s**, Dry/wet **100 %**: el momento queda suspendido en el aire mientras tocas encima.
- **Recorrer el audio a mano.** Hold, y mapea **Position** a un eje: mover el eje recorre la canción.
- **Un destello sobre la canción.** Follow, Pitch de los granos **+12 st**, Spread **80 %**, Dry/wet **40 %**: el audio sigue sonando, con una octava de granos dispersos a su alrededor.
- **Batería dispersa.** Sobre un loop: Size **40 ms**, Density **8 /s**, Reverse **50 %**, Spray **300 ms**.

## Mapeo

Todas las perillas pueden seguir a un <Term id="axis">eje</Term>, y Follow · Hold, Stretch, Quantize y Keep
formants a un botón: mira [Editar](/docs/orbiters/edit). Position (con Hold), Density y Size son las primeras
que conviene probar.
