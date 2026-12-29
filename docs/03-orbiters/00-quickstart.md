---
title: Your first Orbiter in 5 minutes
sidebar_label: Quickstart
description: Build an Orbiter from nothing (an instrument, one effect, mapped to an axis) and play it.
sidebar_position: 1.5
hide_table_of_contents: true
sidebar_custom_props:
  icon: Rocket
---

In five minutes you will build a small Audio Orbiter: a player for an audio you choose, one reverb, and an <Term id="axis">axis</Term> that turns the reverb up as you move it. Then you play it and release it. You need to be signed in to Plantasia Space.

<StepFlow
  groups={[
    { label: 'Create menu', steps: [{ n: 1, label: 'Orbiter Studio', href: '#start' }] },
    { label: 'Audio step', steps: [
      { n: 2, label: 'Choose what it plays', href: '#instrument' },
      { n: 3, label: 'Add an effect', href: '#effect' },
      { n: 4, label: 'Map it to an axis', href: '#map' },
      { n: 5, label: 'Play it', href: '#play' },
    ] },
    { label: 'Visuals step', steps: [{ n: 6, label: 'Choose its look', href: '#visual' }] },
    { label: 'Release step', steps: [{ n: 7, label: 'Release it', href: '#release' }] },
  ]}
/>

<Walkthrough>

## 1. Start a new Orbiter {#start}

Open **Create → Orbiter Studio**. It opens on its first step, **Audio**: the Orbiter on its stage at the top, and the rack you build it in below. The other two steps, **Visuals** and **Release**, come later.

A new Orbiter starts as the **World** alone: everything in this quickstart happens in World I. The **Moon** (return tracks) and the **Star** (the main bus) are there only once you add them, with **Add Moon** or **Add Star**. If you know a DAW, [Orbiters for DAW users](/docs/orbiters/for-daw-users) translates each body.

<ModulePicture
  src="/img/plantasia-space/create-menu.png"
  alt="The side bar with Create open: Audio Studio, World Studio, Orbiter Studio, Collection and Clip Studio."
  width={360}
/>

## 2. Choose what it plays {#instrument}

The empty rack asks **What does this Orbiter play?** Pick **Audio**: the Orbiter plays an audio you choose.

![What does this Orbiter play? Audio or Notes.](/img/orbiters/quickstart/choose-audio-or-notes.jpg)

Press the empty **Instrument** slot and pick the **Audio player**.

![The empty Instrument slot of World I, with the Audio player and Granular in Modules that fit here.](/img/orbiters/quickstart/instrument-picker.jpg)

The Audio player starts with the audio the Studio already plays. To build with another, press **Preview audio** in the Audio player's header (or the audio button next to the Orbiter's **More**) and pick one. It is only what you listen to while you build: the Orbiter can later play any audio.

:::note

**Notes** builds an Orbiter that plays notes, with a synth or the Sampler, instead. See [Instruments](/docs/orbiters/instruments) for the difference.

:::

## 3. Add one effect {#effect}

Press the **Audio effect** slot after the Audio player. Under **One — one-knob modules**, pick **Reverb**: the One Reverb, a whole reverb on a single **Amount** knob. It goes in World I, after the player.

![The rack of World I: Mappings, the Audio player, then the One Reverb.](/img/orbiters/quickstart/rack-with-effect.jpg)

It loads at Amount 0 %, so you hear no change yet: see [How effects load](/docs/orbiters/audio-effects).

## 4. Map it to an axis {#map}

1. Press **Map** in the **Mappings** column. The **X** axis on the stage turns red: it is the axis you are mapping. Touch **Y** or **Z** on the stage to map one of those instead.
2. Every control in the rack now shows a **map** badge. Press the One Reverb's **Amount**.

The mapping appears in the column as **X · Amount**, with three values: **min** (−70 %), **<Term id="equilibrium">equil</Term>** (0 %) and **max** (70 %). With the axis at rest, Amount sits on its equilibrium, 0 %: no reverb. Moving X one way brings in the One Reverb's hall, the other way its plate.

![Map mode: the X axis in red on the stage, X · Amount in the Mappings column with min, equil and max, and the One Reverb's Amount mapped to X.](/img/orbiters/quickstart/map-to-x.jpg)

Press **Mapping…** to leave Map mode.

<LoopVideo
  src="https://herbarium.plantasia.space/docs/en/media/orbiters/quickstart/map-to-y"
  caption="Map, then Y on the stage: Y turns red, and the One Reverb's Amount goes to Y instead. Moving Y moves Amount."
  label="Map mode on, the Y axis touched on the stage so it turns red, then the One Reverb's Amount touched: Y · Amount appears in the Mappings column. After leaving Map mode, Y is moved up and down and the Amount knob follows it."
/>

## 5. Play it {#play}

Press **Play** at the top of the stage, then drag the **X** axis up. The axis now carries the name of what it moves, **Amount**, and the One Reverb follows it: the sound goes from dry into a room, and further up into a hall. Drag it down for the plate.

![Playing: X at 50.6 has moved the One Reverb's Amount to 20 %, a Room.](/img/orbiters/quickstart/play-x.jpg)

## 6. Choose its look {#visual}

Open the **Visuals** step. Everything already has a designed look, so you can keep it and move on, or change it:

- **Panel** (2D): the Orbiter's controls on screen. Pick a **Theme**, or set its own fonts and colours.
- **Ring** (3D): the ring around the Orbiter, its colour and its shape (**Amplitude**, **Radius**, **Tilt**).
- **Devices**: what each module shows on the play monitor, its **Screen** or its **Mapping**. The monitor shows the ones that are on, in the order you keep them here (**Move earlier**, **Move later**): row by row, three across and two down. Six show at most: turn one off to show another.

The Panel and the Ring start **Tied · all bodies**: one look for the whole Orbiter.

![The Visuals step: the Panel's theme, fonts and colours, the Ring's colour and shape, and the Audio player under Devices.](/img/orbiters/quickstart/visual-step.jpg)

## 7. Release it {#release}

Open the **Release** step: give the Orbiter a cover and an **Orbiter Name**, choose who can see it, and press **Release Orbiter**. Until then, your work is saved as a draft by itself. See [Release](/docs/orbiters/release) and [Edit](/docs/orbiters/edit).

</Walkthrough>

## Next

- **More instruments**: the [Sampler](/docs/orbiters/instruments/sampler), or a Notes Orbiter with [up to three instruments](/docs/orbiters/instruments/multiple-midi-instruments).
- **More effects**: where an effect can go, a World dimension (a track), a Moon (return tracks) or the Star (the main bus), once you add them, in [Audio effects](/docs/orbiters/audio-effects).
- **Know a DAW?** The World, the Moon and the Star as tracks, return tracks and the main bus, in [Orbiters for DAW users](/docs/orbiters/for-daw-users).
- **Play it**: how to open and play a released Orbiter, in [Interact](/docs/orbiters/interact).
- **Make it play notes**: sequencers, arpeggios and chords before the instrument, in [MIDI effects](/docs/orbiters/midi-effects).
- **More ways to play**: [Sync](/docs/orbiters/sync) several Orbiters on one tempo, or tilt a phone with [Sensors](/docs/orbiters/sensors).
