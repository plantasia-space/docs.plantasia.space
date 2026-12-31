---
title: Studio & Clips
sidebar_position: 6
sidebar_custom_props:
  icon: Clapperboard
---

A **Clip** is a short video about one Entangled World and one of its chapters: the world on screen, with the chapter's voice, music, or both, and text, pictures and camera moves on a timeline. You make it in **Clip Studio**.

Released Clips show on the page of their chapter, in the **Clips** tab of the home feed, and in search under the **Clips** filter. Your own are under **My Clips**.

<ModulePicture
  src="https://herbarium.plantasia.space/docs/en/media/worlds/studio/clips-feed.jpg"
  alt="The home feed on its Clips tab, showing a Clip of the world Flatfish."
  width={600}
/>

<StepFlow
  groups={[
    { label: 'Create', steps: [{ n: 1, label: 'Clip Studio', href: '#start' }] },
    { label: 'Clip Studio', steps: [
      { n: 2, label: 'Create', href: '#create' },
      { n: 3, label: 'Release', href: '#release' },
    ] },
  ]}
/>

## 1. Start a Clip {#start}

- On a world's page, open the **Create** menu and choose **Clip Studio**: a new Clip of that world opens.
- From anywhere else, go to **Create → Clip Studio** and choose the Entangled World.

Your plan sets how many Clips you can keep in each world. See [Plans and credits](/docs/plantasia-space/plans-and-credits).

## 2. Create {#create}

This is where the Clip is made: a live canvas of your world, with a timeline under it, **World and chapter** on the left and the inspector on the right. Both panels open and close. On a phone, they open as sheets, one at a time.

### World and chapter {#world-and-chapter}

A Clip has one world, one chapter and one music. A new Clip opens with this panel open, on the world's first chapter, with the world's title, its planet data and its credits already in place. In the panel you choose:

- **World**: turn its **Title**, its **Planet data** and the **Credits** on or off. **Change the world…** moves the Clip to another of your worlds
- **Chapter**: choose one of the world's chapters, then turn on its **Voice-over**, its **Subtitles** and its **QR at the end**. Each is one switch, and all three start off. Press one of its **Pictures** to add it at the playhead
- **Music**: search for the Audio that plays under the Clip, or pick a suggested one. Its credit comes with it

Every switch works the same way: on adds its piece to the timeline, off takes it out, with its track. A track that also holds something else stays.

When you change the world, the chapter or the music, what comes from it changes too, in the same place. With the voice and subtitles on, another chapter brings its own voice and subtitles. Subtitles you edited by hand are replaced, and a title you typed stays. If a chapter has no voice, text or QR, the panel says so and the switch stays on for the next chapter you choose. You can undo any of these changes.

A voice always goes in whole, even when it is longer than the Clip. The part past the end is not played: make the Clip longer (up to 90 seconds), or trim the voice.

Only the Clip's maker can change its world. Pictures of the old world and the Clip's thumbnail go; your own pictures and texts stay. A released Clip keeps its world. To be released, a Clip needs music or the chapter's voice.

### The timeline

The bar above the timeline adds **Text**, an **Image**, a **Video**, a **World** camera move or a **Shape**. Move and stretch each element to place it in time.

The **Music** and **Voice** tracks each have their own **Level** and mute. Drag the music to choose which part of the Audio plays; its fade in and fade out are set on the music track.

The **Subtitles** have their own track. With **Link to voice** on, they stay in time with the voice when you move or trim it.

### Scene and elements

Under **Scene**, the **Clip** tab holds the Clip's name, its aspect ratio and its theme **Preset** (or your own colors). The **Text** tab sets the text style: size, font, alignment and background. The **World** tab sets the camera moves: a preset such as **Calm orbit**, **Drift** or **Arrival**, or **Custom**, and how many moves the Clip has (**Sparse**, **Balanced** or **Dense**). Text animates by phrases, words or both.

Select any element to change it in the inspector. Scene settings are the defaults, and each element can set its own.

### Ask Orchidea

With a Bloom plan or above, the flower in Clip Studio's header opens [Orchidea](/docs/plantasia-space/orchidea), the assistant, beside the canvas. Ask in plain words and it makes the change in your Clip:

- The look: theme, font, text size and alignment, and how often the camera moves
- Elements and the timeline: add or remove text, images and camera moves, change their timing and animation
- The world and its chapter: choose another chapter, turn its voice, subtitles or QR on or off, add its pictures, and move the Clip to another world
- The sound: find music, set each track's level, mute a track
- Pictures: it places pictures you uploaded to this world, from the shared library or from the old library's plates, or makes a new square picture with AI from a prompt
- Picture edits: it changes one of those pictures with AI from a prompt ("make it night", "remove the background and leave only the flower"). The edit is a new picture and the original stays. It can also cut out the subject on a transparent background
- Texts written with AI, from a prompt

Texts, pictures and picture edits made with AI cost credits, depending on the model, and Orchidea asks before each one. Every picture is checked, both what you ask for and what is made: one that isn't allowed on Plantasia Space isn't made or kept, and its credits come back.

Each request is one step in Clip Studio's undo. To let Orchidea write texts and make pictures without asking, turn off **Ask before using credits** in its **⋯** menu; it asks again in every new conversation. Orchidea always asks before anything that affects other people.

### Export a video {#export}

**Export**, in the header, records the Clip as a video. It is optional: without it, the Clip is released as an animation.

Choose the shape of the video:

- **Landscape**: YouTube / web
- **Square**: Social feed
- **Vertical**: Reels / Shorts
- **Portrait**: Feed post

Select **Capture video** to record it. A capture window opens: accept the share prompt there, then keep both windows open and unchanged until the recording finishes. The recording then waits for you in **Release**. If you go back to change the Clip, Clip Studio asks before it discards the recording.

Capturing works in desktop Chrome, Edge and Firefox. In Safari and on a phone there is no **Export**: the Clip is released without a video.

## 3. Release {#release}

<ModulePicture
  src="https://herbarium.plantasia.space/docs/en/media/worlds/studio/release-bar.jpg"
  alt="The bar at the bottom of the Release step: Back, Thumbnail and Release Clip."
  wide
  dots={[[3, 81.9, 58]]}
/>

Look over your Clip before you release it. The bar at the bottom has:

- **Thumbnail**: capture a frame or upload an image. A Clip needs one to be released
- **Release Clip**, to publish it

In Safari and on a phone the bar also has **Draft**, to keep the Clip and come back later. With a recording, the bar also has **Download**, and a switch between the **Animation** and the **Recording**.

A Clip is never more visible than its world: if the world is private, the Clip stays private too.

## Who can work on a Clip {#who-can-work-on-a-clip}

A Clip follows the roles of its Entangled World (see [Sharing](/docs/plantasia-space/sharing#individual-xplorer-permissions)), and you always keep full control of the Clips you make:

<RoleGrid id="clip-roles" />

A Clip's Studio link asks you to sign in first if you're signed out, and shows a page saying so if the Clip isn't yours to edit.

Whoever works on a Clip, it stays its maker's: it's released under their name, and its Audio must be one they are allowed to use. Credits for pictures and texts made with AI come from whoever asks for them.

## Manage your Clips

<ModulePicture
  src="https://herbarium.plantasia.space/docs/en/media/worlds/studio/clip-menu.jpg"
  alt="A Clip in the feed with its More options menu open: Share, Edit, Archive and Delete, and the download button on the left."
  wide
/>

From **My Clips** or the Clip's page, you can:

- **Download** the video as **Original** or **Compressed (MP4)**. Only for Clips with a recording, and for two weeks after the capture. After that the animation stays, and you can capture it again whenever you like.
- **Archive** a Clip: it is hidden from feeds and profiles and kept private to you. Archived Clips can't be edited and don't count toward your plan limits. You can restore them at any time.
- **Delete** a Clip permanently: its files are removed and direct links stop working. This can't be undone.

Every Clip takes the licence of its Entangled World. If it uses someone else's non-commercial Audio,
the Clip is non-commercial too. Its credits name you, the World and its author, and the Audio and its
authors, each with their licence. See [Licences](/docs/plantasia-space/sharing#licences).
