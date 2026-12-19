---
title: Outputs
weight: 6
description: Send graphics with alpha over OMT, Syphon and Spout, as fill and key pairs, or full screen on other displays.
---

Graphics are drawn at the canvas size with their transparency and sent to every output that is switched on. Outputs are set in Settings (Cmd-,; Ctrl-, on Linux and Windows). They are off until switched on, and they belong to this computer, not to the project file.

## The outputs

| Output | Reaches |
|---|---|
| OMT | receivers on the network ([Open Media Transport](https://openmediatransport.org)), with alpha |
| Syphon (macOS) | apps on this Mac, with alpha |
| Spout (Windows) | apps on this PC, with alpha |
| Displays | a full-screen window on any other display: the fill, or the fill and the key side by side |

OMT is available on every platform, Syphon only on macOS and Spout only on Windows.

## Settings

| Heading | Row | Sets |
|---|---|---|
| Canvas | Size | 1280×720, 1920×1080 or 3840×2160 |
| Outputs | Send over | a switch for each of OMT, Syphon and Spout that this computer has |
| Outputs | Each carries | With alpha, or Fill and key |
| Outputs | Listed as | the name outputs are listed under |
| Displays | one row for each display | Off, Fill, or Fill and key |
| Playout | Monitors | Automatic, Side by side, or Top and bottom (see [The rundown and playout]({{< relref "/docs/graphics/playout" >}})) |
| Remote control | OSC, MIDI and MSC | see [Remote control]({{< relref "/docs/graphics/remote-control" >}}) |

## Alpha, or fill and key

Each output carries the graphics in one of two ways:

| Each carries | Sources |
|---|---|
| With alpha | one source, the picture with its alpha |
| Fill and key | two sources, "Name Fill" (the color on black) and "Name Key" (the alpha as grey), for switchers that key from a pair |

The choice applies to OMT, Syphon and Spout together.

## Output names

Outputs are listed under the project's name (its file's name without the extension), or under a name set in Listed as. A project that has not been saved to a file is listed as "Airsplice Graphics".

Saving the project under a new name renames the outputs, unless a name is set in Settings.

## Full-screen displays

Settings lists each connected display with its size. Set a display to Fill for the graphics on black, or to Fill and key for the fill on the left half and the key on the right half, for a switcher fed from one display output.

- The display the app's own window is on is marked as this window's. No full-screen window opens over the controls.
- The choice is kept for each display between launches. A window opens only while that display is connected.
- On macOS the window covers the whole screen, menu bar included.
- The main window keeps the keyboard, so the show keys go on working.

## Canvas size

The canvas is 1280×720, 1920×1080 or 3840×2160. A new project is 1920×1080. The size is part of the project and can be changed in Settings or in the Design tab's inspector with no layer selected. Templates keep their layout in pixels when the size changes: they are not scaled.

## When nothing changes

While nothing changes, the last picture is sent again once a second, so a receiver that connects later gets it. Each output source sends on its own. A slow one drops its own frames and holds nothing else up.

## Status

The status bar shows the outputs that are on and their name, for example "OMT, Syphon as Election, fill and key", or "No outputs". An output that is switched on but could not start is shown there with the reason.

{{< callout type="warning" >}}
Two copies of the app running on one computer share under the same output name.
{{< /callout >}}
