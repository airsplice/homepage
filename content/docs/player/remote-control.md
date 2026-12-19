---
title: Remote control
weight: 6
description: Control Airsplice Player from show software over OSC, from lighting desks over DMX (Art-Net or sACN), or with MIDI Show Control.
---

Player takes cues from show software over OSC, from lighting desks over DMX (Art-Net or sACN), patched like a media server, and from MIDI Show Control. This page has every address, channel and command.

## How remote control behaves

- **Off until switched on.** OSC, DMX and MIDI Show Control are each switched on in the settings, on the Remote tab, since each opens a network port or the MIDI inputs.
- **Clips are numbered by their place in the playlist, from 1.** Clip 3 is the third entry.
- **A clip played from a remote starts from its beginning** and comes in with its own transition (cut or dissolve), as if picked in the playlist.
- **Autoplay is turned off.** Switching a remote on turns Autoplay off, so each entry stops at its end and waits for the remote. Autoplay can be turned back on, but the next command from a remote turns it off again.
- **A clip number that is not in the playlist does nothing.** The status bar says which number was asked for.
- **Stop means black.** It closes the clip on screen.

The settings say when something is being received, or why a port could not be opened. Play mode and intensity set from a remote show in the status bar.

## Ports

| Protocol | Port | Default |
|---|---|---|
| OSC | UDP, set in the settings | 8000 |
| Art-Net | UDP 6454 | |
| sACN | UDP 5568 | |

## OSC

Switch on "Listen for OSC" on the Remote tab. The player listens on UDP port 8000 unless set otherwise in the Port field beside it.

| Address | Arguments | Does |
|---|---|---|
| `/airsplice/clip/<n>` | none | Plays clip n |
| `/airsplice/clip` | n | Plays clip n |
| `/airsplice/play` | none | Play (resume) |
| `/airsplice/pause` | none | Pause |
| `/airsplice/stop` | none | Stop (black) |
| `/airsplice/next` | none | The next clip |
| `/airsplice/previous` | none | The previous clip |
| `/airsplice/intensity` | 0 to 1 | Picture level (0 is black) |
| `/airsplice/volume` | 0 to 1 | Volume |
| `/airsplice/mode` | `playlist`, `hold`, `loop` or `black` | How clips end, as on the DMX control channel |

Notes:

- Control surfaces send 1 when a button is pressed and 0 when it is released. The 0 is ignored, so a button can send to any address that takes no arguments.
- Clip numbers are whole numbers from 1, sent as an integer or a float.
- Intensity and volume outside 0 to 1 are held to that range.
- Messages in a bundle run at once. Their time tags are not waited for.

The modes for `/airsplice/mode`:

| Mode | At the end of a clip |
|---|---|
| `playlist` | Clips end as the playlist's autoplay and repeat say |
| `hold` | Play once, hold the last frame |
| `loop` | Loop the clip |
| `black` | Play once, then black |

## DMX

DMX comes over Art-Net or sACN. Patch the player like a media server, at a start address in one universe.

{{% steps %}}

### Switch on DMX and pick the protocol

On the Remote tab, switch on "Listen for DMX" and choose Art-Net or sACN.

### Set the universe and start address

Set Universe to the universe the desk sends the player's channels on, and Start address to the player's first channel.

### Choose the channels

Set Clip select to 1 channel or 2 channels, and switch on the Control, Intensity and Volume channels you want. The settings list the resulting patch.

### Patch the desk to match

Patch a fixture on the desk with the same channels in the same order, and set the clip channel to snap (see below).

{{% /steps %}}

Each channel row shows its channel number and the level the desk is sending. Its ? describes its values.

| Setting | Choices | Default |
|---|---|---|
| Protocol | Art-Net, sACN | Art-Net |
| Universe | Art-Net 0 to 32767, sACN 1 to 63999 | 0 |
| Start address | 1 up to the highest that fits every channel in the universe | 1 |
| Clip select | 1 channel, 2 channels | 1 channel |
| Control channel | on, off | on |
| Intensity channel | on, off | off |
| Volume channel | on, off | off |

### Universes

| Protocol | Universes | Notes |
|---|---|---|
| Art-Net | From 0 | Net, sub-net and universe as one number. Many desks count from 1, so their universe 1 is Art-Net 0. |
| sACN | From 1 | Multicast or unicast. The highest priority source is followed, and a backup at a lower priority takes over when it goes quiet. |

### Channels

The channels follow the start address in this order. Clip is always there. The others are there only when switched on in the settings, and the ones after them move up when one is off.

| Channel | Levels |
|---|---|
| Clip | 0 no clip (stop, black); 1 to 255 that clip. With two channels (coarse, then fine), 1 to 65535: clip = coarse × 256 + fine |
| Control | Play mode, pause and stop (below) |
| Intensity | 0 black to 255 full, in the main window and on every output |
| Volume | 0 silent to 255 full |

With every channel on and a 2 channel clip select, the player uses 5 channels. With only a 1 channel clip select, it uses 1.

### The control channel

| Control | Does |
|---|---|
| 0 to 9 | Clips end as the playlist's autoplay and repeat say |
| 10 to 49 | Play once, hold the last frame |
| 50 to 89 | Loop the clip |
| 90 to 129 | Play once, then black |
| 130 to 169 | Pause, holding the frame |
| 170 to 209 | Stop: black |
| 210 to 255 | Reserved (no change) |

Without the control channel, clips end as the playlist says.

### How levels are acted on

{{< callout type="warning" >}}
Set the clip channel to snap in the desk's profile. A new level plays its clip at once, so a fade through levels would play each clip it passes.
{{< /callout >}}

- Sending the same clip again does nothing. To restart it, go through Stop or clip 0.
- When the player starts listening it takes up the levels the desk is holding.
- When the desk goes quiet the player keeps the last levels.
- DMX from two sources at once is not merged. Two Art-Net desks, or two sACN sources at the same priority, take turns, the latest packet winning.

## MIDI Show Control

Switch on "Listen for MIDI Show Control" on the Remote tab.

MIDI Show Control is heard on every MIDI input, network MIDI sessions included. Inputs plugged in later are picked up within a second. The settings show the inputs heard and the last message.

| Setting | Choices | Default |
|---|---|---|
| Device ID | 0 to 111 | 1 |
| Command format | Any, Video only | Any |

- The player answers its own device ID and the all-call (127).
- **Any** answers every command format: lighting, sound, video and the rest. Use it for desks that only send lighting MSC.
- **Video only** answers the video formats (0x30 to 0x3F) and All-types.
- A cue number is a clip's place in the playlist, so only whole numbers fire (`3` or `3.0`). Cue lists and paths are not used.

| Command | Does |
|---|---|
| GO n | Plays clip n |
| GO, no cue number | The next clip |
| TIMED GO | As GO (the time is not used) |
| STOP | Pause |
| RESUME | Play (resume) |
| LOAD n | Cues clip n, paused on its first frame |
| ALL OFF, RESET, GO OFF | Stop: black |

{{< callout type="info" >}}
MIDI Show Control on Windows has not been built or run.
{{< /callout >}}

## Check what arrives

The Remote tab is the first place to look: each section says whether it is waiting, receiving, or why it could not open its port, and the DMX rows show the levels arriving.

For more detail, start the player with logging for remote control switched on:

```sh
RUST_LOG=airsplice_player::remote=info cargo run --release
```

The log then shows each command as it arrives.

To try remote control without a desk, the repository has a tool that sends OSC, DMX or MIDI Show Control to a running player. Switch on the listener in the settings first.

```sh
cargo xtask remote demo osc             # a scripted run through every command
cargo xtask remote osc /airsplice/clip/2
cargo xtask remote osc /airsplice/intensity 0.4
cargo xtask remote dmx 2 60 255 255     # levels from the start address
cargo xtask remote msc GO 3             # through a virtual MIDI port (macOS)
```

Run `cargo xtask remote` for its options (host, port, universe, start address, sACN, device ID).
