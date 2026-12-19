---
title: Graphics
weight: 30
description: Airsplice Graphics makes broadcast graphics from templates and plays them from a rundown, with transparency, over OMT, Syphon, Spout and full-screen displays.
---

Airsplice Graphics is broadcast graphics software: lower thirds, titles, tickers, clocks and scoreboards, designed as templates and played from a rundown. The graphics go out with their transparency over OMT, Syphon and Spout, as fill and key pairs, or full screen on other displays. They can be played from the keyboard, from show software, from a lighting desk or from a MIDI controller.

It is open source under the Apache 2.0 licence at <https://github.com/airsplice/graphics>.

## The three tabs

The window has three tabs. Cmd is Ctrl on Linux and Windows.

| Tab | Key | What it is for |
|---|---|---|
| Design | Cmd-1 | Make templates: layers of text, shapes, images, tickers and clocks, each with a way in and a way out. |
| Playout | Cmd-2 | Fill templates in as rundown items, preview them, and take them to air and out. |
| Data | Cmd-3 | Add data feeds (CSV, JSON, XLSX and ODS files) that graphics read values from. |

Settings (Cmd-,) holds the canvas size, the outputs, the displays, the monitors' arrangement and remote control.

The status bar at the foot of the window shows the canvas size, the outputs that are on and the name they are listed as, the first problem with a data feed, what remote control is listening on, and the last notice. The title bar shows the project's name, whether it has been edited, and how many graphics are on air.

## A first session from the samples

{{% steps %}}

### Start the app

Build and start it as described in [Install and run]({{< relref "/docs/graphics/install" >}}).

### Open a sample set

Choose File > Samples. Pick a set (News, for example) and a theme, look at the graphics drawn small, and choose Open as New Project. See [Samples and themes]({{< relref "/docs/graphics/samples" >}}).

### Switch an output on

Open Settings (Cmd-,) and switch on OMT, Syphon or Spout, or put a full-screen window on another display. See [Outputs]({{< relref "/docs/graphics/outputs" >}}).

### Play the rundown

Go to Playout (Cmd-2). Click the first item to cue it, type in its fields, and watch Preview. Press Enter to take it to air; the next item is cued. Shift-Enter takes out what was taken last, and Cmd-Backspace takes everything out. See [The rundown and playout]({{< relref "/docs/graphics/playout" >}}).

### Change a template

Go to Design (Cmd-1), pick a template, and move, restyle or add layers. See [Designing templates]({{< relref "/docs/graphics/design" >}}).

### Save

Cmd-S writes an `.airsplice` file. See [Project files]({{< relref "/docs/graphics/project-files" >}}).

{{% /steps %}}

## Pages

| Page | Covers |
|---|---|
| [Install and run]({{< relref "/docs/graphics/install" >}}) | Building from source beside the player's repository, starting the app, packaging it |
| [Samples and themes]({{< relref "/docs/graphics/samples" >}}) | The seven ready-made sets and ten themes |
| [Designing templates]({{< relref "/docs/graphics/design" >}}) | The canvas, layers, text, shapes, images, tickers, clocks, fields and animation |
| [The rundown and playout]({{< relref "/docs/graphics/playout" >}}) | Items, playout layers, Preview and Program, Take, Out, All out, Update Live |
| [Data feeds]({{< relref "/docs/graphics/data" >}}) | CSV, JSON, XLSX and ODS files, references, tickers from feeds |
| [Outputs]({{< relref "/docs/graphics/outputs" >}}) | OMT, Syphon, Spout, alpha, fill and key, full-screen displays, canvas size |
| [Remote control]({{< relref "/docs/graphics/remote-control" >}}) | OSC, MIDI Show Control, MIDI notes and controllers |
| [Keyboard shortcuts]({{< relref "/docs/graphics/shortcuts" >}}) | Every key, by tab |
| [Project files]({{< relref "/docs/graphics/project-files" >}}) | The `.airsplice` file and every field of its `graphics` section |
| [Limitations and troubleshooting]({{< relref "/docs/graphics/troubleshooting" >}}) | Known limitations and what the status bar's messages mean |
| [Building and contributing]({{< relref "/docs/graphics/contributing" >}}) | Checks before a push, conventions, where the code's layout is described |

Graphics shares its file with the other Airsplice tools. See [Working together]({{< relref "/docs/working-together" >}}) and [The .airsplice file]({{< relref "/docs/airsplice-file" >}}).
