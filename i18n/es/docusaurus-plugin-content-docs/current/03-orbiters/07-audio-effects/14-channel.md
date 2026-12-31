---
title: Canal
sidebar_position: 30
sidebar_custom_props:
  icon: SlidersVertical
---

Cada <Term id="world-dimension">dimensión del Mundo</Term> y cada dimensión de la <Term id="moon">Luna</Term>
acaba en un **Canal**: su nivel, su solo y adónde va después su sonido. Siempre está ahí, siempre
el último del rack: no puedes quitarlo, moverlo ni apagarlo. Sus controles están también en cada dimensión de
la pestaña Dimensiones, así que puedes mezclar sin abrir el rack.

El Canal tiene dos caras, una para cada cuerpo:

- el **World channel**, en una dimensión del Mundo: Level, Solo y un envío a cada dimensión de la Luna;
- el **Moon channel**, en una dimensión de la Luna: Level, Pan y Solo.

La <Term id="star">Estrella</Term> no tiene Canal: la **Mezcla principal** junta el Mundo y la Luna
antes de ella (mira más abajo).

:::tip[Carga sin hacer nada]

Un Canal carga con Level a 0 dB, Pan en el centro, Solo apagado y todos los envíos en Off: la dimensión suena como
antes, y una Luna nueva está en silencio hasta que subes un envío.

:::

## World channel

<ModulePicture
  src="/img/orbiters/audio-effects/world-channel.jpg"
  alt="El World channel de la dimensión I del Mundo tal como carga: su pantalla del recorrido de la señal, después Level, Pre · Post, Solo y el envío a la Luna I."
  dots={[[1, 59.9, 35.5], [2, 53.6, 69.7], [3, 53.1, 61.5], [4, 85.8, 35.5], [5, 22.8, 14]]}
/>

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Level** | La salida de la dimensión, **−∞ … +6 dB**: hacia la siguiente dimensión del Mundo cuando van en serie, hacia el Mundo cuando es la última. Abajo del todo es silencio. |
| <Dot>2</Dot>**S** (Solo) | Toca solo esta dimensión, y las dimensiones que la alimentan, con sus envíos. Varios solos se suman; ponlos todos y suena como si no hubiera ninguno. La Luna sigue devolviendo. Se guarda con el Orbitador, y un botón puede cambiarlo. |
| <Dot>3</Dot>**Pre · Post** | De dónde salen los envíos: **Post** (al cargar), después de Level, así que Level baja también los envíos; **Pre**, antes de Level, así que puedes bajar la dimensión y la Luna sigue sonando. Se ve cuando hay una Luna. |
| <Dot>4</Dot>**Send Moon I · II · III** | Cuánto de esta dimensión va a cada dimensión de la Luna que está encendida, **Off … +6 dB**. Un envío va directo a su dimensión de la Luna, esté donde esté en la cadena de la Luna. En Off no entra nada más y lo que guarda la Luna se va apagando. |

## Moon channel

<ModulePicture
  src="/img/orbiters/audio-effects/moon-channel.jpg"
  alt="El Moon channel de la dimensión I de la Luna tal como carga: su pantalla del recorrido de la señal, después Level, Pan y Solo."
  dots={[[1, 82.5, 33.1], [2, 82.5, 72.1], [3, 74.8, 95.7], [4, 32.5, 14]]}
/>

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Level** | El retorno de la dimensión de la Luna, **−∞ … +6 dB**: hacia la siguiente dimensión de la Luna en serie, hacia el retorno de la Luna cuando es la última. Úsalo para equilibrar una reverb y un delay en dos dimensiones de la Luna en paralelo. |
| <Dot>2</Dot>**Pan** | Dónde se sitúa el retorno, **L 50 … C … R 50**: un eco a la izquierda, una reverb en el centro. En serie, las dimensiones de la Luna que van después lo oyen ya paneado. |
| <Dot>3</Dot>**S** (Solo) | Devuelve solo esta dimensión de la Luna, y las que la alimentan. El Mundo seco sigue sonando: un solo de la Luna nunca silencia el Mundo, y un solo del Mundo nunca silencia la Luna. |

Cada dimensión de la Luna oye **enteros sus propios envíos**: las dimensiones en paralelo no se los reparten, así que sus
Levels deciden el equilibrio.

## La Mezcla principal

Donde se encuentran el Mundo y la Luna de camino a la salida, antes de los efectos de la Estrella: **Mundo + Luna → Mezcla principal →
Estrella → Salida**. Pertenece al Orbitador, así que está ahí aunque no haya Estrella, y añadir o quitar la Estrella conserva
sus niveles.

| Control | Qué hace |
|---|---|
| **Mundo** | El nivel de todas las dimensiones del Mundo juntas, **−∞ … +6 dB**, 0 dB al cargar. |
| **Luna** | El nivel de todas las dimensiones de la Luna juntas (su retorno), **−∞ … +6 dB**, −3 dB al cargar. |

Su pantalla dibuja el Mundo y la Luna entrando uno al lado del otro, cada uno por su nivel, que se encuentran
y siguen hacia la salida. Para un balance de toda la mezcla, añade un
[Utility](/docs/orbiters/audio-effects/utility) a la Estrella: su Balance inclina el sonido hacia un lado.

## La pantalla

La pantalla (<Dot>5</Dot> en el World channel, <Dot>4</Dot> en el Moon channel) dibuja **el recorrido de la señal, de arriba abajo**, cada círculo a la altura de su control: **In → Level → Solo → Out**,
con **Pan** después de Level en una Luna. Un círculo se enciende como un pequeño sol mientras pasa sonido por él, con rayos
tan largos como su nivel. En una dimensión del Mundo los envíos salen en **Pre** (encima de Level) o en **Post**
(debajo), un círculo por cada dimensión de la Luna que está encendida.

## Pruébalo

- **Equilibra dos dimensiones.** Deja la más fuerte a **0 dB** y baja el **Level** de la otra hasta que encajen. Hazlo en la pestaña Dimensiones, sin abrir un rack.
- **Envía una dimensión a una reverb.** Pon una Reverb en la Luna I y sube **Send Moon I** en la dimensión del Mundo que quieras en ese espacio: empieza en **−12 dB**. Las demás dimensiones siguen secas.
- **Una cola que sobrevive al sonido.** Pon los envíos en **Pre** y mapea el **Level** del World channel a un eje: la dimensión se desvanece y la Luna sigue sonando.
- **Un eco a la izquierda, una reverb en el centro.** Dos dimensiones de la Luna en paralelo: pon el **Pan** del canal del delay en **L 30** y deja el de la reverb en **C**.

## Mapeo

Level, Pan y todos los envíos se pueden mapear a los ejes del Orbitador, y Solo y Pre/Post a sus botones:
mira [Editar](/docs/orbiters/edit). Los dos niveles de la Mezcla principal se pueden mapear a los
ejes de la Estrella.
