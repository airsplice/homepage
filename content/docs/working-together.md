---
title: Working together
weight: 60
description: Lighting cues that play clips and take graphics, pictures from one tool to another, and using the tools with OBS.
---

The tools reach each other the same way they reach everything else in the rack: OSC, MIDI Show Control and DMX for control, and OMT, Syphon and Spout for pictures. Nothing here is private to Airsplice, so each link also works with other software.

## What connects to what

| From | To | Carries | Over |
|---|---|---|---|
| Lighting | Player | play a clip, stop, picture level, volume | OSC, MIDI Show Control, or DMX (Art-Net or sACN) |
| Lighting | Graphics | take, cue and take out graphics | OSC or MIDI Show Control |
| Player | Display | picture, and sound over OMT | OMT, Syphon or Spout |
| Graphics | Display | picture with transparency | OMT, Syphon or Spout |

## One GO for lights, video and graphics

A lighting cue can send OSC messages and a MIDI Show Control command when it goes. Click a cue in Lighting to edit them.

| Cue field | What it sends | Example |
|---|---|---|
| OSC | messages sent when the cue goes; several separated by `;` | `/airsplice/clip/2` |
| MSC | a MIDI Show Control command sent when the cue goes | `GO 2` |

Where they go is set in Lighting's Settings, under Show control. The defaults reach a Player on the same computer.

### Playing clips in Player

Switch on the way in that you want in Player, under Settings > Remote. It is off until you do.

{{< tabs >}}
{{< tab name="OSC" >}}
In Player, switch on **Listen for OSC** (port 8000). Give a lighting cue an OSC message:

| Address | Argument | Does |
|---|---|---|
| `/airsplice/clip/<n>` | none | plays clip n |
| `/airsplice/clip` | n | plays clip n |
| `/airsplice/play`, `/airsplice/pause`, `/airsplice/stop` | none | play (resume), pause, stop (black) |
| `/airsplice/next`, `/airsplice/previous` | none | the next or previous clip |
| `/airsplice/intensity`, `/airsplice/volume` | 0 to 1 | picture level (0 is black), volume |
| `/airsplice/mode` | `playlist`, `hold`, `loop` or `black` | how clips end |

Lighting's demo show does this already: its cues play clips 1 and 2, then stop.
{{< /tab >}}
{{< tab name="MIDI Show Control" >}}
In Player, switch on **Listen for MIDI Show Control**. Give a lighting cue an MSC command such as `GO 2`.
{{< /tab >}}
{{< tab name="DMX" >}}
In Player, switch on **Listen for DMX** (Art-Net, universe 0, address 1) with Control, Intensity and Volume on.

In Lighting, patch an **Airsplice Player** fixture at universe 1, address 1. Its Clip and Control then come from cues, and fade with them like any other fixture. The demo rig starts at address 101, clear of it.
{{< /tab >}}
{{< /tabs >}}

See [Player]({{< relref "/docs/player" >}}) for everything its remote control takes.

### Taking graphics in Graphics

Remote control in Graphics is off until switched on in its Settings. Entries are numbered by their place in the rundown, from 1. Graphics listens for OSC on port 8100.

| Command | OSC | MIDI Show Control |
|---|---|---|
| Take entry n | `/airsplice/graphics/take/<n>` | `GO n` |
| Cue entry n | `/airsplice/graphics/cue/<n>` | `LOAD n` |
| Take the cued entry | `/airsplice/graphics/next` | `GO` with no cue |
| Out on layer n | `/airsplice/graphics/out/<n>` | |
| All out | `/airsplice/graphics/out` | `STOP` |

{{< callout type="info" >}}
Player listens on port 8000 and Graphics on 8100. Lighting sends each cue's OSC to one host and port, so point it at the tool the cues are for.
{{< /callout >}}

See [Graphics]({{< relref "/docs/graphics" >}}) for the full list, including setting a field and MIDI notes.

## Pictures from one tool to another

Player and Graphics share what they show. Display, or any other receiver, picks it up.

| Way | Reaches | Carries |
|---|---|---|
| OMT | receivers on the network ([Open Media Transport](https://openmediatransport.org)) | picture, sound from Player, transparency |
| Syphon | apps on the same Mac | picture, transparency |
| Spout | apps on the same Windows PC | picture, transparency |

OMT at 1080p wants a wired network.

In Display, the sender appears in the sources list. Give it to a monitor and it is full screen there. See [Display]({{< relref "/docs/display" >}}).

## With OBS and other software

The same outputs feed OBS, so Player and Graphics can sit beside the tools you already use.

| In OBS | Add |
|---|---|
| On a Mac, from the same computer | a Syphon Client source, and pick Airsplice Player or Airsplice Graphics |
| On Windows, from the same computer | a Spout source, from the [obs-spout2-plugin](https://github.com/Off-World-Live/obs-spout2-plugin) |
| From another computer | an OMT source, from the [OMT plugin for OBS](https://github.com/openmediatransport/omtplugin) |

Graphics go out with their transparency, so a lower third sits over a camera in OBS without a chroma key. For switchers that key from two inputs, Graphics can also send a fill and key pair.

Going the other way, anything that sends OSC or MIDI can drive Player and Graphics: a control surface, a button box, or another show controller. The address tables above are all it needs.

{{< callout type="warning" >}}
The senders follow each protocol and are tested against Airsplice's own receivers. They have not yet been checked by eye against every other app, OBS included. Try your setup before a show depends on it.
{{< /callout >}}

## One file

All four tools save to the same `.airsplice` file, each under its own key, and keep the others' parts when they save. See [The .airsplice file]({{< relref "/docs/airsplice-file" >}}).
