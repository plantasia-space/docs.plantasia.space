---
title: Parametric EQ
sidebar_position: 17
sidebar_custom_props:
  icon: ChartSpline
---

El **Parametric EQ** da forma al timbre de un sonido con hasta **ocho bandas**: quita el retumbo de una
grabación, haz sitio para una voz, añade aire arriba o recorta una nota que resuena. Va en cualquier rack
de efectos, como **inserción**.

:::tip[Carga sin hacer nada]

El Parametric EQ carga con tres bandas encendidas (un shelf grave, una campana y un shelf agudo) y todas las ganancias a
0 dB: el sonido pasa como entró hasta que mueves una banda.

:::

<TryModule module="parametricEq" set="band2Gain:4,band4Gain:-5,band4Q:2,band7Gain:3" source="piano">
<ModulePicture
  src="/img/orbiters/audio-effects/parametric-eq.jpg"
  alt="El Parametric EQ con un shelf grave subido, un corte de campana a 750 Hz y un shelf agudo subido: la pantalla Response, después las ocho bandas con su forma y su interruptor, Freq, Gain y Q de la banda elegida, y Output."
  dots={[[1, 2.6, 52.1], [2, 2.6, 58.6], [3, 2.6, 64.6], [4, 19.5, 83.3], [5, 42.9, 83.3], [6, 66.3, 83.3], [7, 92.7, 61.2], [8, 92.7, 84.6], [9, 50, 12.5]]}
/>
</TryModule>

## Las bandas

Ocho bandas en fila, numeradas del 1 al 8 de grave a agudo. Cada una tiene:

- <Dot>1</Dot>un menú de **forma**, la pequeña curva de encima;
- <Dot>2</Dot>un **interruptor**, el hexágono: iluminado, la banda está en el sonido. El cambio se desliza, así que puedes
  encender y apagar una banda mientras suena, y mapearlo a un botón;
- <Dot>3</Dot>su **número**: tócalo para ver debajo las perillas de esa banda.

| Forma | Qué hace |
|---|---|
| **Low cut 12 · 24** | Quita todo lo que está por debajo de la frecuencia, suave (12 dB/oct) o empinado (24). |
| **Low shelf** | Sube o baja con Gain todo lo que está por debajo de la frecuencia. |
| **Bell** | Sube o baja una zona alrededor de la frecuencia. |
| **Notch** | Quita una franja estrecha en la frecuencia. |
| **High shelf** | Sube o baja todo lo que está por encima de la frecuencia. |
| **High cut 12 · 24** | Quita todo lo que está por encima de la frecuencia. |

Las tres perillas son las de la banda elegida:

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**Freq** | La frecuencia de la banda, 20 Hz … 20 kHz: el centro de una campana o un notch, la esquina de un shelf o un corte. |
| <Dot>5</Dot>**Gain** | Cuánto sube o baja, −15 … +15 dB, en una campana o un shelf. Un corte o un notch no tiene ganancia: dice n/a. |
| <Dot>6</Dot>**Q** | Lo estrecha que es una campana o un notch, lo empinado que es un shelf o cuánto pico hace un corte en su esquina. 0.1 … 18. |

## Output

| Control | Qué hace |
|---|---|
| <Dot>7</Dot>**Scale** | Escala a la vez la ganancia de todas las campanas y los shelves: **0 %** es plano, **100 %** como los pusiste, **200 %** dobla la curva. Mapéalo a un eje para hacer entrar todo el EQ poco a poco. |
| <Dot>8</Dot>**Level** | Compensa el nivel que el EQ añade o quita. |

## La pantalla

<Dot>9</Dot>**Response.** La línea blanca es el EQ entero: por encima de la línea del centro sube, por debajo
baja, los graves a la izquierda y los agudos a la derecha. Cada banda es un punto numerado sobre ella, relleno cuando la banda
está encendida; la elegida tiene una línea vertical que la atraviesa. Arrastra un punto para mover su frecuencia y su ganancia
(o su Q, en un corte o un notch). En el Studio, el espectro del propio sonido se mueve detrás de la línea mientras
suena, así que ves dónde cortar. Encima, la banda elegida, su forma y si está encendida; debajo, su
frecuencia, y después su ganancia y su Q.

## Pruébalo

- **Limpia los graves.** Banda 1 encendida, **Low cut 24**, Freq **40 Hz**: el retumbo bajo una grabación se va, el bajo se queda.
- **Sitio para una voz.** En el pad o el loop que va debajo: banda 4, **Bell**, Freq **2 kHz**, Gain **−4 dB**, Q **1**.
- **Aire.** Banda 7, **High shelf**, Freq **8 kHz**, Gain **+3 dB**.
- **Encuentra una nota que resuena.** Una campana con Gain **+12 dB** y Q **8**: barre **Freq** hasta que la resonancia salte, y después pon la forma en **Notch**.

## Mapeo

Freq, Gain y Q de cada banda, Scale y Level se pueden mapear a los ejes del Orbitador, y el interruptor de cada banda
a sus botones: mira [Editar](/docs/orbiters/edit).
