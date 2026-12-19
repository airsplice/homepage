---
title: Show control
weight: 7
description: Have cues send OSC messages and MIDI Show Control commands, and drive Airsplice Player over OSC, MSC or DMX.
---

A cue can do more than change the lights. When it goes, it can send OSC messages and a MIDI Show Control (MSC) command, so one GO moves the lights and starts a clip or triggers another system.

## When a cue sends

Open a cue in the cue editor and fill in its **OSC** or **MSC** field. See [Cues and playback]({{< relref "/docs/lighting/cues" >}}) for the editor.

| How the cue is played | OSC and MSC sent |
|---|---|
| GO | Yes |
| Go to, or a double-click on the cue | Yes |
| A follow from the cue before | Yes |
| BACK | No |

The status bar shows what a cue sent, or what went wrong. Text that is not valid OSC or MSC is refused when you type it, with the reason in the status bar.

## OSC from a cue

Write an address, then any arguments, separated by spaces. Separate several messages with `;`.

```text
/airsplice/clip/2
/mixer/scene 3; /video/level 0.5 "fade in"
```

| You write | Sent as |
|---|---|
| A whole number, such as `3` | An int |
| Another number, such as `0.5` | A float |
| Anything else, such as `go` | A string |
| Text in double quotes, such as `"fade in"` | A string. Use quotes when it contains spaces |

An address starts with `/` and cannot contain `#`, `*`, `?`, `,`, `[`, `]`, `{` or `}`.

Messages go to the host and port set in Settings, on the **Show control** tab. The default is `127.0.0.1`, port `8000`, which reaches Airsplice Player on the same computer.

## MIDI Show Control from a cue

Write a command, and for most commands a cue number and optionally a cue list.

```text
GO 2
GO 3.5 1
ALL_OFF
FIRE 12
```

| Command | Takes |
|---|---|
| `GO` | Optionally a cue number, then optionally a cue list |
| `STOP` | Optionally a cue number, then optionally a cue list |
| `RESUME` | Optionally a cue number, then optionally a cue list |
| `LOAD` | A cue number, then optionally a cue list |
| `GO_OFF` | Optionally a cue number, then optionally a cue list |
| `ALL_OFF` | Nothing |
| `RESET` | Nothing |
| `FIRE` | A macro number, 0 to 127 |

Commands can be typed in capitals or small letters, and `ALL OFF` and `GO OFF` also work as two words. Cue numbers and cue lists are digits, with at most one decimal point.

Two settings on the **Show control** tab say who the command is for:

| Setting | Values | Default |
|---|---|---|
| Device ID | 0 to 111 for one device, or 127 for every device | 127 |
| Format | All types, Lighting or Video | All types, which every receiver answers |

On macOS the console appears to other apps on the computer as a MIDI input named "Airsplice Lighting". Point the receiving software at that input.

{{< callout type="warning" >}}
MIDI Show Control out is macOS only for now. On Linux and Windows the console runs without it.
{{< /callout >}}

## With Airsplice Player

The defaults reach a player on the same computer. There are three ways to drive it.

| Way | In the player | In the console |
|---|---|---|
| OSC | Settings > Remote > Listen for OSC (port 8000) | Give a cue an OSC message such as `/airsplice/clip/2` |
| MSC | Listen for MIDI Show Control | Give a cue an MSC command such as `GO 2` |
| DMX | Listen for DMX (Art-Net, universe 0, address 1) with Control, Intensity and Volume on | Patch an Airsplice Player fixture at universe 1, address 1 |

With OSC, the demo show is a working example: its cues send `/airsplice/clip/1`, `/airsplice/clip/2` and `/airsplice/stop`, which play clips 1 and 2, then stop.

With DMX, the player becomes a fixture. Its Clip and Control then come from cues like any other values, and its Intensity and Volume can be faded. Console universe 1 is Art-Net universe 0, which is why the two numbers differ in the table. The demo rig starts at address 101, clear of the player's address 1. The fixture and its control ranges are described under [Patching]({{< relref "/docs/lighting/patching" >}}).

How the Airsplice tools fit together is covered under [Working together]({{< relref "/docs/working-together" >}}).

## Other software and devices

Anything that listens for OSC over UDP or for MIDI Show Control can be triggered the same way. Set the OSC host and port to where it listens.

For a device you want to control continuously from the programmer and from cues, rather than trigger once, make it a fixture: a fixture type can speak OSC or MIDI, with a control for each thing the device takes. See "Make your own type" under [Patching]({{< relref "/docs/lighting/patching" >}}).
