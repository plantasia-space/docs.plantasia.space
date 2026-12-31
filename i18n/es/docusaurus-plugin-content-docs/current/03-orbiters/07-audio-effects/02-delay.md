---
title: Delay
sidebar_position: 2
sidebar_custom_props:
  icon: Timer
---

Dos delays repiten un sonido en el tiempo: el **Delay**, con todos los controles a mano, y el **One Echo**,
una sola perilla con un eco dub hacia un lado y un slapback hacia el otro. Los dos van en cualquier rack de efectos. La casa
del Delay es una **<Term id="moon">Luna</Term>**; el One Echo suele ser una inserción en una <Term id="world-dimension">dimensión del Mundo</Term> o en la <Term id="star">Estrella</Term>.

:::tip[Cómo cargan]

En un Mundo el Delay carga con Dry/wet al 50 %, así que lo oyes en cuanto lo añades; en una Estrella carga al 0 %, y en una Luna al 100 %. El One Echo carga sin hacer nada (Amount 0): súbelo para oírlo.

:::

## Delay

<TryModule module="delay" set="mix:50" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/delay.jpg"
  wide
  alt="El Delay sonando con Dry/wet al 50 %: la pantalla Echoes, después Time, Repeats y Output."
  dots={[[1, 48.8, 14.7], [2, 50.6, 58.3], [3, 64.7, 58.3], [4, 77, 58.3], [5, 86.6, 58.3], [6, 67.9, 14.7], [7, 80.7, 14.7], [8, 95.9, 45.3], [9, 95.9, 68.8], [10, 22.3, 14.2]]}
/>
</TryModule>

### Time

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Sync** | Encendido (al cargar): el tiempo es una figura del tempo del Orbitador, así que los ecos siguen a tiempo cuando cambia el tempo. Apagado: el tiempo va en milisegundos. |
| <Dot>2</Dot>**Time** | Sincronizado: de 1/2 a tresillos de 1/32, con puntillos; **1/8D** (una corchea con puntillo) al cargar. Libre: 1 ms … 2 s, 250 ms al cargar. Muévelo mientras hay sonido y los ecos se deslizan como en un delay de cinta; mapéalo a un <Term id="axis">eje</Term> para eso. |

### Repeats

| Control | Qué hace |
|---|---|
| <Dot>3</Dot>**Feedback** | Cuántos ecos: más feedback, estelas más largas. Hasta 95 %; para ecos sin fin, usa Freeze. |
| <Dot>4</Dot>**Low cut** | Cada eco pierde más graves: la estela adelgaza. **Off** en 20 Hz. |
| <Dot>5</Dot>**High cut** | Cada eco pierde más agudos: la estela se oscurece, como una cinta. **Off** en 20 kHz. |
| <Dot>6</Dot>**Ping-pong** | Hace rebotar los ecos de izquierda a derecha. Apagado (al cargar): cada lado hace eco en su propio lado. |
| <Dot>7</Dot>**Freeze** | Mantiene los ecos para siempre e impide que entre sonido nuevo: toca una frase, congélala y toca sobre el loop que deja. Apágalo y los ecos vuelven a irse según Feedback. |

Los cortes están dentro del bucle, así que cada eco vuelve a pasar por ellos: cada uno es un poco más fino o
más oscuro que el anterior.

Con Ping-pong encendido, un sonido estéreo se junta en mono antes de rebotar.

Ping-pong y Freeze se pueden mapear a los botones del Orbitador.

### Output

<Dot>8</Dot>**Dry/wet** mezcla el sonido seco con los ecos, y <Dot>9</Dot>**Level** ajusta el nivel que sale.

En una Luna empieza con Dry/wet al 100 % y devuelve solo el efecto; el nivel de la Luna decide cuánto
oyes (mira [Efectos de audio](/docs/orbiters/audio-effects)).

### La pantalla

<Dot>10</Dot>Dos tetraedros se atraviesan volando encima del sonido: una estrella.

- **El número grande, abajo a la izquierda, es Dry/wet**: cuántos ecos oyes. Al 0 % el dibujo
  se apaga (**Dry · 0 %**).
- **Los triángulos del suelo son los ecos**, desde el sonido hacia fuera: cuanto más lejos está uno, más
  tarde llega. Se apagan según Feedback.
- **Freeze** detiene la estrella e ilumina todos los ecos: **Frozen**.

## One Echo

<TryModule module="oneEcho" set="amount:60" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/one-echo.jpg"
  alt="El One Echo con Amount al 60 %: ecos que suben por el corredor en la pantalla Echoes, junto a la perilla Amount."
  dots={[[1, 89.5, 54.2], [2, 39.5, 12.2]]}
/>
</TryModule>

Una sola perilla, <Dot>1</Dot>**Amount**, con la insignia One. Va hacia los dos lados desde 0, y cada lado es un eco distinto;
en 0 no hace nada, y hacia cualquier lado el nivel se queda más o menos donde estaba.

- **Gírala a la derecha: Trail.** Un eco dub a tiempo con el Orbitador, una corchea con puntillo que rebota a izquierda y
  derecha. Un poco da una repetición suave detrás del sonido; más allá, una larga estela de repeticiones, cada una
  más oscura que la anterior, así que nunca ensucia los agudos de una mezcla.
- **Gírala a la izquierda: Slap.** Un slapback, una repetición rápida justo detrás del sonido, en el centro: la
  voz doblada, la guitarra de rockabilly. Más a la izquierda se alarga un poco y gana una segunda repetición,
  más débil.

Mapea Amount a un <Term id="axis">eje</Term> y un solo gesto va de un slap, pasando por el sonido seco, a una estela dub.

### La pantalla

<Dot>2</Dot>Un corredor sube hacia el cielo desde el sonido, con un octaedro flotando encima. Hacia la derecha,
los ecos son rombos que suben por el corredor, izquierda, derecha, izquierda; hacia la izquierda, uno o dos rombos
están justo encima del sonido: el slap. En 0 el octaedro descansa sobre el sonido, gris y quieto,
sin ecos. El número grande es Amount: arrástralo hacia arriba o hacia abajo para girarlo, como harías con la perilla.

## Pruébalo

- **Un eco de corchea con puntillo en una melodía.** Tal como carga en un Mundo (Sync encendido, **1/8D**, Dry/wet 50 %), y después Feedback **35 %** y High cut **4 kHz**: los ecos caen entre las notas y se oscurecen al apagarse.
- **Ecos que rebotan.** **Ping-pong** encendido, Time **1/8**, Feedback **50 %**, en un sonido corto: un hi-hat, un punteo, un aro.
- **Un slapback.** Sync apagado, Time **90 ms**, Feedback **0 %**, Dry/wet **30 %**: una repetición rápida justo detrás del sonido.
- **Un loop a partir de una frase.** Time **1/2**, Feedback **60 %**: toca una frase corta, pulsa **Freeze** y toca sobre el loop que deja.

## Mapeo

Todos los controles del Delay se pueden mapear a los ejes del Orbitador, y Sync, Ping-pong y Freeze a sus
botones; el Amount del One Echo se mapea como cualquier perilla: mira [Editar](/docs/orbiters/edit).
