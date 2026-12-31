---
title: Stereo widener
sidebar_position: 12
sidebar_custom_props:
  icon: UnfoldHorizontal
---

El **Stereo widener** abre o cierra el espacio entre los dos altavoces: un pad o una línea de sinte más
anchos, un loop estrechado para que un lead tenga sitio en el centro, una muestra mono convertida en estéreo. Va en cualquier
rack de efectos, casi siempre como **inserción**, y se comporta igual esté donde esté.

**El volumen se queda donde estaba.** Un sonido más ancho no es un sonido más fuerte, así que puedes comparar ajustes de
oído y fiarte de lo que oyes. Esa es la diferencia con el
[Auto-panner](/docs/orbiters/audio-effects/auto-panner), que mueve el sonido de lado a lado, y
con el [Chorus](/docs/orbiters/audio-effects/chorus), que lo ensancha añadiendo copias que oscilan.
El Stereo widener cambia la imagen que el sonido ya tiene.

:::tip[Carga sin hacer nada]

El Stereo widener carga con Width al 100 %, Spread al 0 % y Bass mono en Off: el sonido pasa exactamente como
entró. Gira Width hacia cualquier lado para empezar.

:::

<TryModule module="stereoWidener" set="width:150,spread:30" source="pad">
<ModulePicture
  src="/img/orbiters/audio-effects/stereo-widener.jpg"
  wide
  alt="El Stereo widener con Width al 150 %, Spread al 30 %: la pantalla Dandelion, después Image (Width, Spread, Bass mono) y Output."
  dots={[[1, 59.9, 57.1], [2, 73.9, 57.1], [3, 84.8, 57.1], [4, 95.4, 45.3], [5, 95.4, 68.8], [6, 25.3, 14.2]]}
/>
</TryModule>

## Image

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Width** | Lo ancha que es la imagen estéreo. **100 %** al cargar: el sonido tal como es. Por debajo del 100 % el sonido se junta en el centro; **0 %** es mono. Por encima del 100 % los lados se abren, hasta **200 %**. La perilla hace tope en el 100 %. |
| <Dot>2</Dot>**Spread** | Abre un sonido mono a estéreo. **0 %** al cargar, hasta **100 %**. |
| <Dot>3</Dot>**Bass mono** | Deja en el centro todo lo que está por debajo de esta frecuencia. **Off** al cargar (la perilla abajo del todo), hasta **500 Hz**. |

**Width y el nivel, que se mantiene.** Un sonido más ancho normalmente sonaría más fuerte; el Stereo widener mantiene el
nivel, así que puedes juzgar la anchura de oído. Un sonido mono no tiene lados que ensanchar: para eso está **Spread**.

**Spread para sonidos mono.** Spread hace estéreo a partir de un sonido mono: suma una copia del sonido,
12 ms más tarde, al lado izquierdo y la resta del derecho. Cada lado se inclina entonces de forma algo distinta
en cada frecuencia, y el oído oye anchura. Al 50 % los dos lados aún se parecen bastante; al 100 %
son tan distintos como dos sonidos sin relación. **Sumada de vuelta a mono, la copia desaparece**, así que Spread
nunca hace que un altavoz mono suene hueco. Está hecho para pads, sintes y muestras mono. En percusión
seca puedes oír un leve doblaje de cada golpe (la copia, 12 ms más tarde, fundida con el golpe):
deja ahí Spread bajo, o usa Width en un sonido que ya sea estéreo.

Width también escala lo que hace Spread: Width al 0 % es mono haga lo que haga Spread, y Width al 200 % con
Spread al 100 % es más o menos lo más ancho que llega el módulo.

**Bass mono.** Ensanchar un sonido aleja sus graves del centro, y eso hace que suenen débiles
e inestables, sobre todo en altavoces grandes. Bass mono quita los graves de los lados por debajo de la frecuencia que
pones y los deja en el centro, que es
su sitio. No cambia nada más: los graves suenan igual de fuerte, solo que en el centro. Alrededor de
**100 … 150 Hz** es un buen comienzo para una mezcla entera; más alto para un pad que solo deba conservar
ancho su destello.

## Output

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**Dry/wet** | El equilibrio entre el sonido tal como entró y el ensanchado. **100 %** al cargar: Width al 100 % ya no hace nada. Al 50 % la imagen queda más o menos a medio camino. |
| <Dot>5</Dot>**Level** | El nivel después del ensanchador. |

En el altavoz de un teléfono el sonido llega más o menos al mismo nivel, y la copia de Spread desaparece
limpiamente.

## La pantalla

<Dot>6</Dot>**Dandelion.** Un diente de león en su tallo: cada semilla es una parte del sonido, de los graves (las semillas
cortas cerca del centro) a los agudos (las largas del borde). **El ángulo de una semilla es donde está esa
parte**: recta hacia arriba es el centro, a la altura de la línea de puntos que cruza la cabeza es un altavoz, y una
semilla que cae por debajo de la línea (discontinua) está fuera de fase, con sus dos lados tirando uno contra otro.

- **Width** abre o cierra la cabeza: al 0 % todas las semillas están rectas; ancho, el diente de león se abre.
  Width es también el número pequeño de la esquina inferior izquierda.
- **Spread**, en un sonido mono, separa las semillas un poco a la izquierda y un poco a la derecha.
- **Bass mono** es la hoja de la izquierda del tallo: en el suelo cuando está en Off, y sube hacia la
  cabeza a medida que sube el corte. Las semillas graves por debajo del corte se enderezan hacia el centro.
- **La palabra** de encima del dibujo dice **As is · 100 %**, **Mono**, **Narrow**, **Wide** o **Phasey**;
  debajo, lo parecidos que son los dos lados. Con una entrada mono dice **Mono in · try Spread**.

## Pruébalo

- **Un pad más ancho.** En un pad estéreo: Width **150 %**, Bass mono **120 Hz**. El destello se abre y los graves se quedan en el centro.
- **Una muestra mono hecha estéreo.** En una línea de sinte o una muestra mono: Spread **60 %**, Width **100 %**. En el altavoz de un teléfono suena como antes.
- **Sitio para un lead.** En un loop que llena el centro: Width **60 %**. El loop se recoge y el lead de otra dimensión queda despejado.

## Mapeo

Todos los controles del Stereo widener se pueden mapear a los ejes del Orbitador: mira [Editar](/docs/orbiters/edit).
