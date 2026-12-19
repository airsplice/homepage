---
title: Lighting
weight: 40
description: Airsplice Lighting is a cue-based lighting console that sends DMX over Art-Net, sACN or USB, drives Philips Hue lights, and sends OSC and MIDI Show Control from cues.
---

Airsplice Lighting is a lighting console that works the way theatre consoles do: you give each fixture a channel number, set levels by hand, record them as cues, and press GO to play the cues in order. It is meant to be easy to start with, and to behave as a desk does once you know one.

It sends DMX over Art-Net, sACN or a USB interface, drives fixtures that take OSC or MIDI, drives Philips Hue lights through their bridge, and sends OSC and MIDI Show Control when a cue goes.

## The window

The title bar has the show's name with a **Save** button, the **Live** and **Patch** tabs, and the settings button. Below it:

| Region | Where | What it is for |
|---|---|---|
| Cue list | Left | The cues in order, and the editor for the cue you click |
| Live or Patch | Middle | The channels as tiles, or the fixtures and the fixture library |
| Programmer | Right | The values of the selected channels, and Record, Update and Clear |
| Playback bar | Bottom | GO, Back, the active and next cues, Release, the Master and Blackout |
| Status bar | Very bottom | Where the output is going, and the last message or error |

There are two views, picked in the title bar or with Cmd-1 and Cmd-2:

- **Live** shows every channel as a tile with its intensity. This is where you select channels, set levels and run the show.
- **Patch** is where you tell the console which fixtures you have and where they listen.

## Ideas to know first

| Word | Meaning |
|---|---|
| Channel | The number you work with. Channel 11 is "Wash 1" wherever it is addressed |
| Patch | The list of fixtures: each one's channel, its type, and where it listens |
| Programmer | What you have set by hand. It sits on stage over the cues until you record or clear it |
| Cue | A stored look, with a number, a fade time and optionally a label |
| Tracking | A cue holds only what it changes. Everything else carries on from the cues before it |
| GO and BACK | GO fades to the next cue. BACK returns to the cue before |

## A first session with the demo show

You do not need any lights connected to try the console.

{{% steps %}}

### Start the console

Build and start it as described under [Install and run]({{< relref "/docs/lighting/install" >}}).

### Open the demo show

On an empty show the Live view offers **Open the demo show**. It is also in the File menu as Open the Demo Show. The demo is a small rig on universe 1 with three cues.

| Channels | Fixtures | Addresses |
|---|---|---|
| 1 to 6 | Six dimmers: Front L, Front C, Front R, Back L, Back C, Back R | 101 to 106 |
| 11 to 14 | Four RGBW washes | From 121 |
| 21 and 22 | Two moving heads | From 141 |

| Cue | Label | Fade | Sends over OSC |
|---|---|---|---|
| 1 | Warm open | 3 seconds | `/airsplice/clip/1` |
| 2 | Night | 5 seconds | `/airsplice/clip/2` |
| 3 | Blackout | 3 seconds | `/airsplice/stop` |

### Play the cues

Press Space for GO. The tiles fade to cue 1, and the playback bar shows the active and next cues. Press Space again for cue 2 and cue 3. Shift-Space is BACK.

### Set something by hand

Click the tile for channel 1, then type `5` `0` and Enter. Channel 1 goes to 50% and its value turns red, which means it was set by hand. Shift-click more tiles to add them, and press F for full or O for out.

### Record a cue

Press Cmd-R, or click **Record** in the programmer. What you set becomes a new cue after the active one.

### Save the show

Press Cmd-S and choose where to keep the `.airsplice` file.

{{% /steps %}}

When you are ready for your own rig, choose File > New Show and start with [Patching]({{< relref "/docs/lighting/patching" >}}).

## In this section

| Page | Covers |
|---|---|
| [Install and run]({{< relref "/docs/lighting/install" >}}) | Building from source on each platform and starting the console |
| [Patching]({{< relref "/docs/lighting/patching" >}}) | Channels, universes and addresses, the fixture library, GDTF import and making your own fixture type |
| [Setting levels]({{< relref "/docs/lighting/programmer" >}}) | Selecting channels and the programmer: intensity, color, position, clearing |
| [Cues and playback]({{< relref "/docs/lighting/cues" >}}) | Record, Update, tracking, blind editing, fades, GO, BACK, follow, the Master and Blackout |
| [DMX output]({{< relref "/docs/lighting/dmx-output" >}}) | Art-Net, sACN and USB DMX interfaces |
| [Philips Hue]({{< relref "/docs/lighting/hue" >}}) | Pairing a bridge, patching its lights, Standard and Entertainment connections |
| [Show control]({{< relref "/docs/lighting/show-control" >}}) | Cues that send OSC and MIDI Show Control, and driving Airsplice Player |
| [Settings]({{< relref "/docs/lighting/settings" >}}) | Every setting, tab by tab |
| [Keyboard shortcuts]({{< relref "/docs/lighting/keyboard-shortcuts" >}}) | All the keys |
| [Show files]({{< relref "/docs/lighting/show-files" >}}) | The `.airsplice` file, its `lighting` section, and the other files the console keeps |
| [Limitations and troubleshooting]({{< relref "/docs/lighting/limitations" >}}) | What it does not do yet, and what the messages mean |
| [Building and contributing]({{< relref "/docs/lighting/contributing" >}}) | Checks to run, packaging, and where the code is described |

Lighting is one of the Airsplice tools. They share one show file, described under [The .airsplice file]({{< relref "/docs/airsplice-file" >}}), and how they fit together is under [Working together]({{< relref "/docs/working-together" >}}).

Airsplice Lighting is open source under the Apache 2.0 licence. The code is at <https://github.com/airsplice/lighting>.
