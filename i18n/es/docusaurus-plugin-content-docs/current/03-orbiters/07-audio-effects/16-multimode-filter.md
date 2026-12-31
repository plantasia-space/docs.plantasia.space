---
title: Multimode filter
sidebar_position: 16
sidebar_custom_props:
  icon: Blend
---

El **Multimode filter** es el filtro de un sinte para cualquier sonido: pasa-bajos, pasa-altos, pasa-banda o notch,
limpio o con el gruñido de un ladder, y puede moverse solo, con un LFO (un ciclo lento y constante) o con el nivel del propio sonido.
Va en cualquier rack de efectos, casi siempre como **inserción** en un pad, un loop, un bajo o un bus de batería. Para una sola
perilla que barra una mezcla entera, mira [Filters](/docs/orbiters/audio-effects/filters).

:::tip[Funciona en cuanto lo añades]

El Multimode filter carga como un pasa-bajos limpio a 350 Hz, con el LFO y el Envelope apagados: el sonido se oscurece enseguida. Sube **Cutoff** para abrirlo.

:::

<TryModule module="multimodeFilter" set="lfoOn:on,resonance:45" source="pad">
<ModulePicture
  src="/img/orbiters/audio-effects/multimode-filter.jpg"
  wide
  alt="El Multimode filter como pasa-bajos a 350 Hz, Resonance 45 %, con el LFO encendido: las pantallas Response y LFO, después Filter (Type, Model, Slope, Cutoff, Resonance), las pestañas LFO y Envelope, y Output."
  dots={[[1, 14.5, 50.4], [2, 22.5, 50.4], [3, 33.8, 50.4], [4, 10.5, 76.2], [5, 26.1, 76.2], [6, 46.5, 50.4], [7, 67.5, 50.4], [8, 94.8, 63.3], [9, 94.8, 86.8], [10, 32, 12.5], [11, 82, 12.5]]}
/>
</TryModule>

## Filter

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Type** | Lo que el filtro deja pasar: **Low-pass** (al cargar) conserva lo que está por debajo del corte, **High-pass** lo que está por encima, **Band-pass** solo lo que hay alrededor, **Notch** todo menos eso. **Morph** añade una perilla que barre de uno a otro. |
| <Dot>2</Dot>**Model** | **Clean** (al cargar) nunca resuena por su cuenta, por alta que esté la resonancia. **Ladder** es el filtro de sinte clásico, con más gruñido: tiene una perilla **Drive**, y cerca de la resonancia máxima canta una nota propia. El ladder es un pasa-bajos o un pasa-altos. |
| <Dot>3</Dot>**Slope** | **12 dB/oct** (al cargar) o **24 dB/oct**, más empinado. |
| <Dot>4</Dot>**Cutoff** | La perilla grande: dónde trabaja el filtro, 20 Hz … 20 kHz (350 Hz al cargar). El LFO y la envolvente lo mueven desde aquí. |
| <Dot>5</Dot>**Resonance** | Un pico en el corte, 0 … 100 % (20 % al cargar). |
| **Morph** | Con Type en Morph: barre de pasa-bajos a pasa-banda, pasa-altos, notch y de vuelta a pasa-bajos. |
| **Drive** | Con el Ladder: ganancia hacia el filtro, 0 … 24 dB, para su gruñido. Level, en Output, la compensa. |

## LFO

<Dot>6</Dot>La pestaña **LFO** mueve el corte en un ciclo constante: uno de
[los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module), que se elige en el menú de la pestaña (el
X de la dimensión al cargar). El hexágono de la pestaña lo enciende y lo apaga, sin clic; el LFO
sigue corriendo para todo lo demás que lo lea.

| Control | Qué hace |
|---|---|
| **Rate in**, **Rate**, **Shape**, **LFO depth** | Son del propio LFO, compartidos con todo lo demás que lo lea: de dónde sale su ritmo (Hz, Beats o un valor del Mundo), lo rápido que va, su onda (de senoidal a triangular, rampa hacia arriba, cuadrada, rampa hacia abajo y **aleatoria**, un valor nuevo en cada ciclo) y lo profundo que es. |
| **Amount** | Cuánto barre el corte, 0 … 8 octavas, alrededor de Cutoff (2 octavas al cargar). |
| **Phase** | Separa el barrido del lado derecho del izquierdo: en 180° se mueven en sentidos opuestos. En **aleatoria**, una Phase por encima de 0 da a cada lado su propio valor (escalones estéreo); en 0 comparten uno. |
| **Spin** | Hace correr el LFO del lado derecho esta cantidad más rápido que el del izquierdo, hasta un 50 %, así que los dos se separan y vuelven a encontrarse. Mientras está por encima de 0, Phase descansa. |

## Envelope

<Dot>7</Dot>La pestaña **Envelope** mueve el corte con el nivel del propio sonido: los momentos fuertes abren el
filtro (o lo cierran). Su hexágono la enciende y la apaga.

| Control | Qué hace |
|---|---|
| **Amount** | Cuánto mueve el nivel el corte, −8 … +8 octavas (+3 al cargar): por encima de 0 los golpes abren el filtro, por debajo de 0 lo cierran. |
| **Sensitivity** | El nivel al que la envolvente llega a su Amount completo, −40 … 0 dB: más bajo para sonidos flojos. |
| **Attack** | Lo rápido que el filtro sigue una subida de nivel, 1 … 500 ms. |
| **Release** | Lo rápido que vuelve, 10 ms … 2 s. |

## Output

<Dot>8</Dot>**Dry/wet** mezcla el sonido seco con el filtrado (100 % al cargar), y
<Dot>9</Dot>**Level** ajusta el nivel que sale: la resonancia y el drive cambian lo fuerte que suena.

## Las pantallas

<Dot>10</Dot>**Response.** La línea blanca es lo que el filtro hace a cada frecuencia, los graves a la izquierda,
contando ya con Dry/wet. La línea vertical y el punto marcan el **Cutoff** que pones; puedes arrastrar el punto
para el corte y la resonancia. Las bandas sombreadas, con las etiquetas **LFO** y **Env**, son hasta dónde puede mover cada uno
el corte. Mientras hay sonido, la pantalla dibuja también dónde está el corte ahora, una línea por cada lado.
Debajo, el **Cutoff** y dónde está el filtro ahora (**Now**).

<Dot>11</Dot>**La segunda pantalla sigue a la pestaña abierta.** En **LFO**: dos ciclos de su onda,
con el ritmo debajo y la relación entre los dos lados (**Mono**, **L / R** y la Phase, o el Spin). En
**Envelope**: su subida y su bajada, con un tirador para Attack y otro para Release; la palabra de encima dice
si los momentos fuertes abren el filtro (**Open**) o lo cierran (**Close**).

## Pruébalo

- **Un auto-wah en una línea tipo guitarra o un piano eléctrico.** Envelope encendido, Amount **+3 oct**, Cutoff **300 Hz**, Resonance **50 %**: cada nota abre el filtro y se cierra tras ella.
- **Un barrido lento en un pad.** LFO encendido, su Shape en **Sine** y su Rate a **0.1 Hz**, Amount **3 oct**, Phase **90°**: el pad se abre y se cierra, con cada lado un poco separado del otro.
- **Un bajo ácido.** Model **Ladder**, **24 dB/oct**, Cutoff **400 Hz**, Resonance **80 %**, Drive **12 dB**, con Cutoff en un eje.
- **Escalones aleatorios en un loop.** LFO encendido, su Shape en **Random** y su Rate a **4 Hz**, Phase **90°**, Type **Band-pass**.

## Mapeo

Todas las perillas se pueden mapear a los ejes del Orbitador, y los interruptores de LFO y Envelope a sus botones: mira
[Editar](/docs/orbiters/edit). Cutoff es el primero que conviene mapear.
