---
title: Sources and monitors
weight: 10
description: Finding sources, assigning them to monitors, and playing one source's sound.
---

The window has the sources found on the left, a card for each connected monitor, and the sound controls in the status bar.

## Sources

Sources are found by themselves and listed down the left. A dot beside a source lights while it is being received.

| Source | Found | Listed as |
|---|---|---|
| OMT | senders on the network, by DNS-SD | `HOSTNAME (Name)` |
| Syphon (macOS) | apps on this Mac sharing a picture | `App - Name` |
| Spout (Windows) | apps on this PC sharing a picture | the sender's name |

## Monitors

Each connected monitor has a card with a preview. Pick its source from the menu under the preview, or None.

- While a monitor has a source, the picture is full screen on it. A picture of another shape has black around it.
- A monitor showing the controls is covered too. Pick None there to see the controls again.
- Choices are kept by each monitor's id. A monitor that is unplugged and plugged back in shows its source again.
- A source that goes away, such as a sender quitting, comes back by itself when it returns.

{{< callout type="info" >}}
The display icon in the title bar switches all outputs off and on. The key is Cmd-Shift-F on macOS and Ctrl-Shift-F elsewhere.
{{< /callout >}}

## Sound

**Sound from**, in the status bar, plays one source's sound on the system default output or on a device you choose.

- OMT carries sound. Syphon and Spout do not.
- Sound plays a little behind arrival, about 60 ms, to ride out the network. It is never more than a quarter of a second behind.

## What is remembered

What you choose is kept between launches in `airsplice-display/session.json` in the platform's config folder. To keep it with a show, see [Show files]({{< relref "/docs/display/show-files" >}}).

## Keys

| Key | Does |
|---|---|
| Cmd-Shift-F, or Ctrl-Shift-F | Switch all outputs off or on |
| Cmd-S, or Ctrl-S | Save the show |
| Cmd-O | Open a show |
