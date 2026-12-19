---
title: Patching
weight: 2
description: Give each fixture a channel number and say where it listens, using the built-in types, the Open Fixture Library, GDTF files or a fixture type you make yourself.
---

Patching tells the console which fixtures you have. Each fixture gets a channel number, which is the number you work with from then on, a type that says what it can do, and the place it listens. All of this is in the **Patch** tab (Cmd-2).

## Channels, universes and addresses

A **channel** is the designer's number for a fixture. You select channel 11 and set it, whatever its DMX address is.

A fixture listens in one of four ways, as the mode of its type says:

| Listens on | You give it |
|---|---|
| DMX | A universe and a start address (1 to 512) |
| OSC | A host and a port |
| MIDI | A MIDI output and a channel (1 to 16) |
| Philips Hue | A light on a paired bridge. See [Philips Hue]({{< relref "/docs/lighting/hue" >}}) |

Universes count from 1, as on desks. Universe 1 is Art-Net universe 0 and sACN universe 1.

## Add fixtures

{{% steps %}}

### Find the type

In the Patch tab, type part of the fixture's name in **Search fixtures**. The list shows every type whose name has all the words you typed. The console's own types come first, then the ones made or imported on this computer, then the Open Fixture Library's. Click one to choose it.

### Pick a mode

If the type has several modes, pick the one your fixture is set to. A DMX mode shows how many DMX channels each fixture takes.

### Say how many and where

| Field | Meaning | Starts at |
|---|---|---|
| How many | The number of fixtures to add, 1 to 512 | 1 |
| From channel | The first fixture's channel number | The first channel after every one patched |
| Universe | DMX fixtures: the universe | 1 |
| Address | DMX fixtures: the first fixture's start address | The first free address after everything patched in that universe |
| Host, Port | OSC fixtures: where to send | `127.0.0.1`, `9000` |
| MIDI output, Channel | MIDI fixtures: the output, by name, and the MIDI channel | The first output found, channel 1 |

### Add

Click **Add**. Fixtures are numbered and addressed one after another: the second takes the next channel and the address straight after the first, and so on. Several OSC or MIDI fixtures added at once all go to the same place.

{{% /steps %}}

New fixtures are named after their type and numbered: "Dimmer 1", "Wash 1" for the built-in LEDs, "Spot 1" for the built-in moving head.

The console refuses an addition that does not fit, and says why in the status bar: the fixtures would run past address 512, or one of the channels is already patched.

## Change the patch

The patch table lists every fixture with its channel, name, type and where it listens.

| To | Do this |
|---|---|
| Rename a fixture | Click its name and type over it |
| Move a DMX fixture | Click its universe or address and type over it |
| Move an OSC fixture | Type over its host or port |
| Move a MIDI fixture | Click its output to move to the next MIDI output, or type over its channel |
| Move a Hue fixture to another light | Click its light. It moves to the next light of its kind that is not patched |
| Change a fixture's type | Click its type. See [Edit a type](#edit-a-type) |
| Remove a fixture | Click the X at the end of its row |

Fixtures whose DMX addresses overlap another's are flagged with **Overlaps**.

{{< callout type="warning" >}}
Removing a fixture also removes what every cue holds for its channel. There is no undo.
{{< /callout >}}

## The fixture library

| Types | From |
|---|---|
| Dimmer, RGB LED, RGB LED with dimmer, RGBW LED, Moving head, Airsplice Player, Philips Hue light | Built in |
| 656 fixtures from 138 manufacturers | The [Open Fixture Library](https://open-fixture-library.org) (MIT licence), shipped with the console |
| GDTF files | **Import GDTF** |
| Your own | **New type** |

### Built-in types

| Type | Mode | Controls, by DMX channel from the address |
|---|---|---|
| Dimmer | 1 channel | 1 Intensity |
| RGB LED | 3 channels | 1 Red, 2 Green, 3 Blue |
| RGB LED with dimmer | 4 channels | 1 Intensity, 2 Red, 3 Green, 4 Blue |
| RGBW LED | 4 channels | 1 Red, 2 Green, 3 Blue, 4 White |
| Moving head | 8 channels | 1 and 2 Pan (16 bit), 3 and 4 Tilt (16 bit), 5 Intensity, 6 Red, 7 Green, 8 Blue |
| Airsplice Player | 4 channels | 1 Clip, 2 Control, 3 Intensity, 4 Volume |
| Philips Hue light | Color, White ambiance or White | Set by the light. See [Philips Hue]({{< relref "/docs/lighting/hue" >}}) |

An RGB or RGBW LED with no dimmer of its own still gets an Intensity. It scales the fixture's colors, so the fixture has a fader like any other.

### Airsplice Player as a fixture

The Airsplice Player type matches the player's DMX personality. Before patching it, open the player's DMX settings and switch on Control, Intensity and Volume, with a one-channel clip select.

Its Control channel has named ranges, which the programmer shows as buttons:

| Range | DMX value |
|---|---|
| Playlist | 0 to 9 |
| Once, hold | 10 to 49 |
| Loop | 50 to 89 |
| Once, black | 90 to 129 |
| Pause | 130 to 169 |
| Stop | 170 to 209 |

Volume is full when nothing has set it. Setting the player up to listen is covered under [Show control]({{< relref "/docs/lighting/show-control" >}}).

### Open Fixture Library types

The library that ships with the console was converted from the Open Fixture Library. Each mode is a DMX mode. Fine channels are joined to their coarse channel, pixel fixtures have a control for every pixel and pixel group, and each capability of a channel becomes a named range. A channel that switches meaning with another takes its default meaning.

### Import GDTF

GDTF is the format manufacturers publish fixture descriptions in. Click **Import GDTF** and choose one or more `.gdtf` files. Each becomes a type in the library, kept on this computer, and the last one imported is chosen ready to add.

What the import does:

- Each DMX channel becomes a control. Virtual channels, which have no address, are left out.
- A channel on a part the fixture repeats, such as each pixel of a bar, is repeated for each one.
- Channel functions and their channel sets become named ranges.
- Only a mode's first DMX address is read. A fixture that takes a second address (multi-break) loses those channels, and the status bar says how many were left out.

## Make your own type

For a fixture no library has, click **New type**. The fixture editor opens in place of the patch. A type has a manufacturer, a model, and one or more modes. Each mode speaks one protocol and lists its controls.

| Protocol | A control is |
|---|---|
| DMX | A channel from the fixture's address, 8, 16 or 24 bit (coarse first) |
| OSC | An address, sent a float from a minimum (level 0) to a maximum (level 1) |
| MIDI | A control change, note, program change or pitch bend, on the fixture's MIDI channel |

Each control has:

| Field | Meaning |
|---|---|
| Name | What the programmer calls it. Names are unique within a mode |
| What it does | Intensity, Red, Pan, Gobo and so on, chosen from a list. This is how one Intensity fader finds every fixture's dimmer |
| DMX: channel and size | The first channel, counted from the fixture's address (1 is the address itself), and 8, 16 or 24 bit |
| OSC: address, minimum, maximum | The address, starting with `/`, and the floats sent at level 0 and level 1 |
| MIDI: kind and number | CC or Note with a number 0 to 127, or Program, or Pitch |
| Default | Its value when nothing has set it, in the control's own steps (0 to 255 for an 8-bit channel) |
| Ranges | Named parts of its travel, such as "Strobe slow to fast", each with a from, a to and a label |

How MIDI controls send a level:

| Kind | Sends |
|---|---|
| CC | Control change with a value 0 to 127 |
| Note | Note on, with the level as its velocity. Level 0 sends note off |
| Program | Program change to the level, 0 to 127 |
| Pitch | Pitch bend, 0 to 16383 |

The choices for what a control does are: Intensity, Red, Green, Blue, White, Warm white, Amber, Lime, UV, Cyan, Magenta, Yellow, Color temperature, Hue, Saturation, Color wheel, Color macro, Pan, Tilt, Pan/tilt speed, Zoom, Focus, Iris, Gobo, Gobo rotation, Prism, Prism rotation, Frost, Shutter, Speed, Effect, Effect speed, Fog, Maintenance, Clip, Control, Volume and Other.

Use the plus button beside the modes to add a mode, **Remove mode** to take one away, **Add control** and **Add range** to add those, and the X on a row to remove it. Changing a mode's protocol keeps its controls' names and what they do, and gives each a new address in that protocol, with defaults and ranges cleared.

**Save** keeps the type and chooses it, ready to add. **Cancel** closes the editor without saving. The console will not save a type that cannot work, and says why: a control with no name, two controls with the same name, a DMX channel used twice, a default or range outside the control's steps, and so on.

## Edit a type

Choose a type in the library and click **Edit**, or click a fixture's type in the patch table.

- A type made or imported here is edited in place. It also has a delete button. A show that uses a deleted type keeps its own copy.
- The console's own types and the Open Fixture Library's are edited as a copy (**Edit a copy**). When you start from a fixture in the patch, the fixtures of that type move onto the copy when you save.
- A Philips Hue light's controls are fixed by the light, so that type cannot be edited.

When a type with patched fixtures is saved, cues keep their values. If you renamed a control, cues follow it to the new name. A fixture keeps its mode if the type still has it, and otherwise takes the type's first mode.

## Where types are kept

Types you make or import are kept on this computer, one file each, in a `fixtures` folder inside the configuration folder (see [Show files]({{< relref "/docs/lighting/show-files" >}})). A show also carries a copy of every type its patch uses, so it opens on a computer that does not have them.
