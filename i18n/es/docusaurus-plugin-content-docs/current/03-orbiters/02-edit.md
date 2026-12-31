---
title: Editar
sidebar_position: 3
sidebar_custom_props:
  icon: Pencil
---

Editar un Orbitador te permite perfeccionar un instrumento existente sin crear uno nuevo.

<video
  className="ps-doc-video"
  controls
  poster="/img/video-placeholder.svg"
>
  <source src="https://herbarium.plantasia.space/docs/es/media/orbiters/05-edit-orbiter.mp4" type="video/mp4" />
  Tu navegador no soporta la etiqueta de video.
</video>

## Mapear un control a un eje

Pulsa **Mapear** en la columna **Mapeos** (o **Shift+M**): el eje **X** del escenario se pone rojo y cada control muestra una etiqueta **mapear**. Toca un control y su mapeo aparece en la columna con su **min**, **<Term id="equilibrium">equil</Term>** y **max**. Pulsa **Mapeando…** para salir del modo Mapear y mueve el eje: el control lo sigue. La guía [Primeros pasos](./00-quickstart.md#map) lo recorre paso a paso.

<LoopVideo
  src="https://herbarium.plantasia.space/docs/en/media/orbiters/edit/map-a-knob"
  caption="Mapear y después el Amount de la One Reverb: X · Amount aparece en la columna Mapeos. Al mover X, Amount va hacia la sala por un lado y hacia la placa por el otro."
  label="Modo Mapear activado, se toca el Amount de la One Reverb y luego se mueve el eje X arriba y abajo mientras la perilla de Amount lo sigue."
/>

Arrastra **min**, **equil** y **max** en el mapeo para fijar hasta dónde lleva el eje al control y dónde reposa:

<LoopVideo
  src="https://herbarium.plantasia.space/docs/en/media/orbiters/edit/min-equil-max"
  caption="Max y min hacia el centro, y después equil a 20 %: con X en reposo, Amount queda ahora en 20 %, y X lo mueve dentro del nuevo rango."
  label="En la columna Mapeos se arrastran hacia el centro los extremos max y min de X · Amount, y después equil hasta 20 %; luego se mueve el eje X arriba y abajo y la perilla de Amount lo sigue dentro del rango más estrecho."
/>

Los botones de curva bajo cada lado dan forma al camino entre medias: **Linear**, **Exponential** o **Logarithmic**, de min a equil y de equil a max.

<LoopVideo
  src="https://herbarium.plantasia.space/docs/en/media/orbiters/edit/curve"
  caption="X a media altura: la curva equil → max lleva Amount de 20 % (Linear) a 6 % (Exponential) y 37 % (Logarithmic). Después lo mismo por debajo del reposo, con min → equil."
  label="Se sube el eje X a media altura y se pulsan los botones de curva de equil a max: la perilla de Amount salta a un valor nuevo con cada uno; luego X baja por debajo del reposo y se pulsan los de min a equil."
/>

## Guardar y publicar cambios

Tus cambios se guardan solos. Un par de segundos después de que dejes de cambiar algo, el borrador del Orbitador se guarda por ti: no hay ningún botón de guardar que recordar.

El pequeño icono de disco en la parte superior de la página muestra por dónde va, y su punto cambia de color: cambios sin guardar, guardando, guardado o no se pudo guardar. Pasa el cursor por encima para leer el estado. También puedes pulsarlo para guardar al momento en vez de esperar.

Guardar solo actualiza tu borrador. Quien escuche tu Orbitador sigue oyendo la versión que publicaste por última vez, así que puedes experimentar con libertad.

Cuando quieras que tus cambios lleguen a todo el mundo, pulsa **Publicar Orbitador**. Ese paso siempre es tuyo.

Las imágenes son la excepción: una portada que subes se aplica cuando la eliges, no con el guardado automático.
