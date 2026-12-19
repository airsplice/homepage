---
title: Settings
weight: 8
description: "Every setting in Airsplice Lighting, tab by tab: DMX, Show control, Philips Hue and Startup."
---

Open Settings with Cmd-, or the settings button in the title bar. Settings have four tabs, picked on the left: DMX, Show control, Philips Hue and Startup. Close them with Escape, the close button, or a click outside.

Some settings belong to the show and are saved in its file. Others belong to this computer.

| Tab | Belongs to |
|---|---|
| DMX | The show |
| Show control | The show |
| Philips Hue | This computer |
| Startup | This computer |

## DMX

How DMX leaves the console. Background is under [DMX output]({{< relref "/docs/lighting/dmx-output" >}}).

| Setting | Values | Default |
|---|---|---|
| Protocol | Art-Net, sACN, USB Pro or Open DMX | Art-Net |
| Send to | Art-Net and sACN only. Empty to broadcast Art-Net on every network this computer is on, or to send sACN to each universe's multicast group. An IP address, optionally with a port, to send to one node | Empty |
| Interface | USB Pro and Open DMX only. The serial port the USB interface is on. The refresh button looks for ports again | The first port found |
| Universe | USB Pro and Open DMX only. The universe the interface sends | 1 |

**USB Pro** is for an Enttec DMX USB Pro or another interface speaking its protocol. **Open DMX** is for an FTDI Open DMX cable. A USB interface sends one universe.

If DMX is not going out, the reason is shown at the foot of this tab.

## Show control

Where cues' OSC and MIDI Show Control go. Background is under [Show control]({{< relref "/docs/lighting/show-control" >}}).

### OSC

| Setting | Values | Default |
|---|---|---|
| Host | The host each cue's OSC messages go to | `127.0.0.1` |
| Port | 1 to 65535 | `8000` |

Airsplice Player listens on port 8000.

### MIDI Show Control

| Setting | Values | Default |
|---|---|---|
| Device ID | 0 to 111 for one device, or 127, which reaches every device | 127 |
| Format | All types, Lighting or Video | All types, which every receiver answers |

On macOS this section also names the MIDI input other apps on the computer see, "Airsplice Lighting". On other platforms it says that MIDI out needs macOS for now.

## Philips Hue

The bridges this computer is paired with, and how each is connected to. Background is under [Philips Hue]({{< relref "/docs/lighting/hue" >}}).

### Bridges

Shown once a bridge is paired. Each bridge has a line with its name, its address, how many lights it has, and whether it is being streamed to. If the bridge is not reached, the line gives the reason.

| Control | Does |
|---|---|
| Connection: Standard | Sends about ten changes a second, shared by all the bridge's lights. This is how a bridge starts |
| Connection: Entertainment, with an area's name | Streams to the lights of that entertainment area, made in the Hue app, as fast as DMX |
| Refresh | Looks for the bridge's lights and entertainment areas again |
| Forget | Forgets the bridge and its keys. Its fixtures stay patched |

### Pair a bridge

| Control | Does |
|---|---|
| Address | The bridge's IP address. The Hue app shows it in the bridge's settings |
| Pair | Starts pairing. Press the round button on the bridge within 30 seconds |

The keys a bridge gives, and how it is connected to, are kept in `hue.json` in the configuration folder, never in a show.

## Startup

| Setting | Default |
|---|---|
| Bring back the stage as you left it | On |

On, the console brings the stage back as it was when it was last open: the cue you were in, levels set by hand, the grand master and Blackout. They come back at once, with no fade. A cue that was waiting to follow by itself waits for GO.

Off, the console starts dark.

This is the computer's setting, not the show's. The stage is kept in `stage.json` in the configuration folder, written within a second of a change and again on quitting. Switching the setting off removes the stage from that file.

## Where settings are kept

Show settings travel in the show's `.airsplice` file, under `output`. The computer's settings are in the configuration folder. Both are described under [Show files]({{< relref "/docs/lighting/show-files" >}}).
