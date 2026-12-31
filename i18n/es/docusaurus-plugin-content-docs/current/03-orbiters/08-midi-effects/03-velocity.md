---
title: Velocity
sidebar_position: 3
sidebar_custom_props:
  icon: Signal
---

**Velocity** cambia con cuánta fuerza suena cada nota: manos más suaves, acentos más duros, un suelo para que nada
quede demasiado flojo, una misma velocidad para todas las notas, o un poco de azar para que una secuencia respire.

Es un efecto MIDI: va en la cadena de un Orbitador antes del instrumento, después del generador si
hay uno. Un cambio se aplica desde la nota siguiente: una nota que ya suena conserva su velocidad.

:::tip[Carga como una línea recta]

Velocity carga con todas las notas saliendo como entraron, así que añadirlo no cambia nada hasta que mueves algo.

:::


<TryModule module="velocity" set="random:24" source="piano">
<ModulePicture
  src="/img/orbiters/midi-effects/velocity.jpg"
  alt="Velocity tal como carga, una línea recta de la entrada a la salida: la curva en la pantalla, después Curve, In y Out."
  dots={[[1, 7.8, 78.8], [2, 21.3, 78.8], [3, 34.8, 78.8], [4, 50, 82.9], [5, 63.5, 82.9], [6, 43.3, 63.9], [7, 77, 82.9], [8, 92.2, 72.4], [9, 92.2, 85.2], [10, 50, 14.2]]}
/>
</TryModule>

## Curve

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Drive** | Hacia arriba, las notas suaves salen más fuertes; hacia abajo, las fuertes salen más suaves. |
| <Dot>2</Dot>**Compand** | Hacia arriba, las notas flojas suenan más flojas y las fuertes más fuertes; hacia abajo, todas se acercan al centro (manos uniformes). |
| <Dot>3</Dot>**Random** | Mueve cada nota arriba o abajo hasta esta cantidad, después de la curva. |

## In

La **ventana** es el rango de velocidades que lee la curva: de <Dot>4</Dot>**Lowest** a Lowest + <Dot>5</Dot>**Range**.
<Dot>6</Dot>**Mode** es lo que pasa con una nota fuera de ella:

| Modo | Una nota fuera de la ventana |
|---|---|
| **Clip** | suena en el borde más cercano de la ventana |
| **Gate** | no suena (un filtro de velocidad) |
| **Fixed** | todas las notas suenan a <Dot>7</Dot>**Fixed**, sea cual sea su velocidad (como una caja de ritmos). Fixed solo se usa en este modo; en los demás dice n/a |

## Out

<Dot>8</Dot>**Out high** y <Dot>9</Dot>**Out low** son la velocidad con la que salen lo más alto y lo más bajo de la ventana. Pon Out low
por encima de Out high y la curva se da la vuelta: entra fuerte, sale suave.

## La pantalla

<Dot>10</Dot>El gráfico enfrenta la velocidad que entra (a lo ancho) con la que sale (a lo alto). La diagonal tenue es
"sin cambios"; la línea continua es la curva. Las zonas grises quedan fuera de la ventana; con Gate, la curva
cae ahí por debajo del suelo. Con Random, dos líneas tenues muestran cuánto se abre. Un punto marca cada nota
recién tocada, y los valores de debajo dicen con cuánto entró y con cuánto salió ("90 → 104").

Arrastra los tiradores para darle forma: debajo del gráfico, **Lowest** y el tope de la ventana; a la izquierda, **Out
low** y **Out high** (doble clic en uno lo restablece).

### Las esquinas y la cruz

Los dos rótulos de encima del gráfico son controles: **Mode** (izquierda) y **Random** (derecha; con Fixed, ahí está la
velocidad **Fixed**). Arrastra uno hacia arriba o hacia abajo. La cruz mueve **Compand**
(de lado) y **Drive** (arriba o abajo); el triángulo del borde inferior mueve solo Compand, y el
del borde derecho solo Drive. En el cajón más pequeño la pantalla se esconde; las casillas de números hacen el mismo
trabajo.

## Pruébalo

- **Los golpes iguales de una caja de ritmos.** Delante de una batería: Mode **Fixed**, Fixed **100**. Todos los golpes suenan al mismo nivel, pegues como pegues a los pads.
- **Un toque humano en una secuencia.** Después de un Step sequencer o un Arpeggiator: Random **±24**. No hay dos notas que caigan con la misma velocidad.
- **Un teclado más amable.** Sube Drive hasta que tocar suave salga al nivel que quieres: las notas flojas suben, las fuertes se quedan donde están.
- **Solo los golpes fuertes.** Mode **Gate**, Lowest **90**: las notas por debajo de esa velocidad no suenan. Pon detrás un instrumento que responda solo a los acentos.

## Mapeo

Los <Term id="axis">ejes</Term> pueden mover todas las perillas y números: un Mundo que se inclina hacia dentro suena más fuerte (Drive), o una línea se vuelve
más irregular cuanto más lejos va (Random). El modo es una elección entre tres, así que no se puede mapear.

## En una sala

Todos los jugadores de una <Term id="room">sala</Term> oyen las mismas velocidades, incluido Random.
