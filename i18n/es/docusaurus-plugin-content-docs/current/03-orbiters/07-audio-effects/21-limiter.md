---
title: Limiter
sidebar_position: 21
sidebar_custom_props:
  icon: ArrowUpToLine
---

Dos limitadores hacen un sonido más fuerte sin que sus picos pasen nunca de un techo: el **Limiter**, tres controles
como los de un limitador de masterización, y el **One Limiter**, una sola perilla que hace una mezcla más fuerte hacia un lado y más densa
hacia el otro. Un limitador es un compresor con un ratio infinito: lo que pasaría del techo se
baja justo lo necesario, un momento antes de que llegue. Su casa es el final de la cadena de la
<Term id="star">Estrella</Term>, lo último antes de los altavoces; también funciona en un Mundo.

:::tip[Carga sin hacer nada]

El Limiter carga con su Threshold sobre su Ceiling (−1 dB) y el One Limiter con Amount 0: un sonido
por debajo del techo pasa exactamente como entró, 1.6 ms más tarde. Un limitador mira hacia delante para atrapar cada pico
a tiempo, así que siempre suena con ese pequeño retraso.

:::

:::note[No en una Luna]

Ninguno de los dos puede ir en una Luna. Una Luna suena junto a su Mundo, y el pequeño retraso del limitador haría
que las dos copias se interfirieran.

:::

## Limiter

<TryModule module="limiter" set="threshold:-13" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/limiter.jpg"
  wide
  alt="El Limiter con Threshold a −13 dB en una batería, limitando: el compresor de aire con su bomba, sus manómetros grande y pequeño y su válvula de seguridad, la escalera de reducción encendida, después Threshold, Ceiling, Release y Auto."
  dots={[[1, 71.9, 58.3], [2, 84.5, 58.3], [3, 94.3, 58.3], [4, 92, 14.7], [5, 28.1, 33.7], [6, 41, 36.7], [7, 36.4, 44.2], [8, 47.3, 41.8], [9, 57.6, 30]]}
/>
</TryModule>

### Limiter

| Control | Qué hace |
|---|---|
| <Dot>1</Dot>**Threshold** | Dónde empieza a limitar, −24 … 0 dB (−1 dB al cargar). Bájalo y todo suena más fuerte, tanto como la diferencia entre el Ceiling y el Threshold, mientras los picos por encima del Threshold se quedan en el techo. Threshold −7 dB con Ceiling −1 dB: 6 dB más fuerte. |
| <Dot>2</Dot>**Ceiling** | El pico más alto que sale, −12 … 0 dB (−1 dB al cargar). Cuenta también los picos entre las muestras (dBTP), los que recortaría un conversor o un MP3. Es el nivel de salida del Limiter: no hay Dry/wet ni Level, así que nada lo pasa nunca. |
| <Dot>3</Dot>**Release** | Lo rápido que suelta después de un pico, 1 ms … 1 s (100 ms al cargar). Corto suena más fuerte pero puede distorsionar las notas graves; largo es más limpio pero puede bombear. |
| <Dot>4</Dot>**Auto** | Encendido al cargar. Un pico suelto se libera según Release, y un pasaje largo y fuerte se libera más despacio, así que ni cruje ni bombea. Apagado, lo decide solo Release. |

### La pantalla

**Un compresor de aire.** El sonido es el aire. La <Dot>5</Dot>bomba de arriba lo empuja al depósito: su pistón
trabaja más cuanta más ganancia da el Threshold. El <Dot>6</Dot>**manómetro grande** lee la presión que sale,
el nivel de salida, con el **techo** como marca. Cuando el sonido lo pasaría, la <Dot>7</Dot>**válvula de seguridad**
suelta el aire que sobra a bocanadas, más cuanto más trabaja el Limiter, y el <Dot>8</Dot>**manómetro pequeño** lee cuánto
suelta: la reducción. El número grande es el Threshold y el medio anillo de debajo, el
Ceiling; más abajo, la ganancia que da el Threshold y el Release. La <Dot>9</Dot>escalera de la derecha se enciende con
la reducción, y el número de debajo dice cuánta en dB.

## One Limiter

<TryModule module="oneLimiter" set="amount:60" source="drums">
<ModulePicture
  src="/img/orbiters/audio-effects/one-limiter.jpg"
  alt="El One Limiter con Amount al 60 % en una batería: el compresor de aire plano con su manómetro, su válvula de seguridad y su escalera de reducción, junto a la perilla Amount."
  dots={[[1, 89.5, 54.2], [2, 59.7, 43.8], [3, 21.4, 43.8], [4, 71.8, 30]]}
/>
</TryModule>

Una sola perilla, <Dot>1</Dot>**Amount**, con la insignia One. Va hacia los dos lados desde 0, y cada lado es un limitador distinto;
en 0 no hace nada. Hacia cualquier lado, en cuanto la giras, ningún pico pasa de −1 dB.

- **Gírala a la derecha: Loud.** Hasta 12 dB más fuerte, con un release rápido: con pegada y fuerte, el empujón
  clásico de masterización.
- **Gírala a la izquierda: Dense.** El mismo empujón con un release lento, y sin el nivel que añadió:
  la mezcla se vuelve más densa y uniforme sin sonar más fuerte. Es seguro moverla en un eje.

Su pantalla es una máquina más pequeña, un compresor de aire plano: un <Dot>2</Dot>manómetro para la salida, con la marca del
techo, y el aire de la <Dot>3</Dot>válvula de seguridad mientras limita. El número grande es Amount, y la <Dot>4</Dot>escalera de la derecha
muestra la reducción.

## Pruébalo

- **Atrapa los que se pasan.** El Limiter con sus valores de entrada en la Estrella: no cambia nada hasta que un pico pasaría de
  −1 dB.
- **Listo para streaming.** Threshold **−4 dB**, Ceiling **−1 dB**, Auto encendido: 3 dB más fuerte, picos a
  −1 dBTP.
- **Un máster fuerte.** Threshold **−8 dB**, Ceiling **−0.3 dB**, Release **60 ms**, Auto encendido. Mira la
  escalera: pasados 6 dB de reducción, la mayoría de las mezclas empiezan a sufrir.
- **Un bus de batería aplastado.** Threshold **−13 dB**, Ceiling **−3 dB**, Release **20 ms**, Auto apagado.
- **Una sola perilla en la Estrella.** One Limiter en **+40**: más fuerte y terminado. En **−40**: la misma cohesión,
  con el nivel de antes.

## Mapeo

Todos los controles del Limiter se pueden mapear a los ejes del Orbitador, y el Amount del One Limiter se mapea como cualquier
perilla: mira [Editar](/docs/orbiters/edit).
