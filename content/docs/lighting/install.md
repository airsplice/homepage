---
title: Install and run
weight: 1
description: Build Airsplice Lighting from source on macOS, Linux or Windows, start it, and package it as an app.
---

Lighting is built from source with Cargo, Rust's build tool. This page covers what you need, how to start the console, and how to make an app you can install.

## Get the source

Lighting needs the Airsplice Player repository checked out beside it, in a folder named `player`. The crate that reads and writes `.airsplice` files lives there, and the build looks for it at `../player/crates/file`.

```sh
git clone https://github.com/airsplice/player
git clone https://github.com/airsplice/lighting
cd lighting
```

The Rust version is pinned in `rust-toolchain.toml`, so a rustup installation picks the right one.

## What each platform needs

{{< tabs >}}
{{< tab name="macOS" >}}
The Xcode command line tools are enough. The shaders compile at launch, so no separate Metal Toolchain is needed.

Lighting has been built and tested on macOS. Every feature is available, including MIDI Show Control out.
{{< /tab >}}
{{< tab name="Linux" >}}
Lighting has been built and tested on Linux in Airsplice Player's Docker image. That image installs these Debian packages for building:

```sh
sudo apt install pkg-config libclang-dev libasound2-dev \
  libfontconfig-dev libfreetype-dev libwayland-dev libx11-xcb-dev \
  libxkbcommon-dev libxkbcommon-x11-dev libxcb1-dev libvulkan-dev
```

MIDI fixtures use the ALSA sequencer. MIDI Show Control out is not available on Linux yet. The console builds and runs without it.
{{< /tab >}}
{{< tab name="Windows" >}}
The console runs on Windows 11 and passes the project's system test there, with builds made on Linux for Windows. A build made on Windows gives the exe its icon and title; building on Windows itself has not been tried yet. Serial ports (USB DMX interfaces) and MIDI out on Windows have been type-checked, not run. MIDI Show Control out is not available on Windows yet.
{{< /tab >}}
{{< /tabs >}}

## Build and run

```sh
cargo run --release
```

This builds the console and starts it. The window opens on the show you were last working on, or on an empty show the first time. An empty show offers **Open the demo show**: six dimmers, four RGBW washes and two moving heads, with three cues.

On macOS, `cargo run` starts the console from a bare app bundle beside the binary, so the menu bar and the Dock say "Airsplice Lighting".

## Make an app to install

```sh
cargo xtask bundle
```

This builds a release and packages it in `target/bundle`:

| Platform | Result |
|---|---|
| macOS | `Airsplice Lighting.app`, signed for this Mac only |
| Linux | A `bin` and `share` tree with the desktop entry and icons, to copy into `~/.local` or `/usr/local` |

## What to do next

- Try the console with the demo show, as described in the [overview]({{< relref "/docs/lighting" >}}).
- Tell it about your fixtures: [Patching]({{< relref "/docs/lighting/patching" >}}).
- Choose how DMX leaves the computer: [DMX output]({{< relref "/docs/lighting/dmx-output" >}}).

If you want to change the code, see [Building and contributing]({{< relref "/docs/lighting/contributing" >}}).
