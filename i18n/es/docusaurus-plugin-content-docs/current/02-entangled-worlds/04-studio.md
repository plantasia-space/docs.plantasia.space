---
title: Studio y Clips
sidebar_position: 6
sidebar_custom_props:
  icon: Clapperboard
---

Un **Clip** es un video corto sobre un Mundo Entrelazado y uno de sus capítulos: el mundo en pantalla, con la voz del capítulo, con música, o con las dos, y textos, imágenes y movimientos de cámara en una línea de tiempo. Lo haces en **Clip Studio**.

Los Clips publicados aparecen en la página de su capítulo, en la pestaña **Clips** del feed de inicio y en la búsqueda, con el filtro **Clips**. Los tuyos están en **Mis Clips**.

<ModulePicture
  src="https://herbarium.plantasia.space/docs/en/media/worlds/studio/clips-feed.jpg"
  alt="El feed de inicio en la pestaña Clips, con un Clip del mundo Flatfish."
  width={600}
/>

Las imágenes muestran la app en inglés; el texto nombra los botones como se ven en español.

<StepFlow
  groups={[
    { label: 'Crear', steps: [{ n: 1, label: 'Clip Studio', href: '#start' }] },
    { label: 'Clip Studio', steps: [
      { n: 2, label: 'Crear', href: '#create' },
      { n: 3, label: 'Publicar', href: '#release' },
    ] },
  ]}
/>

## 1. Empieza un Clip {#start}

- En la página de un mundo, abre el menú **Crear** y elige **Clip Studio**: se abre un Clip nuevo de ese mundo.
- Desde cualquier otro sitio, ve a **Crear → Clip Studio** y elige el Mundo Entrelazado.

Tu plan marca cuántos Clips puedes tener en cada mundo. Mira [Planes y créditos](/docs/plantasia-space/plans-and-credits).

## 2. Crear {#create}

Aquí se hace el Clip: un lienzo en vivo de tu mundo, con una línea de tiempo debajo, **Mundo y capítulo** a la izquierda y el inspector a la derecha. Los dos paneles se abren y se cierran. En un teléfono se abren como hojas, una a la vez.

### Mundo y capítulo {#world-and-chapter}

Un Clip tiene un mundo, un capítulo y una música. Un Clip nuevo se abre con este panel abierto, en el primer capítulo del mundo, con el título del mundo, los datos del planeta y los créditos ya puestos. En el panel eliges:

- **Mundo**: enciende o apaga su **Título**, sus **Datos del planeta** y los **Créditos**. **Cambiar el mundo…** lleva el Clip a otro de tus mundos
- **Capítulo**: elige uno de los capítulos del mundo y enciende su **Voz en off**, sus **Subtítulos** y su **QR al final**. Cada uno es un interruptor, y los tres empiezan apagados. Pulsa una de sus **Imágenes** para añadirla donde está el cursor
- **Música**: busca el Audio que suena de fondo en el Clip, o elige uno sugerido. Su crédito viene con él

Cuando cambias el mundo, el capítulo o la música, lo que viene de ahí cambia también, en el mismo sitio. Con la voz y los subtítulos encendidos, otro capítulo trae su propia voz y sus propios subtítulos. Los subtítulos que editaste a mano se reemplazan, y un título que escribiste tú se queda. Si un capítulo no tiene voz, texto o QR, el panel lo dice y el interruptor sigue encendido para el próximo capítulo que elijas. Puedes deshacer cualquiera de estos cambios.

La voz siempre entra entera, aunque sea más larga que el Clip. La parte que pasa del final no suena: alarga el Clip (hasta 90 segundos) o recorta la voz.

Solo quien hizo el Clip puede cambiar su mundo. Las imágenes del mundo anterior y la miniatura del Clip se quitan; tus propias imágenes y textos se quedan. Un Clip publicado conserva su mundo. Para publicarse, un Clip necesita música o la voz del capítulo.

### La línea de tiempo

La barra sobre la línea de tiempo añade un **Texto**, una **Imagen**, un **Video**, un movimiento de cámara del **Mundo** o una **Forma**. Mueve y estira cada elemento para colocarlo en el tiempo.

Las pistas **Música** y **Voz** tienen cada una su **Volumen** y su silencio. Arrastra la música para elegir qué parte del Audio suena; su fundido de entrada y de salida se ajustan en la pista de música.

Los **Subtítulos** tienen su propia pista. Con **Vincular a la voz** activado, siguen a la voz cuando la mueves o la recortas.

### Escena y elementos

En **Escena**, la pestaña **Clip** tiene el nombre del Clip, su formato y el **Preset** de tema (o tus propios colores). La pestaña **Texto** ajusta el estilo del texto: tamaño, fuente, alineación y fondo. La pestaña **Mundo** ajusta los movimientos de cámara: un preset como **Órbita calmada**, **Deriva** o **Llegada**, o **Personalizado**, y cuántos movimientos tiene el Clip (**Escaso**, **Equilibrado** o **Denso**). El texto se anima por frases, por palabras o mezclando las dos.

Selecciona cualquier elemento para cambiarlo en el inspector. Los ajustes de la escena son los valores por defecto, y cada elemento puede tener los suyos.

### Pregunta a Orchidea

Con un plan Bloom o superior, la flor de la cabecera de Clip Studio abre a [Orchidea](/docs/plantasia-space/orchidea), la asistente, junto al lienzo. Pídele algo con tus palabras y hace el cambio en tu Clip:

- El aspecto: tema, fuente, tamaño y alineación del texto, y cada cuánto se mueve la cámara
- Los elementos y la línea de tiempo: añadir o quitar textos, imágenes y movimientos de cámara, cambiar su tiempo y su animación
- El mundo y su capítulo: elegir otro capítulo, encender o apagar su voz, sus subtítulos o su QR, añadir sus imágenes, y llevar el Clip a otro mundo
- El sonido: buscar música, ajustar el volumen de cada pista, silenciar una pista
- Imágenes: coloca imágenes que subiste a este mundo, de la biblioteca compartida o de las láminas de la biblioteca antigua, o crea una imagen cuadrada nueva con IA a partir de una indicación
- Edición de imágenes: cambia una de esas imágenes con IA a partir de una indicación ("hazla de noche", "quita el fondo y deja solo la flor"). La edición es una imagen nueva y la original se queda. También puede recortar el motivo sobre un fondo transparente
- Textos escritos con IA a partir de una indicación

Los textos, las imágenes y las ediciones de imágenes hechos con IA cuestan créditos, según el modelo, y Orchidea pregunta antes de cada uno. Cada imagen se revisa, tanto lo que pides como lo que se crea: una que no está permitida en Plantasia Space no se crea ni se guarda, y sus créditos vuelven.

Cada petición es un paso en el deshacer de Clip Studio. Para que Orchidea escriba textos y cree imágenes sin preguntar, desactiva **Preguntar antes de usar créditos** en su menú **⋯**; vuelve a preguntar en cada conversación nueva. Orchidea siempre pregunta antes de algo que afecta a otras personas.

### Exportar un video {#export}

**Exportar**, en la cabecera, graba el Clip como video. Es opcional: sin él, el Clip se publica como animación.

Elige la forma del video:

- **Landscape** (horizontal): YouTube / web
- **Square** (cuadrado): Social feed
- **Vertical**: Reels / Shorts
- **Portrait** (retrato): Feed post

Selecciona **Capturar video** para grabarlo. Se abre una ventana de captura: acepta allí el aviso para compartir, y deja las dos ventanas abiertas y sin cambios hasta que termine la grabación. La grabación te espera después en **Publicar**. Si vuelves para cambiar el Clip, Clip Studio pregunta antes de descartarla.

La captura funciona en Chrome, Edge y Firefox de escritorio. En Safari y en un teléfono no hay **Exportar**: el Clip se publica sin video.

## 3. Publicar {#release}

<ModulePicture
  src="https://herbarium.plantasia.space/docs/en/media/worlds/studio/release-bar.jpg"
  alt="La barra de abajo del paso Publicar: Back, Thumbnail y Release Clip."
  wide
  dots={[[3, 81.9, 58]]}
/>

Revisa tu Clip antes de publicarlo. La barra de abajo tiene:

- **Miniatura**: captura un fotograma o sube una imagen. Un Clip la necesita para publicarse
- **Publicar Clip**, para publicarlo

En Safari y en un teléfono la barra tiene también **Borrador**, para guardar el Clip y volver más tarde. Con una grabación, la barra tiene además **Descargar** y un cambio entre la **Animación** y la **Grabación**.

Un Clip nunca es más visible que su mundo: si el mundo es privado, el Clip también lo es.

## ¿Quién puede trabajar en un Clip? {#quien-puede-trabajar-en-un-clip}

Un Clip sigue los roles de su Mundo Entrelazado (mira [Compartir](/docs/plantasia-space/sharing#permisos-individuales-de-xplorer)), y siempre conservas el control total de los Clips que haces:

<RoleGrid id="clip-roles" />

El enlace del Studio de un Clip te pide iniciar sesión si no la has iniciado, y muestra una página que lo indica si no tienes permiso para editarlo.

Trabaje quien trabaje en un Clip, sigue siendo de quien lo hizo: se publica a su nombre, y su Audio tiene que ser uno que esa persona pueda usar. Los créditos de imágenes y textos hechos con IA salen de quien los pide.

## Gestiona tus Clips

<ModulePicture
  src="https://herbarium.plantasia.space/docs/en/media/worlds/studio/clip-menu.jpg"
  alt="Un Clip en el feed con su menú Más opciones abierto: Share, Edit, Archive y Delete, y el botón de descarga a la izquierda."
  wide
/>

Desde **Mis Clips** o la página del Clip, puedes:

- **Descargar** el video como **Original** o **Comprimido (MP4)**. Solo para Clips con grabación, y durante dos semanas después de la captura. Pasado ese plazo la animación se queda, y puedes volver a capturarla cuando quieras.
- **Archivar** un Clip: se oculta de los feeds y perfiles y queda privado para ti. Los Clips archivados no se pueden editar y no cuentan para los límites de tu plan. Puedes restaurarlos en cualquier momento.
- **Eliminar** un Clip de forma permanente: sus archivos se borran y los enlaces directos dejan de funcionar. Esto no se puede deshacer.

Cada Clip toma la licencia de su Mundo Entrelazado. Si usa un Audio no comercial de otra persona,
el Clip también es no comercial. Sus créditos te nombran a ti, al Mundo y a quien lo hizo, y al Audio y a
quienes lo hicieron, cada uno con su licencia. Mira [Licencias](/docs/plantasia-space/sharing#licences).
