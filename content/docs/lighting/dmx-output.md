---
title: DMX output
weight: 5
description: Send DMX over Art-Net or sACN to the network, or one universe through an Enttec DMX USB Pro or an Open DMX cable.
---

DMX leaves the console in one of four ways, chosen under **Protocol** in the DMX tab of Settings (Cmd-,): Art-Net, sACN, USB Pro or Open DMX. The choice is saved with the show.

## Art-Net and sACN

Both send over the network, 40 times a second, whether or not anything is changing, so receivers never time out.

| | Art-Net | sACN |
|---|---|---|
| With **Send to** empty | Broadcast on every network this computer is on | Each universe goes to its multicast group, which sACN devices listen to |
| With an IP address in **Send to** | Sent to that one node | Sent to that one node |
| UDP port | 6454 | 5568 |
| Universe 1 in the console is | Art-Net universe 0 | sACN universe 1 |

**Send to** takes an IP address, optionally with a port, such as `10.0.0.20` or `10.0.0.20:6454`. Leave it empty unless you need to reach one node only.

The console sends every universe that has a fixture patched in it. Universes count from 1 in the console, as on desks, so subtract one for the Art-Net universe a node shows.

Other details that can matter when setting up a node:

- Art-Net is broadcast on each network's own broadcast address. The list of networks is looked at again every two seconds, so a cable plugged in or a Wi-Fi network joined is picked up.
- sACN is sent at priority 100 under the source name "Airsplice Lighting".
- When you switch away from sACN, change **Send to**, or quit, the console tells sACN receivers that the stream has ended, so they let go of it at once.

## USB interfaces

A USB interface sends one universe. Pick the protocol that matches the interface:

| Protocol | For | How it works |
|---|---|---|
| USB Pro | An Enttec DMX USB Pro, or another interface speaking its protocol | The interface makes the DMX signal. The computer sends it each frame |
| Open DMX | An FTDI Open DMX cable | The computer makes the DMX signal itself |

With a USB protocol chosen, the DMX tab shows two settings in place of **Send to**:

| Setting | Meaning |
|---|---|
| Interface | The serial port the interface is on. Click the refresh button after plugging one in |
| Universe | The universe the interface sends. 1 unless you change it |

The interface is sent its universe about 40 times a second. If the port cannot be opened, or the interface is unplugged, the console tries again every two seconds and shows the reason in the DMX tab and the status bar.

{{< callout type="warning" >}}
An Open DMX cable's timing comes from the operating system, so a busy computer can make fixtures flicker, as in other software. If that happens, an interface that speaks the USB Pro protocol avoids it.
{{< /callout >}}

USB DMX interfaces have been tested against pseudo terminals, not real hardware. See [Limitations and troubleshooting]({{< relref "/docs/lighting/limitations" >}}).

## OSC and MIDI fixtures

Fixtures patched on OSC or MIDI do not use the DMX settings. Each is sent a control's value when it changes: an OSC message with one float to the fixture's host and port, or a MIDI message to its output. If a destination cannot be reached, the status bar says which and why. A MIDI output that could not be opened is tried again every two seconds.

MIDI fixtures work on macOS, Linux (ALSA) and Windows.

## Check that output is going

The status bar at the bottom of the window shows where DMX is going, for example the protocol, broadcast or the node's address, and the universes being sent. With nothing patched it says so. If sending fails, the reason is shown there in place of the destination.

## Related settings

Every field on the DMX tab is listed under [Settings]({{< relref "/docs/lighting/settings" >}}). Philips Hue lights have their own connection, described under [Philips Hue]({{< relref "/docs/lighting/hue" >}}).
