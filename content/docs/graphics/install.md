---
title: Install and run
weight: 1
description: Build Airsplice Graphics from source beside the player's repository, start it, and package it as an app.
---

Graphics is built from source with Cargo, Rust's build tool. It needs the Airsplice Player repository checked out beside it, because the `.airsplice` file format and the OMT, Syphon and Spout outputs are used from there by path.

## Get the source

Clone both repositories into the same folder. The player's folder must be called `player`.

```sh
git clone git@github.com:airsplice/player.git
git clone git@github.com:airsplice/graphics.git
cd graphics
```

The folder then looks like this:

```text
some-folder/
  player/      the .airsplice file crate, the OMT, Syphon and Spout crates, a patched xattr
  graphics/    this app
```

The Rust version is pinned in `rust-toolchain.toml` (1.100.0, with clippy).

## Build and start

```sh
cargo run --release
```

The window opens with the project that was being worked on last. The first time, that is an empty project with a 1920×1080 canvas.

{{< tabs >}}
{{< tab name="macOS" >}}
`cargo run` starts the app from a bare app bundle beside the binary, so the menu bar and Dock say "Airsplice Graphics". The Metal shaders are compiled at launch, so no separate Metal Toolchain is needed.

Outputs available: OMT and Syphon. MIDI comes in through CoreMIDI.
{{< /tab >}}
{{< tab name="Linux" >}}
Outputs available: OMT. MIDI comes in through the ALSA sequencer.

The project's own Linux check runs in the player repository's Docker image. See [Building and contributing]({{< relref "/docs/graphics/contributing" >}}).
{{< /tab >}}
{{< tab name="Windows" >}}
Outputs available: OMT and Spout. MIDI comes in through WinMM. The app's icon and title are embedded in the exe when it is built.

Graphics runs on Windows 11 and passes the project's system test there, with OMT out and OSC in. The builds tested were made on Linux for Windows; building on Windows itself has not been tried yet. Spout and MIDI input on Windows have been type-checked but not run. See [Limitations and troubleshooting]({{< relref "/docs/graphics/troubleshooting" >}}).
{{< /tab >}}
{{< /tabs >}}

Text is drawn with the system's fonts, so a template uses the fonts installed on the computer it plays on.

## Package it as an app

```sh
cargo xtask bundle
```

This builds a release and packages it in `target/bundle`.

| Platform | Result |
|---|---|
| macOS | `Airsplice Graphics.app`, signed for this Mac only |
| Linux | a `bin` and `share` tree with the desktop entry and icons, to copy into `~/.local` or `/usr/local` |

## What is kept between launches

The project being worked on and this computer's settings are kept in the configuration folder (`~/Library/Application Support/airsplice-graphics` on macOS), so nothing is lost on quitting. Settings (outputs, displays, remote control, panel sizes) belong to the computer, not to the project file. See [Project files]({{< relref "/docs/graphics/project-files" >}}).

## The window

The window opens at 1440×860 and can be made no smaller than 1100×640. Closing it quits the app and closes any full-screen output windows.

| Menu | Items |
|---|---|
| Airsplice Graphics | Settings, Quit |
| File | New Project, Open, Samples, Save, Save As |
| Edit | Undo, Redo, Cut, Copy, Paste, Duplicate, Delete, Select All |
| Format | Align Text Left, Centre Text, Align Text Right |
| Arrange | Bring to Front, Bring Forward, Send Backward, Send to Back |
| View | Design, Playout, Data, Zoom In, Zoom Out, Zoom to Fit, Play the Animation |

The keys for these are in [Keyboard shortcuts]({{< relref "/docs/graphics/shortcuts" >}}).
