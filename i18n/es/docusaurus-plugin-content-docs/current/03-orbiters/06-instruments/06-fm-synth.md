---
title: FM synth
sidebar_position: 6
sidebar_custom_props:
  icon: Atom
---

El **FM synth** hace los sonidos brillantes, cristalinos y percusivos que un sinte de filtro no puede: pianos
eléctricos, campanas y láminas, bajos punteados, golpes metálicos, stabs de metales, órganos. Es un instrumento de notas: toca las notas que le llegan, de las teclas, de MIDI, del piano roll o de un
secuenciador.

Carga como el sonido más sencillo que hay, una senoidal pura en la tecla. Todo lo demás lo haces entrar tú,
un Level cada vez.

<TryModule module="fm" set="algorithm:5,cRatio:1,dRatio:14,bLevel:45,cLevel:60,dLevel:25,tDecay:500,tSustain:10,m_velocity_timbre:80,decay:2500,sustain:0" source="piano">
<ModulePicture
  src="/img/orbiters/instruments/fm-synth.jpg"
  wide
  alt="El FM synth puesto como piano eléctrico: las conexiones del algoritmo 5 en la pantalla con su sonido abriéndose en abanico desde Out, los ocho botones de algoritmo sobre la matriz de operadores, la envolvente Amp junto a Velocity y Level, y las columnas plegadas LFO, Matrix y Voice."
  dots={[[1, 50.9, 18.1], [2, 41.6, 40.5], [3, 46.2, 40.5], [4, 50.2, 40.5], [5, 54.1, 40.5], [6, 58.1, 40.5], [7, 62, 40.5], [8, 65.2, 14.5], [9, 81.8, 72.8], [10, 95.6, 50], [11, 16.8, 54], [12, 29.5, 30]]}
/>
</TryModule>

## Cómo hace un sonido

Cuatro **operadores**, **A**, **B**, **C** y **D**, cada uno un pequeño oscilador. Un operador se puede
**oír**, o puede **modular** a otro: doblar su onda tan rápido que aparecen parciales nuevos. Eso
es la FM. La modulación
solo fluye hacia abajo, **D → C → B → A**, y **A se oye siempre**.

Cuánto trabaja un modulador es su **Level**: bajo, un brillo suave; alto, brillante y zumbón. Level es la perilla
del brillo: es la primera que conviene poner en un <Term id="axis">eje</Term>.

## Operators

<Dot>1</Dot>**Algorithm.** Los ocho botones del título del grupo son las ocho disposiciones clásicas de cuatro operadores,
cada una dibujada como un pequeño esquema de conexiones, con los operadores que se oyen a la derecha. Pasa por encima de uno para leer sus rutas
y quién se oye.

| Algoritmo | Rutas | Se oyen | Va bien para |
|---|---|---|---|
| **1** | D → C → B → A | A | la pila más profunda: metales, bajos, leads que evolucionan |
| **2** | C → B, D → B → A | A | dos moduladores en uno: campanas densas, gruñidos |
| **3** | C → B → A, D → A | A | una pila más un modulador directo: teclas metálicas |
| **4** | D → C → A, B → A | A | como el 3, en espejo: punteos, arpas |
| **5** | B → A, D → C | A, C | dos pares: el cuerpo y la lengüeta del piano eléctrico |
| **6** | D hacia A, B y C | A, B, C | un modulador, tres que se oyen: órgano con mordida |
| **7** | D → C | A, B, C | un par y dos senoidales solas: teclas suaves |
| **8** | ninguna | A, B, C, D | cuatro senoidales como tiradores: órganos, pads aditivos |

Cambiar de algoritmo mientras suenan notas pasa de uno a otro en unos pocos milisegundos: sin clic.

**La matriz.** Bajo el algoritmo, una fila por operador, todas a la vista:

| Columna | Qué hace |
|---|---|
| <Dot>2</Dot>**On** (el hexágono) | Apaga y enciende B, C o D. Apagado, la fila se atenúa y el operador calla (también el feedback de D); conserva sus ajustes. El hexágono de A es fijo: A siempre está encendido. |
| <Dot>3</Dot>**Wave** | La onda del operador, en un menú: **Sine** es pura; **Half**, **Abs** y **Alt** son más brillantes, más zumbonas o huecas. Un cambio se funde. |
| <Dot>4</Dot>**Ratio** | El tono del operador respecto a la tecla: **×½**, **×1** … **×16**. Los números enteros suenan armónicos. |
| <Dot>5</Dot>**Fine** | Sube la proporción en un porcentaje para tonos inarmónicos, de campana: ×3 al 17 % es 3.51. |
| <Dot>6</Dot>**Level** | Si modula: lo brillante que vuelve a lo que modula. Si se oye (en los algoritmos 5 a 8): su intensidad respecto a A. |
| <Dot>7</Dot>**Feedback** | Solo de D: D se modula a sí mismo, de un filo de lengüeta a algo parecido a una sierra. |

Cada celda es una casilla de número: arrástrala arriba y abajo, haz clic para escribir, doble clic para volver al
valor de entrada. A no tiene Fine ni Level: se queda afinado y a nivel completo (el **Level** del módulo está en la
pestaña Amp).

## Envolventes

<Dot>8</Dot>Dos pestañas, **Amp** primero, cada una con una envolvente dibujada junto a sus perillas y sus cuatro valores debajo:
**Attack**, **Decay**, **Sustain** y **Release**.

- **Amp**: la envolvente por la que pasa cada nota, con <Dot>9</Dot>**Velocity** (cuánto mueve la velocity de una nota
  su nivel; en 0 todas suenan al máximo) y **Level**.
- **Timbre**: una envolvente para todos los moduladores a la vez. Es lo que hace que un sonido FM se abra y se apague:
  un Decay corto con un Sustain bajo es el ladrido de un piano eléctrico; un Decay largo, una campana lenta.
  Con los valores de entrada (Sustain 100 %) se mantiene y no cambia nada. **Vel › Timbre**, en la Matrix,
  hace más brillantes las notas más fuertes.

Attack, Decay y Release se pueden curvar: mira [Envolventes](/docs/orbiters/instruments#envelopes).

## LFO, Matrix, Voice

<Dot>10</Dot>Estos tres grupos empiezan plegados; ábrelos desde su columna.

- **LFO**: un [LFO](/docs/orbiters/instruments#lfo-and-voice) para todo el instrumento: uno de [los LFO del Orbitador](/docs/orbiters/interact#an-lfo-in-a-module), que se elige en su pestaña.
- **Matrix**: la [Matrix](/docs/orbiters/instruments#the-matrix) que comparten todos los instrumentos de notas. **Modulation** tiene la columna del LFO sobre
  **Pitch** (vibrato), **Timbre** (el brillo de los moduladores oscilando, el wah de la FM) y **Feedback**.
  **MIDI** tiene **Pitch** (con el pitch bend, dos semitonos), **Timbre** (el brillo de todos los
  moduladores: Vel › Timbre para un golpe más duro y brillante, Mod › Timbre para la rueda), **Level**,
  **Feedback**, **Vibrato** y **LFO**. Para que la rueda haga entrar al LFO, pon el Amount del LFO al
  0 % y **Mod › LFO** al 100 %.
- **Voice**: el grupo [Voice](/docs/orbiters/instruments#lfo-and-voice) de siempre.

El FM synth no tiene filtro: añade detrás un módulo **Filters** o **Multimode filter** para dar forma a
todas las voces a la vez.

## La pantalla

La pantalla es un dibujo entre dos rieles. <Dot>11</Dot>En el centro, el algoritmo dibujado en el mismo
estilo que las conexiones del panel Dimensiones: la tecla entra por la izquierda, cada ruta es una curva
de un modulador hacia lo que modula, y los operadores que se oyen se juntan en **Out**. Una ruta se ilumina
y engorda cuanto más trabaja su modulador, y es discontinua mientras calla; un operador apagado
o con Level 0 se dibuja tenue, y el disco dentro de un anillo es tan ancho como su Level. Un bucle sobre D es su
feedback.

<Dot>12</Dot>De **Out** sale el sonido: una línea por cada tono que contiene, los más agudos más arriba, los más fuertes
más largos, y más líneas cuanto más suben los Levels. Mientras suena una nota, sigue a la envolvente Timbre, y
se apaga con el release de la nota.

### Los anillos

Cada anillo es un operador que puedes tocar. Arrástralo **arriba o abajo** para poner su **Level**, cuánto
modula (o, si se oye, lo fuerte que suena); arrástralo **a los lados** para cambiar su **Ratio** por pasos, de ×½
a ×16. Mientras lo sujetas, su nombre y los dos valores se ven encima. Un arrastre mueve solo uno de los dos, el de la
dirección en que empieza, así que mover Level nunca toca Ratio. A no tiene Level: a los lados cambia su Ratio.
Haz doble clic en un anillo para devolverlo a sus valores de entrada.

### Las esquinas

Las esquinas son los cuatro controles que cambian la voz entera: **Algorithm** (el número, arriba a la izquierda),
**Feedback** (el medidor, abajo a la izquierda), el **Decay** de la envolvente Timbre y el **Release** de Amp (las
escaleras de la derecha). Arrastra uno hacia arriba o hacia abajo: se queda donde lo sueltas, como una perilla. Un doble clic
lo devuelve a su valor de entrada.

## Puntos de partida

Pon estos ajustes a partir de los valores de entrada para oír lo que puede hacer el instrumento:

| Sonido | Algoritmo | Ratios A / B / C / D | Levels B / C / D | Envolvente Timbre | Además |
|---|---|---|---|---|---|
| **Piano eléctrico** | 5 | ×1 / ×1 / ×1 / ×14 | 45 / 60 / 25 | Decay 500 ms, Sustain 10 % | Matrix: Vel › Timbre 80 %; Amp Decay 2.5 s, Sustain 0 % |
| **Campana tubular** | 2 | ×1 / ×3 (Fine 17 %) / ×1 / ×5 | 55 / 30 / 20 | Decay 3 s, Sustain 0 % | Amp Release 3 s |
| **Bajo DX** | 1 | ×1 / ×1 / ×1 / ×2 | 70 / 40 / 30 | Decay 250 ms, Sustain 20 % | Feedback 30 %, Mono y Legato, Glide 40 ms |
| **Órgano** | 8 | ×½ / ×1 / ×2 / ×3 | 70 / 50 / 30 | ninguna | D en Abs |

## Pruébalo

- **Un piano eléctrico bajo tus manos.** Pon la fila **Piano eléctrico** de arriba y tócalo con las teclas: las notas suaves son redondas y las fuertes ladran, porque la velocity abre el timbre.
- **Un bajo para un secuenciador.** Pon la fila **Bajo DX** y un Step sequencer delante: Mono y Legato hacen que las notas se deslicen unas en otras.
- **Una perilla que lo cambia todo.** Mapea el **Level** del operador B a un eje: el sonido pasa de una senoidal sola a uno brillante y metálico a medida que se mueve el eje.

## Mapeo

En el modo **Mapear** del Studio, un <Term id="axis">eje</Term> puede mover cualquier número. Dos para empezar:

- los **Levels**: de oscuro a brillante
- **Feedback**: de liso a rugoso

Los botones pueden encender y apagar **B**, **C** y **D**, y cambiar el **LFO** (encendido y apagado), **Mono** y **Legato**.
El algoritmo y las ondas nunca van en un eje: los lleva un preset.

## En una sala

Todos en una <Term id="room">sala</Term> oyen las mismas notas y el mismo sonido, incluidos los LFO: son del
Orbitador, en la misma fase para todos, también para quien entra más tarde.
