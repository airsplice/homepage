---
title: Show files
weight: 10
description: How shows are saved in .airsplice files, every field of the lighting section with an example, and the other files the console keeps on your computer.
---

A show is saved in an `.airsplice` file, under a section named `lighting`. The same file can hold the other Airsplice tools' parts of the show. The console also keeps a few files of its own on your computer, described at the end of this page.

## Saving and opening

The show's name is in the title bar, with a **Save** button beside it. A dot after the show's name means there are changes not yet saved, and the button reads **Saved** when there are none.

| Action | Where |
|---|---|
| New show | Cmd-N, or File > New Show |
| Open a show | Cmd-O, or File > Open Show |
| Open the demo show | File > Open the Demo Show |
| Save | Cmd-S, File > Save, or the Save button |
| Save as | Cmd-Shift-S, or File > Save As |

New and Open ask before replacing a show with unsaved changes. A show that has never been saved is named "Untitled show", and Save asks where to put it. The `.airsplice` extension is added to the name you choose if it is not there.

The show being worked on is also kept between launches, so quitting loses nothing even if you have not saved to a file.

## One file for the whole show

Every Airsplice tool reads and writes `.airsplice` files.

| Section | Holds |
|---|---|
| `player` | Airsplice Player's playlist |
| `graphics` | The Airsplice Graphics project |
| `lighting` | This show |
| `display` | The monitors |

Each tool opens its own section and keeps the others, and any key it does not know, when it saves. So one file carries the whole show and can be opened in every tool. Saving a lighting show over an existing `.airsplice` file changes only its `lighting` section.

The file and each section have a `version`. A section from a newer version is refused rather than misread, and a file without a lighting show in it is not opened. If an existing file cannot be read as an `.airsplice` file, Save leaves it alone rather than lose what is in it.

The file as a whole is described under [The .airsplice file]({{< relref "/docs/airsplice-file" >}}).

## An example

The file is YAML. This is a small show: one moving head, one cue.

```yaml
version: 1
lighting:
  version: 1               # the lighting section's version
  output:
    protocol: artnet       # sacn, usb_pro or open_dmx
    osc_host: 127.0.0.1
    osc_port: 8000
    msc_device: 127
    msc_format: all        # lighting, video or all
  patch:
  - channel: 21
    name: Spot 1
    type: airsplice/moving-head
    mode: 8 channels
    at:
      dmx:
        universe: 1
        address: 141
  cues:
  - number: 2.5
    label: Night
    fade: 5                # seconds
    follow: 2              # seconds after it starts, optional
    moves:                 # only what the cue changes, 0 to 1
      21: {Intensity: 0.8, Pan: 0.35, Tilt: 0.6}
    osc: /airsplice/clip/2
    msc: GO 2
  types:
  - key: airsplice/moving-head
    manufacturer: ''
    model: Moving head
    modes:
    - name: 8 channels
      protocol: dmx
      controls:
      - {name: Pan, attribute: pan, dmx: [1, 2], default: 0}
      - {name: Tilt, attribute: tilt, dmx: [3, 4], default: 0}
      - {name: Intensity, attribute: intensity, dmx: [5], default: 0}
      - {name: Red, attribute: red, dmx: [6], default: 0}
      - {name: Green, attribute: green, dmx: [7], default: 0}
      - {name: Blue, attribute: blue, dmx: [8], default: 0}
```

## The lighting section

| Key | Meaning |
|---|---|
| `version` | The section's version, 1 |
| `output` | Where DMX, OSC and MIDI Show Control go |
| `patch` | The fixtures, by channel |
| `cues` | The cues, in order |
| `types` | The fixture types the patch uses |

The section's `version` changes only when one of its keys changes meaning or shape. Adding an optional key does not change it. A show from a newer version is refused before anything else in it is read. A section without a `version` is version 1.

### `output`

These are the show's settings from the DMX and Show control tabs of [Settings]({{< relref "/docs/lighting/settings" >}}).

| Key | Meaning |
|---|---|
| `protocol` | `artnet`, `sacn`, `usb_pro` (an Enttec DMX USB Pro or an interface speaking its protocol) or `open_dmx` (an FTDI Open DMX cable) |
| `dmx_host` | An IP address, optionally with a port, to send Art-Net or sACN to. Absent to broadcast Art-Net or multicast sACN |
| `usb_port` | The USB interface's serial port |
| `usb_universe` | The universe the USB interface sends. Absent for 1 |
| `osc_host`, `osc_port` | Where cues' OSC goes |
| `msc_device` | 0 to 111, or 127 for every device |
| `msc_format` | `lighting`, `video` or `all` |

### `patch`

A list of fixtures.

| Key | Meaning |
|---|---|
| `channel` | The number the designer works with |
| `name` | The fixture's name |
| `type` | Its type's `key`, among `types` |
| `mode` | The name of one of its type's modes |
| `at` | Where it listens. One of the four forms below |

| `at` | Keys |
|---|---|
| `dmx` | `universe` (from 1, as desks count: Art-Net 0, sACN 1) and `address` (1 to 512) |
| `osc` | `host` and `port` |
| `midi` | `port` (a MIDI output's name) and `channel` (1 to 16) |
| `hue` | `bridge` (a Philips Hue bridge's ID) and `light` (the light's ID on it) |

The Hue bridge's address and key are not in the show.

```yaml
at:
  osc:
    host: 127.0.0.1
    port: 9000
```

### `cues`

A list of cues.

| Key | Meaning |
|---|---|
| `number` | 1, 2.5, 10.25: up to three decimals |
| `label` | Optional |
| `fade` | Seconds to fade into the cue |
| `follow` | Seconds after the cue starts that the next goes by itself. Optional |
| `moves` | By channel, the values the cue changes, 0 to 1, by the name of the fixture's control (`Intensity`, `Red`, `Gobo wheel`) |
| `osc` | OSC messages sent when the cue goes, separated by `;` |
| `msc` | A MIDI Show Control command sent when the cue goes |

A cue holds only what it changes. Every other value carries on from the cues before it. A fixture with colors and no dimmer of its own also has an `Intensity`, which scales its colors.

### `types`

The fixture types the patch uses, written out so the show opens without the library it was made with.

| Key | Meaning |
|---|---|
| `key` | Unique. `airsplice/<name>` for the console's own types, `ofl/<manufacturer>/<fixture>` for the Open Fixture Library's, `gdtf/<file>` for imported ones, `own/<id>` for those made in the console |
| `manufacturer`, `model` | Its name |
| `modes` | Each with a `name`, a `protocol` (`dmx`, `osc`, `midi` or `hue`) and its `controls` |

A control has these keys:

| Key | Meaning |
|---|---|
| `name` | Unique in its mode |
| `attribute` | What it does: `intensity`, `red`, `pan`, `gobo` and so on |
| `dmx`, `osc`, `midi` or `hue` | Its address. One of the four forms below |
| `default` | Its value with nothing set, in the control's own steps (0 to 255 for an 8-bit channel) |
| `ranges` | Optional. Named parts of its travel, each with `from`, `to` (in the control's own steps) and a `label` |

| Address | Meaning |
|---|---|
| `dmx` | Channels from the fixture's address (1 is the address itself), coarse first: one for 8 bit, two for 16, three for 24 |
| `osc` | `path`, and the float sent at level 0 (`min`) and 1 (`max`) |
| `midi` | `{cc: n}`, `{note: n}`, `program` or `pitch`, on the fixture's channel |
| `hue` | The part of a Philips Hue light's state: `brightness`, `red`, `green`, `blue` or `temperature` (a white, warm to cool) |

The values `attribute` can take are `intensity`, `red`, `green`, `blue`, `white`, `warm-white`, `amber`, `lime`, `uv`, `cyan`, `magenta`, `yellow`, `color-temperature`, `hue`, `saturation`, `color-wheel`, `color-macro`, `pan`, `tilt`, `pan-tilt-speed`, `zoom`, `focus`, `iris`, `gobo`, `gobo-rotation`, `prism`, `prism-rotation`, `frost`, `shutter`, `speed`, `effect`, `effect-speed`, `fog`, `maintenance`, `clip`, `media-control`, `volume` and `other`.

A control with named ranges, and controls for OSC and MIDI, look like this:

```yaml
controls:
- name: Control
  attribute: media-control
  dmx: [2]
  default: 0
  ranges:
  - {from: 50, to: 89, label: Loop}
  - {from: 130, to: 169, label: Pause}
- {name: Level, attribute: intensity, osc: {path: /level, min: 0, max: 1}, default: 0}
- {name: Level, attribute: intensity, midi: {cc: 7}, default: 0}
```

The three controls above would each belong to a mode of their own protocol.

## Files the console keeps on your computer

The console keeps its own files in a configuration folder named `airsplice-lighting`. On macOS that is `~/Library/Application Support/airsplice-lighting`. On other platforms it is in the system's usual place for application settings: `~/.config/airsplice-lighting` on Linux, and under `%APPDATA%` on Windows.

| File | Holds |
|---|---|
| `working.json` | The show being worked on, the file it came from, and whether it has unsaved changes. This is what comes back at the next launch |
| `stage.json` | What was on stage: the cue you were in, levels set by hand, the grand master and Blackout, and whether to bring them back at launch |
| `hue.json` | The Philips Hue bridges this computer is paired with, their keys, and how each is connected to. Readable by you alone |
| `fixtures/` | The fixture types made or imported here, one file each |

None of these are part of a show. To move a show to another computer, save it to an `.airsplice` file and copy that. Fixture types travel inside the show. Hue bridges must be paired again on the other computer.

See also Startup under [Settings]({{< relref "/docs/lighting/settings" >}}) for `stage.json`, and [Philips Hue]({{< relref "/docs/lighting/hue" >}}) for `hue.json`.
