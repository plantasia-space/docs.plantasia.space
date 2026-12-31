---
title: Compartir
slug: /plantasia-space/sharing
sidebar_position: 21
sidebar_custom_props:
  icon: HeartHandshake
---

(v1.0)

:::info
El audio publico puede usar Mundos, Orbitadores y Colecciones privadas o compartidas.
La visibilidad del audio es la regla principal para compartir.
:::

## Como funciona compartir y los permisos

plantasia space usa dos modelos simples para controlar el acceso y la colaboracion:

- **El audio usa un modelo de visibilidad (audiencia)**: enfocado en escucha y permisos de publicacion
- **Los Mundos, Orbitadores y Colecciones usan un modelo de privacidad de colaboracion**: enfocado en edicion, publicacion y trabajo en equipo

## Visibilidad del audio (audiencia)

Cuando publicas audio, eliges quien puede reproducirlo y descubrirlo:

- **Privado**: solo tu puedes acceder
- **Compartido**: cualquiera con el enlace del audio puede verlo
- **Publico**: totalmente publico y descubrible

Esto controla la reproduccion y distribucion.

## Permisos de Mundo Entrelazado, Orbitador y Coleccion

Estos usan un modelo de colaboracion para definir:

- Quien puede acceder directamente a la entidad
- Quien puede contribuir y que rol tiene

### Permisos individuales de xPlorer

Cuando invitas xPlorers especificos, le das a cada persona un rol: **Viewer**, **Publisher** o **Editor**. Quien es **Owner** es quien hizo la entidad. Lo que puede hacer cada rol:

<RoleGrid id="entity-roles" />

### Acceso general (reglas de enlace o publico)

Tambien puedes definir acceso base para todas las personas:

- **Restringido**: solo xPlorers invitadxs pueden acceder
- **Cualquiera con el enlace**: acceso por enlace con un rol seleccionado

Los roles por defecto para el acceso general pueden ser:

- Viewer
- Publisher
- Editor

### Quien puede cambiar estos ajustes

Invitar personas y abrir una entidad son dos decisiones distintas, asi que corresponden a personas distintas. Lxs Editors pueden invitar y quitar xPlorers y cambiar sus roles, ya que de por si editan y publican la entidad. Decidir si cualquiera con el enlace puede llegar a ella queda solo en manos de quien es Owner, igual que archivarla o eliminarla. Lxs Publishers y Viewers no pueden cambiar los ajustes de colaboracion.

Los Clips siguen los roles de su Mundo Entrelazado: quien es Owner del mundo y lxs Editors pueden editar cualquier Clip del mundo, y solo quien es Owner del mundo (ademas de quien hizo el Clip) puede archivarlo o eliminarlo. Mira [Quien puede trabajar en un Clip](../02-entangled-worlds/04-studio.md#quien-puede-trabajar-en-un-clip).

Si un ajuste no es tuyo para cambiar, lo veras desactivado con una nota que explica por que, en lugar de un error despues de intentarlo.

El Audio no tiene lista de colaboradorxs: su audiencia la define quien es Owner. Mira [Visibilidad del audio](#visibilidad-del-audio-audiencia) mas arriba.

Este modelo esta optimizado para colaboracion, aportes y creacion compartida.

## Comportamiento importante

- El audio publico puede usar Mundos, Orbitadores y Colecciones privadas o compartidas
- La visibilidad del audio controla quien puede escucharlo y descubrirlo
- La privacidad de la entidad controla los derechos de colaboracion y acceso directo

## En la practica

Puedes:

- Mantener un Mundo privado para que solo tu publiques dentro
- Publicar audio publico que usa ese Mundo privado
- Permitir que oyentes lo experimenten a traves del audio

Otras personas no podran abrir, editar ni publicar dentro de ese Mundo a menos que las invites.

### Regla simple para recordar

**El audio controla quien escucha.**  
**Mundos, Orbitadores y Colecciones controlan quien colabora y publica.**

:::info
Audio = switch maestro de visibilidad
Entidades = capa de colaboracion y contribucion
:::

## Enlaces cortos {#short-links}

Cuando abres **Compartir** en una obra, **Copiar enlace** te da un enlace corto como
`plantasia.space/s/k7q2mx`. La imagen para tu historia lleva su propio enlace corto, así que una
visita desde la historia y otra desde el enlace copiado se cuentan por separado.

- Un enlace corto es solo una puerta. La página conserva su dirección y sus permisos: quien lo abre
  ve únicamente lo que le permiten la [visibilidad del audio](#visibilidad-del-audio-audiencia) o los
  [permisos de la entidad](#permisos-de-mundo-entrelazado-orbitador-y-coleccion).
- La página se abre en el idioma de cada persona, así que el mismo enlace sirve para todo el mundo.
- Si la obra ya no existe o el código está mal escrito, se abre la página de inicio.
- Si no se puede crear el enlace corto (la obra todavía no está publicada, o no tienes conexión),
  **Copiar enlace** copia la dirección completa.

La imagen que compartes desde una sala del [playground](93-playground.md) lleva un enlace corto al
playground. La invitación conserva su enlace completo con el código de la sala, porque un código
corto para ella se podría adivinar.

## Licencias {#licences}

Los permisos deciden quién puede abrir una obra **dentro** de Plantasia Space. Una **licencia
Creative Commons** decide qué puede hacer cualquiera con ella también **fuera**. Cada obra que
publicas lleva una: un Audio, un Orbitador, un Mundo Entrelazado o una colección.

- **CC BY 4.0**: cualquiera puede usar y adaptar la obra, también con fines comerciales, si te
  menciona.
- **CC BY-NC 4.0**: lo mismo, pero sin uso comercial. Activa **No Comercial** en el recuadro
  **Licencias y derechos** para elegirla.

Conservas tus derechos de autor en ambos casos. Solo quien es dueño de la obra elige la licencia.

### Obras hechas a partir de otras obras

- **Gana la licencia más estricta.** Si una obra adapta la obra no comercial de otra persona,
  también es no comercial. Poner música a una imagen en movimiento, como hace un Clip, siempre
  cuenta como adaptarla. Siempre puedes ser más estricto que las obras que usas, nunca menos.
- **Menciona a cada autor.** Los créditos de un Clip te nombran a ti, a su Mundo Entrelazado y a su
  Audio, cada uno con su autor y la licencia con la que se usó.
- **Los Clips** toman la licencia de su Mundo Entrelazado, y pasan a ser no comerciales si usan el
  Audio no comercial de otra persona.
- **Colecciones**: la licencia cubre tu curaduría (título, portada, texto y orden). Cada elemento
  conserva su propia licencia. Coleccionar no es adaptar: una colección nunca pasa a ser no
  comercial por lo que contiene.
- **El Orbitador de otra persona** con el que tocas o grabas es una obra que usas: menciona a su
  autor y respeta su licencia.
- La obra de otra persona **sin licencia todavía** no se puede usar en un Clip hasta que su autor
  elija una. Tus propias obras nunca te bloquean.

Una licencia no se puede retirar. Si la cambias más adelante, quien haya usado una publicación
anterior con la licencia anterior puede seguir haciéndolo. Cada publicación conserva la licencia con
la que se publicó.

## Descargar contenido

Algunos audios se pueden descargar directamente. Las descargas las habilita cada creador por publicación: al publicar o editar un audio, la opción **Habilitar descargas directas** permite que los oyentes lo descarguen.

Cuando las descargas directas están habilitadas, la página del audio muestra un botón de **Descargar**. Se abre un diálogo donde eliges la versión:

- **Comprimido (MP3)** — un archivo más liviano para la escucha diaria
- **Sin pérdida (WAV)** — calidad completa para archivo

Los Clips publicados también pueden ofrecer la descarga del video (original o MP4 comprimido) desde la página del Clip — solo cuando el Clip tiene un video capturado, y durante dos semanas después de la captura.

Los archivos descargados siguen cubiertos por la licencia Creative Commons de la publicación — revisa la licencia que se muestra en la página del contenido para saber qué puedes hacer con el archivo más allá de escucharlo.
