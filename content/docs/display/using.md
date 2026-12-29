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

## Adjusting a monitor's picture

**Adjust**, on a monitor's card, opens how its picture is placed on that monitor. The card's preview is the monitor in miniature and shows the result as you go, and the monitor itself follows at once.

| Control | Does |
|---|---|
| Fit | **Fit** shows all of the picture, with black beside it. **Fill** covers the monitor and cuts off the picture's edges. **Stretch** covers it and gives up the picture's shape. |
| Rotate | Turns the picture clockwise by 90, 180 or 270 degrees, for a monitor on its side or a projector hung upside down. |
| Mirror | **Left to right** for rear projection, **Top to bottom** for a mirror rig. |
| Zoom, Width, Height | Size, from 10% to 400%. Width and height apply on top of zoom. |
| Across, Down | Moves the picture, as a share of the monitor. |
| Corners | Drag any of the four corners in the preview to pull the picture out of square, for a projector that is not square to its screen. **Square** puts the corners back. |
| Pull across, Pull down | Shown while corners are chosen: how far they are pulled. |

Each number sits in a box between two buttons that step it. Click the box to type a percentage: Enter takes it, Tab takes it and moves to the next box, and Escape leaves it as it was.

In the preview:

- Drag the picture to move it.
- Drag a corner to pull it. That corner is then chosen and lit, and the arrow keys move it by a thousandth of the monitor, or a hundredth with Shift.
- Shift-click corners to choose several. The arrow keys, a drag of any of them and the Pull boxes then move them together.
- Shift-drag a corner to size the picture about its middle. Zoom follows.
- **Reset** puts everything back as it came. Escape closes the panel.
- The Adjust button stays lit on a monitor whose picture is placed any way but as it comes.
- Sizes and distances are fractions of the monitor, so an adjustment means the same on a monitor of any size.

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
| Arrow keys | Move the chosen corners of the open adjustment; further with Shift |
| Escape | Leave a box being typed in, then let go of the corners, then close the adjustment |
