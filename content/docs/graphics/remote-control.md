---
title: Remote control
weight: 7
description: Play Airsplice Graphics over OSC, MIDI Show Control and MIDI notes, with the full table of addresses and messages.
---

Graphics can be played from show software, a control surface, a lighting desk or a MIDI controller. Remote control is off until it is switched on in Settings (Cmd-,; Ctrl-, on Linux and Windows). Commands are carried out as soon as they arrive.

## Switch it on

| Row in Settings | Sets |
|---|---|
| OSC | a switch, and the UDP Port (8100 unless set, 1 to 65535) |
| MIDI and MSC | one switch for MIDI notes and controllers and for MIDI Show Control; the MSC Device ID (1 unless set); and Any format |

MIDI is heard from every MIDI input the computer has. Inputs plugged in later, or a network MIDI session started later, are picked up within about a second. On macOS and Linux the app appears to other MIDI software as "Airsplice Graphics".

The status bar shows what is listening, such as "OSC 8100" and "MIDI", and adds "receiving" while messages are arriving (it clears after three seconds of quiet). If a listener could not start it shows why, such as "Port 8100 is in use".

## Numbering

Entries are numbered by their place in the rundown, from 1. Playout layers are numbered from 1. A number that is past the end of the rundown does nothing. Moving items in the rundown changes their numbers.

## All commands

| Command | OSC (port 8100) | MIDI Show Control | MIDI notes and controllers |
|---|---|---|---|
| Take entry n | `/airsplice/graphics/take/<n>` or `/take n` | GO n, TIMED GO n | note n on any channel |
| Cue entry n (select it) | `/airsplice/graphics/cue/<n>` or `/cue n` | LOAD n | |
| Take the cued entry | `/airsplice/graphics/next` | GO or TIMED GO with no cue | |
| Out on layer n | `/airsplice/graphics/out/<n>` or `/out n` | | |
| All out | `/airsplice/graphics/out` | STOP or GO OFF with no cue, ALL OFF, RESET | note 0, or controller 120 or 123 |
| Set a field | `/airsplice/graphics/set/<n>/<field>` with the value | | |
| Update entry n on air | `/airsplice/graphics/update/<n>`, or `/update` for the cued entry | | |

A take from a remote behaves as a take from the keyboard: with Advance after take on, the next item is cued. Taking the cued entry does nothing when no entry is cued, as after the last item. See [The rundown and playout]({{< relref "/docs/graphics/playout" >}}).

## OSC

OSC is heard over UDP on port 8100 unless another port is set. The port is not the player's 8000, so both can run on one computer. Every address starts with `/airsplice/graphics`.

| Address | Arguments | Does |
|---|---|---|
| `/airsplice/graphics/take/<n>` | none, or a press | takes rundown entry n to air |
| `/airsplice/graphics/take` | n | the same, the entry as an argument |
| `/airsplice/graphics/cue/<n>` | none, or a press | cues entry n, without taking it |
| `/airsplice/graphics/cue` | n | the same, the entry as an argument |
| `/airsplice/graphics/next` | none, or a press | takes the cued entry |
| `/airsplice/graphics/out` | none, or true | takes everything out |
| `/airsplice/graphics/out/<n>` | none, or a press | takes out playout layer n |
| `/airsplice/graphics/out` | n | the same, the layer as an argument |
| `/airsplice/graphics/set/<n>/<field>` | one value: a string, an int or a float | sets that field of entry n |
| `/airsplice/graphics/update/<n>` | none, or a press | puts entry n's field values into its graphic on air, in place |
| `/airsplice/graphics/update` | none, or a press | the same for the cued entry |

### Buttons

Control surfaces send 1 when a button is pressed and 0 when it is released. The 0 (or false) is ignored where no argument is needed, so a button fires once.

{{< callout type="warning" >}}
`/airsplice/graphics/out` with a number takes out that layer. A button that sends 1 to `/out` takes out layer 1. To take everything out, send `/out` with no argument, or with true.
{{< /callout >}}

### Numbers

Entry and layer numbers are whole numbers from 1. As an argument, `3` and `3.0` work; `3.5`, `0`, a string and true or false do not. In an address, only digits work: `/take/3`, not `/take/3.0`.

### Setting fields

`/set/<n>/<field>` takes exactly one value and sets it as text. The field is named as the template names it.

| Sent | Sets |
|---|---|
| a string | the string; an empty string clears the field |
| an int | the number as text |
| a float | the number as text, without trailing zeros where whole: `2.0` sets `2`, `2.5` sets `2.5` |

A set field shows in Preview and at the next take. For an entry that is on air, it shows on air once the entry is updated, with `/update/<n>`. To change a lower third while it is live, send `/set` for each field and then `/update`.

### Bundles

Bundles run at once, in order. Their time tags are not waited for.

Anything else, or anything malformed, is ignored.

### Examples

```text
/airsplice/graphics/take/3                    take entry 3
/airsplice/graphics/cue 5                     cue entry 5
/airsplice/graphics/next                      take the cued entry
/airsplice/graphics/out/2                     take out layer 2
/airsplice/graphics/out                       take everything out
/airsplice/graphics/set/3/Name "Ada Lovelace" set entry 3's Name
/airsplice/graphics/update/3                  put entry 3's values on air
```

## MIDI Show Control

MIDI Show Control (MSC) messages come from a lighting desk or show controller as MIDI SysEx.

| Command | Does |
|---|---|
| GO, with a cue number | takes that rundown entry |
| GO, without one | takes the cued entry |
| TIMED GO | as GO; its time is not used |
| LOAD, with a cue number | cues that entry, without taking it |
| STOP or GO OFF, without a cue number | takes everything out |
| ALL OFF, RESET | takes everything out |

- Cue numbers are the entry's place in the rundown, so only whole numbers fire: `3` or `3.0`. Cue `3.5` does nothing.
- STOP and GO OFF with a cue number do nothing, as there is no taking out of one entry over MSC.
- LOAD without a cue number does nothing.
- Cue lists and cue paths are not used. Other commands are ignored.

### Device ID and command format

| Setting | Meaning |
|---|---|
| Device ID | 0 to 111, 1 unless set. Messages for this device ID are answered, and so is the all-call (127), always. |
| Any format | On (the default): every command format is answered (lighting, sound, video and the rest). Off: only video formats (0x30, Video General, to 0x3F) and All-types (0x7F). |

## MIDI notes and controllers

Plain MIDI is answered on any channel.

| Message | Does |
|---|---|
| Note On n (1 to 127), velocity above 0 | takes rundown entry n |
| Note On 0, velocity above 0 | takes everything out |
| Control Change 120 (all sound off) or 123 (all notes off) | takes everything out |

A Note On with velocity 0 is a Note Off, and like Note Off does nothing. Other messages do nothing. Notes reach entries 1 to 127 only.

## With Airsplice Lighting

airsplice-lighting can play graphics from its cues over OSC or MSC. See [Working together]({{< relref "/docs/working-together" >}}).

## Limitations

MIDI input on Windows has been type-checked, not run. On Linux the ALSA sequencer path has not received real MIDI. Only one app can listen for OSC on a port: if another is using it, the status bar says the port is in use.
