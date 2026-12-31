---
title: Waveshaper
sidebar_position: 8
sidebar_custom_props:
  icon: Sprout
---

El **Waveshaper** añade armónicos a un sonido, y tú eliges cuáles: una octava cálida, una quinta hueca
por encima, un agudo brillante de lengüeta, o una mezcla. Va en cualquier rack de efectos, casi siempre como **inserción** en un
bajo, un pad, un lead o una voz que necesita más cuerpo o más filo.

Añade los armónicos que eliges, y son los mismos a cualquier nivel: una nota suave recibe el mismo
color que una fuerte. Nunca recorta.

:::tip[Carga sin hacer nada]

Carga sin hacer nada (Amount 0 %): el sonido pasa intacto. Sube Amount para oír cómo entran los
armónicos.

:::

<TryModule module="waveshaper" set="amount:60" source="piano">
<ModulePicture
  src="/img/orbiters/audio-effects/waveshaper.jpg"
  wide
  alt="El Waveshaper con Amount al 60 %, Height al 50 %, Both: la pantalla de la planta atrapamoscas, después Harmonics (Amount, Height, Even/odd) y Output."
  dots={[[1, 59.9, 57.1], [2, 73.9, 57.1], [3, 84.8, 57.1], [4, 95.4, 45.3], [5, 95.4, 68.8], [6, 25.3, 14.2]]}
/>
</TryModule>

## Harmonics

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Amount** | Lo fuerte que suenan los armónicos añadidos, respecto al sonido. **0 %** al cargar: el sonido tal como entró. |
| <Dot>2</Dot>**Height** | Hasta dónde llegan los armónicos, del 2.º al 8.º. **50 %** al cargar. |
| <Dot>3</Dot>**Even/odd** | Qué armónicos: **Even**, los pares (+100 %), **Odd**, los impares (−100 %), o **Both**, los dos (0, al cargar, con un tope en la perilla), y todas las mezclas intermedias. |

**Height: de oscuro a brillante.** Al 0 % el sonido gana solo el 2.º y el 3.º armónico; súbelo
y se unen los más agudos, de dos en dos.

**Even/odd: cálido o hueco.** Lo que añade cada armónico:

| Armónico | Suena como | Clase |
|---|---|---|
| 2.º | la octava de arriba: más lleno, más cálido | par |
| 3.º | una octava y una quinta: hueco, de madera, como un clarinete | impar |
| 4.º | dos octavas: más brillante, aún dulce | par |
| 5.º | dos octavas y una tercera: de lengüeta | impar |
| 6.º | dos octavas y una quinta: brillante | par |
| 7.º | dos octavas y una séptima algo baja: zumbón, un poco agrio | impar |
| 8.º | tres octavas: agudo y aireado | par |

Los armónicos pares son octavas y quintas de la nota, así que la engordan sin cambiar su
carácter, como un amplificador de válvulas. Los impares dan el color hueco, de onda cuadrada, de un clarinete o de una
lengüeta forzada. Gira Even/odd hacia los pares para dar calidez, hacia los impares para dar mordida.

## Output

| Control | Qué hace |
|---|---|
| <Dot>4</Dot>**Dry/wet** | El equilibrio entre el sonido seco y el procesado. **100 %** al cargar; más bajo, los armónicos entran más flojos (Amount sigue diciendo lo fuertes que son al 100 %). |
| <Dot>5</Dot>**Level** | El nivel de salida del módulo, incluido el sonido seco. |

Los armónicos se suman al nivel; baja **Level** si el efecto siguiente se satura.

En una <Term id="moon">Luna</Term> devuelve solo los armónicos; el nivel de la Luna decide cuánto oyes
(mira [Efectos de audio](/docs/orbiters/audio-effects)).

## Mejor con una sola voz

En una nota cada vez (un bajo, un lead, la voz única de un pad) oyes exactamente los armónicos que elegiste.
En un acorde o en una mezcla entera, los armónicos de las notas se rozan entre sí y se vuelven ásperos. En una mezcla, deja
Amount bajo e inclínate hacia los pares.

## La pantalla

<Dot>6</Dot>**Una planta atrapamoscas.** Siete hojas se abren en abanico desde el suelo, una por armónico, cada una acabada en una trampa: la 2.ª y la
3.ª están casi rectas, la 7.ª y la 8.ª son las que más se inclinan; los armónicos pares se inclinan a la izquierda, los impares
a la derecha.

- **Lo abierta que está una trampa** es lo fuerte que suena su armónico. **Amount** las abre todas; al 0 % están
  cerradas y el dibujo se vuelve gris: **Off · 0 %**. **Height** abre las trampas de fuera, **Even/odd** las de un lado.
- **Las moscas** llegan mientras hay sonido, y vuelan a la trampa más abierta, que se cierra sobre ellas.
- **La palabra** dice cómo suenan los armónicos: **Warm** (hacia los pares) o **Hollow** (hacia los
  impares); cerca de Both, **Bright**, **Round** o **Rich**.

## Pruébalo

- **Un bajo más cálido.** En un bajo de una nota cada vez: Amount **40 %**, Height **0 %**, Even/odd a tope hacia **Even**. Gana la octava de arriba y se oye mejor en altavoces pequeños.
- **Un lead hueco, de lengüeta.** Amount **60 %**, Height **50 %**, Even/odd a tope hacia **Odd**: el color del clarinete.
- **Aire en un pad.** Amount **25 %**, Height **100 %**, **Both**. Deja Amount bajo en los acordes, para que los armónicos de las notas no se vuelvan ásperos.

## Mapeo

Todos los controles se pueden mapear a los <Term id="axis">ejes</Term> del Orbitador: mira [Editar](/docs/orbiters/edit).
