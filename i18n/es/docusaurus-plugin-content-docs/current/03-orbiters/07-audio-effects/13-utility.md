---
title: Utility
sidebar_position: 13
sidebar_custom_props:
  icon: SlidersHorizontal
---

**Utility** reúne en un sitio las tareas de un canal estéreo: dar la vuelta a un canal que llegó al revés
(fuera de fase), tocar un lado de una grabación en los dos altavoces, estrechar o ensanchar la imagen, dejar los graves en el
centro, subir o bajar el sonido, inclinarlo hacia un lado, silenciarlo, quitarle un desplazamiento de continua. Va en
cualquier rack de efectos, como **inserción**.

**No da color a nada.** Cada control es aritmética simple sobre los dos canales, así que hace
exactamente lo que dice: Width al 0 % es mono, Gain a −6 dB es la mitad del nivel, Mute es silencio. Esa es la
diferencia con el [Stereo widener](/docs/orbiters/audio-effects/stereo-widener), cuyo Width mantiene
el volumen mientras ensancha: el Width de Utility es la ley simple, y un sonido más ancho suena más fuerte.

:::tip[Carga sin hacer nada]

Utility carga en modo Stereo con todos los interruptores apagados, Width al 100 %, Gain a 0 dB y Balance en el centro:
el sonido pasa exactamente como entró.

:::

<TryModule module="utility" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/utility.jpg"
  alt="Utility tal como carga, en modo Stereo: la pantalla del recorrido de la señal, después Utility (Mode, Ø L y Ø R, Channel, Mono, Bass mono, Width) y Output (Mute, DC, Gain, Balance)."
  dots={[[1, 46.8, 20.4], [2, 46.8, 27.7], [3, 46.8, 35.1], [4, 59.9, 35.1], [5, 59.5, 72.1], [6, 46.8, 42.4], [7, 76.3, 20.4], [8, 87.4, 20.4], [9, 81.1, 61.1], [10, 93, 61.1], [11, 22.3, 14.2]]}
/>
</TryModule>

## Dos modos

**Mode** elige un mundo cada vez, y el panel muestra solo lo que funciona en él:

- **Stereo** trabaja sobre los canales izquierdo y derecho: Ø L, Ø R, Channel, Mono, Width y Balance.
- **Mid/Side** trabaja sobre el centro (lo que comparten los dos altavoces) y los lados (lo que los
  diferencia): sus niveles, y un solo para cada uno.

La imagen muestra el modo Stereo. Solo M, Solo S, Mid y Side ocupan el sitio de los controles de Stereo en
modo Mid/Side, y Audition aparece junto a Bass mono cuando está encendido.

Bass mono, Gain, Mute y DC funcionan en los dos. Un control que no puede hacer nada con el ajuste actual se
esconde en lugar de quedar en gris: con Channel en Left, por ejemplo, no hay lados que estrechar, así que Mono,
Width y Bass mono salen del panel. Sus valores se guardan para cuando vuelvan a servir.

## Utility

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Mode** | **Stereo** (al cargar) o **Mid/Side**. El cambio es un fundido, así que nunca hace clic. |
| <Dot>2</Dot>**Ø L · Ø R** | Da la vuelta a ese canal (su polaridad). Modo Stereo. Con un solo lado invertido, un sonido centrado desaparece al sumar los dos en mono: para eso está el interruptor, para arreglar una grabación que llegó así. Con los dos encendidos se invierte el sonido entero. |
| <Dot>3</Dot>**Channel** | **Stereo** toca los dos canales tal como son; **Left** o **Right** toca ese canal en los dos altavoces; **Swap** los intercambia. Modo Stereo. |
| <Dot>4</Dot>**Mono** | Los dos altavoces tocan el centro. Modo Stereo, con dos canales. Width y Bass mono se apartan mientras está encendido. |
| <Dot>5</Dot>**Width** | Lo ancha que es la imagen: **0 %** es mono, **100 %** como entró, **200 %** el doble de lados. La perilla hace tope en el 100 %. Un sonido más ancho suena más fuerte; un sonido mono no cambia nunca. |
| **Solo M · Solo S** | Escucha solo el centro, o solo los lados. Modo Mid/Side. **No se guarda.** |
| **Mid · Side** | El nivel del centro (−∞ … +6 dB) y el de los lados (−∞ … +12 dB). Modo Mid/Side. Side abajo del todo deja el sonido en mono; Mid abajo del todo deja solo lo que diferencia los altavoces. |
| <Dot>6</Dot>**Bass mono** | Encendido: todo lo que está por debajo de la frecuencia se queda en el centro, así que los graves siguen firmes y centrados. La perilla pone la frecuencia, **50 … 500 Hz**, **120 Hz** al cargar. |
| **Audition** | La escucha de Bass mono: oye solo los graves que deja en el centro, para poner la frecuencia de oído. Se ve mientras Bass mono está encendido. **No se guarda.** |

**Bass mono** es el mismo filtro que el del Stereo widener: quita los graves de los lados y gira el centro y los lados a la vez por encima,
así que una parte paneada del todo a la izquierda sigue a la izquierda. Alrededor de **100 … 150 Hz** es un buen comienzo para una mezcla entera.

**Audition, Solo M y Solo S son para escuchar mientras ajustas algo.** Nunca se guardan,
nunca están en un preset y nunca van en un eje ni en un botón: un Orbitador que dejas con Audition encendido toca igualmente su
sonido entero la próxima vez que carga.

## Output

| Control | Qué hace |
|---|---|
| <Dot>7</Dot>**Mute** | Silencia el sonido, con un fundido corto al entrar y al salir. |
| <Dot>8</Dot>**DC** | Quita un desplazamiento constante (DC) que saca la onda de su centro, sin tocar los graves. |
| <Dot>9</Dot>**Gain** | Sube o baja el sonido, **−∞ … +24 dB**. Abajo del todo es silencio. |
| <Dot>10</Dot>**Balance** | Inclina el sonido hacia un lado bajando el otro: **L 50 … C … R 50**. En R 50 la izquierda está en silencio. Nada cruza de lado, así que una imagen estéreo conserva su forma. Modo Stereo. |

Utility **no tiene Dry/wet**; Gain es su nivel.

## En una Luna

Un Utility solo en una Luna devuelve una copia de lo que recibe la Luna: con sus valores de entrada, el Mundo
se oye dos veces. Puede ser lo que buscas (una copia paralela en mono, o con
los graves en el centro). Después de una reverb en una Luna, da forma al retorno: estrecha una cola, deja sus
graves en el centro, bájala.

## La pantalla

<Dot>11</Dot>**El recorrido de la señal, de arriba abajo.** La pantalla dibuja el sonido bajando por dos carriles, izquierdo y
derecho, por una caja para cada control; una caja se ilumina mientras su control hace algo.

La palabra de encima del diagrama dice qué hace Utility ahora: **As is**, **Muted**, **Mono**, **Wide**,
**Narrow**, **Swapped**, **Left only**, **Mid only**, **Audition** y más.

## Pruébalo

- **Comprueba una mezcla en mono.** En la Estrella, el último del rack: pulsa **Mono**, escucha qué desaparece y vuelve a pulsarlo. Mapea Mono a un botón para cambiarlo mientras tocas.
- **Una grabación con un solo lado bueno.** Channel en **Left** (o **Right**): ese lado suena en los dos altavoces.
- **Graves en el centro.** **Bass mono** encendido a **120 Hz**, con **Audition** para oír lo que deja en el centro mientras pones la frecuencia.
- **Bajar el nivel antes de un efecto fuerte.** Gain **−6 dB**, el primero del rack: los efectos de después reciben la mitad del nivel.

## Mapeo

Todos los niveles e interruptores se pueden mapear a los ejes y a los botones del Orbitador: mira
[Editar](/docs/orbiters/edit). Mode y los interruptores pueden ir en
un botón; Channel, un menú de cuatro, no. Audition y los solos nunca se mapean.
