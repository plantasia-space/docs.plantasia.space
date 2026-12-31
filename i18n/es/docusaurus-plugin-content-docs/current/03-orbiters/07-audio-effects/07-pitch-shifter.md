---
title: Pitch shifter
sidebar_position: 7
sidebar_custom_props:
  icon: ArrowUpDown
---

El **Pitch shifter** toca una copia del sonido movida hacia arriba o hacia abajo un intervalo: una octava bajo un
bajo, una quinta sobre un pad, unos cents a cada lado para hacer una voz ancha y doblada, o un shimmer
que no deja de subir. Va en cualquier rack de efectos, como **inserción** o en **una Luna**.

En una nota sostenida puedes oír un leve gorjeo; en baterías y texturas suena como el clásico harmonizer de
estudio. Ese es su carácter: corta el sonido en ventanas cortas y toca cada una más rápido
o más despacio.

:::tip[Carga sin hacer nada]

Carga con Pitch 0, Fine 0 y Spread 0: el sonido pasa intacto hasta que mueves uno de ellos.

:::

<TryModule module="pitchShifter" set="pitch:7,spread:7.8,feedback:25" source="piano">
<ModulePicture
  src="/img/orbiters/audio-effects/pitch-shifter.jpg"
  wide
  alt="El Pitch shifter como inserción a +7 st, una quinta arriba, con un poco de Spread y Feedback: la pantalla Interval, después Pitch y Output."
  dots={[[1, 49.2, 57.1], [2, 60.7, 57.1], [3, 69.6, 57.1], [4, 78.6, 57.1], [5, 87.5, 57.1], [6, 96.2, 45.3], [7, 96.2, 68.8], [8, 20.8, 14.2]]}
/>
</TryModule>

## Pitch

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Pitch** | La perilla grande. Mueve el sonido por semitonos enteros, **−24 … +24 st**: 12 es una octava, 7 una quinta, 5 una cuarta. Junto a su nombre dice el intervalo en palabras: **5th up**, **octave down**. Va de nota en nota, así que un eje cae en intervalos. |
| <Dot>2</Dot>**Fine** | Ajusta el tono por cents, una centésima de semitono, **−50 … +50 ct**, además de Pitch. |
| <Dot>3</Dot>**Spread** | Afina el lado izquierdo hacia abajo y el derecho hacia arriba esta cantidad, **0 … 50 ct**. Con Pitch en 0, un poco (de 8 a 15 cents) es el doblador clásico: una voz se convierte en dos, ancha, sin el vaivén de un chorus. Con Pitch movido, ensancha la copia. |
| <Dot>4</Dot>**Window** | Lo larga que es cada ventana, **10 … 100 ms**. Corta mantiene los ataques firmes pero se vuelve granulada, casi metálica por debajo de 20 ms; larga es más lisa en las notas sostenidas pero más blanda, y con algo de eco. Al girarla, el tono se dobla un momento (un deslizamiento corto, nunca un salto). |
| <Dot>5</Dot>**Feedback** | Devuelve la copia movida por el efecto, **0 … 90 %**, así que se mueve otro intervalo en cada pasada: una quinta se convierte en una pila de quintas. Las ventanas cortas funden las pasadas en un **shimmer** que sube (o baja); las largas te dejan oír los escalones. Subirlo no hace el sonido más fuerte: el nivel se mantiene. |

La copia va un poco por detrás del sonido, hasta una Window; acorta Window para que vaya ajustada.

## Output

<Dot>6</Dot>**Dry/wet** carga al **50 %**: el primer movimiento de Pitch es una armonía, la copia movida
junto al original. Al 100 % la copia lo reemplaza. <Dot>7</Dot>**Level** ajusta el nivel que sale.

En una Luna empieza con Dry/wet al 100 % y devuelve solo el efecto; el nivel de la Luna decide cuánto
oyes (mira [Efectos de audio](/docs/orbiters/audio-effects)).

## La pantalla

<Dot>8</Dot>Raíz y flor: la línea del suelo es el tono original, con una semilla encima.

- **Hacia arriba, crece un tallo** sobre el suelo tan alto como el intervalo y se abre en una flor; **hacia
  abajo, una raíz** se mete en la tierra hasta un bulbo.
- **Spread** divide el tallo en dos, y **Feedback** añade brotes laterales, cada uno un intervalo más allá.
- **El número, arriba a la izquierda, es el intervalo** en semitonos. **El dial, abajo a la izquierda, es Dry/wet.**
- **La palabra** es el intervalo, como **Up · 5th** o **Down · octave**.

## Pruébalo

- **Una quinta sobre un lead.** Pitch **+7 st**, Dry/wet **50 %**: cada nota suena con su quinta.
- **Un doblador.** Pitch **0**, Spread **12 ct**, Dry/wet **50 %**: una voz se convierte en dos, ancha, sin el vaivén de un chorus.
- **Una octava bajo un sonido fino.** Pitch **−12 st**, Dry/wet **40 %**, Window **60 ms**.
- **Un shimmer.** Pitch **+12 st**, Feedback **60 %**, Window **30 ms**, en una Luna con una Reverb detrás: cada pasada sube una octava hacia la reverb.

## Mapeo

Todos los controles se pueden mapear a los ejes del Orbitador: mira [Editar](/docs/orbiters/edit).
