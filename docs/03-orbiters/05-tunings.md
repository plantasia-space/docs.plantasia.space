---
title: Tunings
sidebar_position: 5.5
sidebar_custom_props:
  icon: AudioWaveform
---

A **tuning** decides how high each key sounds. A **scale** decides which keys you use. In the
Orbiter's Studio you can change both.

## How tunings work

Most music today uses **equal temperament**: the octave (the same note again, higher) is cut into 12
equal steps. Steps are measured in **cents**: one semitone, the step from one key to the next, is
100 cents, and an octave is 1200.

Equal temperament is practical because every key works the same. The price is that every
interval (the distance between two notes) except the octave is slightly off from pure. A pure
interval is one where the two notes blend without wavering. Other tunings make a different trade.

Two facts tell you a lot about any tuning:

- **How many notes** it has.
- **Where it repeats**: the point where the pattern starts over. Most repeat at the octave, a few don't.

## In the Orbiter

The **Tuning** menu is in the Studio header, next to key and scale. It appears when the Orbiter has
an instrument that plays notes and can be tuned, or when it already has a tuning. An Orbiter that
plays an audio doesn't have it.

These instruments follow the tuning: **Sampler**, **Analog synth**, **FM synth**,
**Wavetable synth**, **Subtractive synth**, **Pitched percussion** and **8-bit synth**. Drums keep
their sounds, both the drum synths and a Sampler holding a drum kit: there, each key is a sound, not
a pitch. In front of a tuned instrument, the Drum sequencer's **Tunings** pads step through the tuning.

- An Orbiter has **one tuning**, saved with it. Everyone who plays it hears the same pitches.
- **One key plays one note** of the tuning, in order. In a 7-note tuning the pattern starts over after
  7 keys, not 12, so the keys are all drawn the same size, with **oct** marking where each round
  starts. The octave buttons move by one round.
- **Every key and row has a name.** Tunings with 12 notes keep C, C♯, D. **24 equal steps** adds the
  notes in between: **tC** is a quarter tone above C, **dD** a quarter tone below D. The others are
  numbered from 1.
- The tuning's **first note sits on the Orbiter's key** (its root), at the pitch that key normally
  has. An imported file can name its own reference pitch instead.
- **Note modules** such as Scale, Chord, Arpeggiator, Pitch and Random, and the sequencers, count in
  the tuning's own notes.
- A clip you already made keeps its keys, so it **sounds different** after you change the tuning.
- Choose **Equal temperament** to go back to normal.

## Pure ratios

These are built from simple proportions between frequencies, such as 3:2.

### Just intonation

12 notes, repeating at the octave. The major third is 386 cents (400 in equal temperament) and the
fifth 702 (700). Chords in its own key sound still and clean; keys far from it sound rough. Set the
Orbiter's key to your song's key.

### Just intonation, 7-limit

Just intonation that also uses proportions with the number 7. It has a lower minor third (267 cents),
tritone (583) and minor seventh (969), the "blue" seventh of barbershop singing. 12 notes, repeating
at the octave.

### Harmonic series 8–16

The harmonics 8 to 15 of one low sound: the higher tones hidden inside it. 8 notes, repeating at the
octave, with steps that get smaller as they rise. Good for drones and one held chord.

## Historical tunings

All four have 12 notes and repeat at the octave. Which keys sound best depends on the Orbiter's key.

### Pythagorean

Built by stacking pure fifths (702 cents). Its major third is wide and bright (408), so it suits
melodies more than chords. It is the sound of medieval European music. The fifths don't quite close
into a circle, so one of them is out of tune.

### Quarter-comma meantone

The tuning of Renaissance and early Baroque keyboards. Its major thirds are pure (386 cents) and its
fifths a little narrow (697). About 8 major thirds sound good; far keys hit a rough fifth, known as
the "wolf".

### Werckmeister III

Published by Andreas Werckmeister in 1691. All keys are usable and each has its own colour. Keys
close to the Orbiter's key are calmer: its first major third is 390 cents.

### Vallotti

By Francesco Antonio Vallotti, in the 18th century. Six fifths are narrowed and six are pure, so the
colour changes smoothly from key to key. It is common today for Baroque keyboards.

## Equal steps

All the steps are the same size, so every key sounds alike. All of these repeat at the octave.

### Equal temperament

12 steps of 100 cents. The normal tuning, and the one an Orbiter starts with.

### 5 equal steps

5 notes, 240 cents apart. Wide and open.

### 7 equal steps

7 notes, 171 cents apart: between a semitone (100) and a tone (200). There is no major or minor,
because its thirds (343) sit between the two.

### 17 equal steps

17 notes, 71 cents apart. Wide, bright major thirds (424) and tight small steps, good for strong
melodies.

### 19 equal steps

19 notes, 63 cents apart. The minor third (316) is nearly pure and chords sound warm. Major third
379, fifth 695.

### 22 equal steps

22 notes, 55 cents apart. The major third (382) is close to pure and the fifth (709) is wide.

### 24 equal steps

24 notes, 50 cents apart: the usual twelve with a quarter tone (half a semitone) between each pair.
Every other key is an ordinary note.

## Repeating away from the octave

In these the pattern starts over somewhere else, so the same key further up is not the same note higher.

### Bohlen–Pierce (3:1)

13 notes, repeating at three times the frequency (1902 cents, an octave and a fifth). Found by Heinz
Bohlen and, separately, by John Pierce with Max Mathews, in the 1970s and 80s. It suits sounds built
on odd harmonics, such as a square wave or a clarinet.

### Bohlen 833 (golden ratio)

7 notes, also by Heinz Bohlen. It repeats at 833 cents, the golden ratio (about 1.618), well
short of an octave. Some pairs of its notes still land exactly an octave apart.

## Import a file

You can bring your own tuning as a **.scl** file (the open format of the Scala program) or an
**.ascl** file (Ableton's version: the same, plus a reference pitch). Choose **Import a file** at the
bottom of the Tuning menu. A tuning can have up to 24 notes. You'll find thousands in the
[Scala scale archive](https://www.huygens-fokker.org/scala/downloads.html).

If the file names its notes, the keys, the piano roll and the pads show those names. If it doesn't,
a 12-note tuning keeps C, C♯, D and any other is numbered.

A file is refused when:

- it isn't a tuning that can be read,
- it has more than 24 notes,
- it repeats more than four octaves away, or not at all.

## Try it

- **Hear the difference.** Hold a major chord, then switch between **Equal temperament** and
  **Just intonation**, with the Orbiter's key on the chord's root.
- **Change the colour of a clip.** Loop a short melody and try **19 equal steps**, then **22**.
- **A drone.** Choose **Harmonic series 8–16** and hold several keys together.
- **Leave the octave.** Choose **Bohlen–Pierce (3:1)** and play two keys 13 apart.
