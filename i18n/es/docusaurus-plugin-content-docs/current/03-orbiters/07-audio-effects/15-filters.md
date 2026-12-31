---
title: Filters
sidebar_position: 15
sidebar_custom_props:
  icon: Funnel
---

**Filters** es la perilla de filtro de una mesa de mezclas: un solo control que cierra un pasa-bajos cuando lo giras a la izquierda y abre
un pasa-altos cuando lo giras a la derecha, con el sonido intacto en el centro. Va en cualquier rack de efectos,
casi siempre como **inserción** en un loop, un bus de batería o la <Term id="star">Estrella</Term>, y es uno de
los mejores controles para poner en un <Term id="axis">eje</Term>.

:::tip[Carga sin hacer nada]

Filters carga con Position en el centro: el sonido pasa exactamente como entró. Gira Position hacia cualquier
lado para empezar a filtrar.

:::

<TryModule module="filters" set="position:-0.45,resonance:0.4" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/filters.jpg"
  alt="Filters cerrando un pasa-bajos a 1 kHz, 24 dB/oct, Clean, Resonance 40 %: la pantalla Response, después Filter (Slope, Character, Position, Resonance) y Output."
  dots={[[1, 4.5, 57.8], [2, 26, 57.8], [3, 24.3, 80], [4, 60.5, 80], [5, 88, 75.8], [6, 50, 12.5]]}
/>
</TryModule>

## Filter

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Slope** | Lo empinado que es el filtro: **24 dB/oct** (al cargar), la sensación firme del filtro de una mesa, o **12 dB/oct**, más suave. |
| <Dot>2</Dot>**Character** | **Clean** (al cargar) filtra y no añade nada. **Analog** añade una saturación suave dentro del filtro. |
| <Dot>3</Dot>**Position** | La perilla grande. A la izquierda del centro cierra un **pasa-bajos**, de 20 kHz a 20 Hz: primero se van los agudos. A la derecha del centro abre un **pasa-altos**, de 20 Hz a 20 kHz: primero se van los graves. En el centro el sonido está seco. La palabra junto a su nombre dice qué filtro está trabajando, y el valor de debajo de la perilla es el corte. |
| <Dot>4</Dot>**Resonance** | Un pico en el corte, para que el barrido cante. Entra poco a poco cuando Position deja el centro, así que el centro queda limpio con cualquier ajuste. |

## Output

<Dot>5</Dot>**Level** ajusta el nivel después del filtro: la resonancia y la pendiente cambian lo fuerte que
suena.

## La pantalla

<Dot>6</Dot>**Response.** La línea es lo que el filtro hace a cada frecuencia, los graves a la izquierda y los agudos
a la derecha: plana donde el sonido pasa, en caída donde se quita, con un bulto en el corte cuando
Resonance está subida. El punto y la línea vertical marcan el **corte**; puedes arrastrar el punto. La palabra de encima
dice **Low-pass**, **High-pass** o, en el centro, **Neutral**; debajo, el corte, y después la pendiente y el
carácter.

## Pruébalo

- **El barrido de DJ.** En la Estrella, o en un loop: mapea **Position** a un eje que descanse en el centro. Hacia un lado el sonido se hunde bajo el agua, hacia el otro adelgaza hasta sus hi-hats.
- **Una subida.** Position a la derecha del centro, a unos **400 Hz**, Resonance **50 %**, en la batería: el peso del bombo desaparece. Devuelve Position al centro en el drop.
- **Un pad más oscuro.** Position a la izquierda hasta **2 kHz**, Slope **12**, Character **Analog**: los agudos se redondean y suenan un poco más cálidos.

## Mapeo

Position, Resonance y Level se pueden mapear a los ejes del Orbitador, y Slope y Character a sus
botones: mira [Editar](/docs/orbiters/edit). Position descansa en el centro, así que un eje en reposo deja el
sonido como está.
