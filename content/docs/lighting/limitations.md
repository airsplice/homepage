---
title: Limitations and troubleshooting
weight: 11
description: What Airsplice Lighting does not do yet, what has not been tested on real hardware, and how to read the messages when something is not working.
---

This page lists what the console does not do yet, what has only been tested against stand-ins, and where to look when something does not behave.

## Known limitations

### Cues and editing

- One cue list, with one fade time per cue. There are no split up and down times.
- No undo.
- Channels are selected with the mouse. There is no command line yet.
- Typed fields add and delete at the end only. There is no cursor movement.

### MIDI

- MIDI Show Control out is macOS only for now.
- MIDI fixtures work on macOS, Linux (ALSA) and Windows.
- MIDI fixtures have been tested against virtual MIDI ports, not real hardware.

### USB DMX

- A USB interface sends one universe.
- USB DMX interfaces have been tested against pseudo terminals, not real hardware.
- An Open DMX cable's break timing comes from the operating system, so a busy computer can make fixtures flicker, as in other software.

### GDTF

- Only a mode's first DMX address is read. A fixture that takes a second address (multi-break) loses those channels, and the console says so when you import it.

### Philips Hue

- Tested against a stand-in bridge on the same computer, not real hardware. The encrypted stream has also been tested against OpenSSL.
- Smart plugs are not supported.
- A gradient light is one color along its length.
- Bridges are not searched for. You type the bridge's address.
- Quitting leaves a streamed area as it was lit until the bridge gives the stream up, about ten seconds later.

### Windows

- Art-Net, OSC and saving are tested on Windows 11 by the project's system test. Building on Windows itself has not been tried: the builds tested were made on Linux.
- Serial ports and MIDI out on Windows have been type-checked, not run.

## Where to look first

The **status bar** at the bottom of the window is the first place to look. From left to right it shows:

- where DMX is going and which universes are sent, or the reason it is not going out
- where cues' OSC goes
- an OSC destination, MIDI output or Hue bridge that a fixture cannot reach, with the reason
- the MIDI Show Control device, or why MSC is not available
- the last message: what a cue sent, what was patched or saved, or what was refused

A field whose typed value was refused is marked, and the status bar says what the field takes.

## Troubleshooting

### No light on stage

| Check | Why |
|---|---|
| Blackout is off and the Master is up | Both act on every intensity |
| The status bar shows the protocol and universe you expect | Console universe 1 is Art-Net universe 0 and sACN universe 1 |
| **Send to** is empty, or holds the node's address | An address sends to that one node only |
| The fixture's address and mode match the fixture | The mode sets how many channels it takes and what each does |
| No fixture is flagged **Overlaps** in the patch | Two fixtures on the same addresses fight over them |
| The fixture's intensity is up | With nothing set, a fixture is dark with its colors full |

### A level will not change with GO

A value shown in red was set by hand, and stays on stage over the cues. Press Cmd-Backspace to clear what you set by hand.

### Record or Update is refused

| Message | Meaning |
|---|---|
| No cue number left between two cues | There is no room for another point cue there. Renumber the cues, or record elsewhere |
| No cue to update | No cue is open or active. Go to a cue or click one first |
| Nothing to update | Nothing is set by hand |
| Editing a cue blind: changes are already in it | Blind edits go straight into the cue |

### Fixtures cannot be added

| Message | Meaning |
|---|---|
| Does not fit in the universe (512) | The fixtures would run past address 512. Use a lower address or another universe |
| A channel is already patched | Choose a higher **From channel** |
| That light is another channel already | Each Hue light is patched once |

### A USB interface is not sending

- Choose the interface under **Interface** on the DMX tab of Settings. Click the refresh button after plugging it in.
- Check the protocol: **USB Pro** for an Enttec DMX USB Pro or a compatible interface, **Open DMX** for an FTDI Open DMX cable.
- If another program has the port open, close it. The console tries the port again every two seconds.

### A cue's OSC or MSC does not arrive

- The status bar shows what the cue sent, or the error.
- For OSC, check the host and port on the Show control tab of Settings. Airsplice Player listens on port 8000 once Listen for OSC is on.
- BACK sends no OSC or MSC.
- MIDI Show Control out needs macOS for now. On macOS, point the receiver at the MIDI input named "Airsplice Lighting", and check the Device ID and Format.

### Philips Hue lights do not follow

- Look at the bridge's line on the Philips Hue tab of Settings. It gives the reason when the bridge, or a light on it, is not reached.
- Quick changes arriving one light after another are how the Standard connection behaves. Use an entertainment area for snaps and quick fades.
- The message table under [Philips Hue]({{< relref "/docs/lighting/hue" >}}) says what to do for each reason.

### A show will not open

| Message | Meaning |
|---|---|
| The file has no lighting show in it | It is an `.airsplice` file from another Airsplice tool with no `lighting` section yet |
| The section is from a newer version | Update the console. A newer show is refused rather than misread |

### The console starts with lights on

With **Bring back the stage as you left it** on, the console restores the cue you were in, levels set by hand, the Master and Blackout at launch. Switch it off on the Startup tab of [Settings]({{< relref "/docs/lighting/settings" >}}) to start dark.

## Logs

Started from a terminal, the console prints warnings there, for example when one of its own files could not be read or written. The `RUST_LOG` environment variable sets how much is logged:

```sh
RUST_LOG=debug cargo run --release
```

## The code

The repository is at <https://github.com/airsplice/lighting>. See [Building and contributing]({{< relref "/docs/lighting/contributing" >}}).
