---
title: Tu primer Orbitador en 5 minutos
sidebar_label: Primeros pasos
description: Construye un Orbitador desde cero — un instrumento, un efecto, mapeado a un eje — y tócalo.
sidebar_position: 1.5
hide_table_of_contents: true
sidebar_custom_props:
  icon: Rocket
---

En cinco minutos vas a construir un pequeño Orbitador de Audio: un reproductor para un audio que eliges, una reverb y un <Term id="axis">eje</Term> que sube la reverb al moverlo. Después lo tocas y lo publicas. Necesitas haber iniciado sesión en Plantasia Space.

Los nombres de los módulos y de sus controles están en inglés en la aplicación; aquí se escriben igual que en pantalla.

<StepFlow
  groups={[
    { label: 'Menú Crear', steps: [{ n: 1, label: 'Orbiter Studio', href: '#start' }] },
    { label: 'Paso Audio', steps: [
      { n: 2, label: 'Elige qué toca', href: '#instrument' },
      { n: 3, label: 'Añade un efecto', href: '#effect' },
      { n: 4, label: 'Mapéalo a un eje', href: '#map' },
      { n: 5, label: 'Tócalo', href: '#play' },
    ] },
    { label: 'Paso Visuales', steps: [{ n: 6, label: 'Elige su aspecto', href: '#visual' }] },
    { label: 'Paso Publicar', steps: [{ n: 7, label: 'Publícalo', href: '#release' }] },
  ]}
/>

<Walkthrough>

## 1. Empieza un Orbitador nuevo {#start}

Abre **Crear → Orbiter Studio**. Se abre en su primer paso, **Audio**: el Orbitador en su escenario arriba y, debajo, el rack donde lo construyes. Los otros dos pasos, **Visuales** y **Publicar**, vienen después.

Un Orbitador nuevo empieza solo con el **Mundo**: todo lo de este inicio rápido pasa en el Mundo I. La **Luna** (pistas de retorno) y la **Estrella** (el bus principal) solo están cuando las añades, con **Añadir Luna** o **Añadir Estrella**. Si conoces un DAW, [Orbitadores para quien usa un DAW](/docs/orbiters/for-daw-users) traduce cada cuerpo.

<ModulePicture
  src="/img/plantasia-space/create-menu.es.png"
  alt="La barra lateral con Crear abierto: Audio Studio, World Studio, Orbiter Studio, Colección y Clip Studio."
  width={360}
/>

## 2. Elige qué toca {#instrument}

El rack vacío pregunta **¿Qué toca este Orbitador?** Elige **Audio**: el Orbitador toca un audio que eliges.

![¿Qué toca este Orbitador? Audio o Notas.](/img/orbiters/quickstart/choose-audio-or-notes.jpg)

Pulsa el hueco vacío **Instrumento** y elige el **Audio player**.

![El hueco Instrumento vacío del Mundo I, con Audio player y Granular en Módulos que caben aquí.](/img/orbiters/quickstart/instrument-picker.jpg)

El Audio player empieza con el audio que el Studio ya está tocando. Para construir con otro, pulsa **Audio de vista previa** en la cabecera del Audio player (o el botón de audio junto a **Más** del Orbitador) y elige uno. Es solo lo que escuchas mientras construyes: más adelante el Orbitador puede tocar cualquier audio.

:::note

**Notas** construye en su lugar un Orbitador que toca notas, con un sintetizador o el Sampler. Mira [Instrumentos](/docs/orbiters/instruments) para ver la diferencia.

:::

## 3. Añade un efecto {#effect}

Pulsa el hueco **Efecto de audio** después del Audio player. En **One — módulos de un solo control**, elige **Reverb**: la One Reverb, una reverb entera en una sola perilla, **Amount**. Va en el Mundo I, después del reproductor.

![El rack del Mundo I: Mapeos, el Audio player y después la One Reverb.](/img/orbiters/quickstart/rack-with-effect.jpg)

Se carga con Amount en 0 %, así que todavía no oyes ningún cambio: mira [Efectos de audio](/docs/orbiters/audio-effects).

## 4. Mapéalo a un eje {#map}

1. Pulsa **Mapear** en la columna **Mapeos**. El eje **X** del escenario se pone rojo: es el eje que estás mapeando. Toca **Y** o **Z** en el escenario para mapear uno de esos.
2. Cada control del rack muestra ahora una etiqueta **mapear**. Pulsa la de **Amount** de la One Reverb.

El mapeo aparece en la columna como **X · Amount**, con tres valores: **min** (−70 %), **<Term id="equilibrium">equil</Term>** (0 %) y **max** (70 %). Con el eje en reposo, Amount queda en su equilibrio, 0 %: sin reverb. Al mover X hacia un lado entra la sala de la One Reverb; hacia el otro, su placa.

![Modo Mapear: el eje X en rojo en el escenario, X · Amount en la columna Mapeos con min, equil y max, y el Amount de la One Reverb mapeado a X.](/img/orbiters/quickstart/map-to-x.jpg)

Pulsa **Mapeando…** para salir del modo Mapear.

<LoopVideo
  src="https://herbarium.plantasia.space/docs/en/media/orbiters/quickstart/map-to-y"
  caption="Mapear y después Y en el escenario: Y se pone rojo y el Amount de la One Reverb va a Y. Al mover Y se mueve Amount."
  label="Modo Mapear activado, se toca el eje Y en el escenario y se pone rojo, después el Amount de la One Reverb: aparece Y · Amount en la columna Mapeos. Al salir del modo Mapear se mueve Y arriba y abajo y la perilla de Amount lo sigue."
/>

## 5. Tócalo {#play}

Pulsa **Reproducir** arriba del escenario y arrastra el eje **X** hacia arriba. El eje lleva ahora el nombre de lo que mueve, **Amount**, y la One Reverb lo sigue: el sonido pasa de seco a una habitación y, más arriba, a una sala. Arrástralo hacia abajo para la placa.

![Tocando: X en 50.6 ha llevado el Amount de la One Reverb a 20 %, Room.](/img/orbiters/quickstart/play-x.jpg)

## 6. Elige su aspecto {#visual}

Abre el paso **Visuales**. Todo tiene ya un aspecto diseñado, así que puedes dejarlo como está y seguir, o cambiarlo:

- **Panel** (2D): los controles del Orbitador en pantalla. Elige un **Tema**, o sus propias fuentes y colores.
- **Ring** (3D): el anillo alrededor del Orbitador, su color y su forma (**Amplitude**, **Radius**, **Tilt**).
- **Módulos**: lo que muestra cada módulo en el monitor mientras tocas, su **Pantalla** o su **Mapeo**. El monitor muestra los que están encendidos, en el orden en que los dejas aquí (**Mover antes**, **Mover después**): fila a fila, tres a lo ancho y dos a lo alto. Se ven seis como máximo: apaga uno para mostrar otro.

El Panel y el Ring empiezan **Unido · todos los cuerpos**: un mismo aspecto para todo el Orbitador.

![El paso Visuales: el tema, las fuentes y los colores del Panel, el color y la forma del Ring, y el Audio player en Módulos.](/img/orbiters/quickstart/visual-step.jpg)

## 7. Publícalo {#release}

Abre el paso **Publicar**: dale al Orbitador una portada y un **Nombre del Orbitador**, elige quién puede verlo y pulsa **Publicar Orbitador**. Hasta entonces, tu trabajo se guarda solo como borrador. Mira [Publicar](/docs/orbiters/release) y [Editar](/docs/orbiters/edit).

</Walkthrough>

## Siguiente

- **Más instrumentos**: el [Sampler](/docs/orbiters/instruments/sampler), o un Orbitador de Notas con [hasta tres instrumentos](/docs/orbiters/instruments/multiple-midi-instruments).
- **Más efectos**: dónde puede ir un efecto, una dimensión del Mundo (una pista), una Luna (pistas de retorno) o la Estrella (el bus principal), cuando las añades, en [Efectos de audio](/docs/orbiters/audio-effects).
- **¿Conoces un DAW?** El Mundo, la Luna y la Estrella como pistas, pistas de retorno y el bus principal, en [Orbitadores para quien usa un DAW](/docs/orbiters/for-daw-users).
- **Tócalo**: cómo abrir y tocar un Orbitador publicado, en [Interactuar](/docs/orbiters/interact).
- **Haz que toque notas**: secuenciadores, arpegios y acordes antes del instrumento, en [Efectos MIDI](/docs/orbiters/midi-effects).
- **Más formas de tocar**: [sincroniza](/docs/orbiters/sync) varios Orbitadores con un mismo tempo, o inclina un teléfono con los [Sensores](/docs/orbiters/sensors).
