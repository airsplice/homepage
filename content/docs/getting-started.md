---
title: Getting started
weight: 10
description: Build the Airsplice tools from source and run a first show.
---

The tools are built from source with Rust. This page gets all four running on one computer. Each tool's own section has the details for that tool.

## What you need

{{< tabs >}}
{{< tab name="macOS" >}}
- [Rust](https://rustup.rs), installed with rustup
- Xcode command line tools: `xcode-select --install`
{{< /tab >}}
{{< tab name="Linux" >}}
- [Rust](https://rustup.rs), installed with rustup
- A C++ compiler, libclang, and development packages for ALSA, fontconfig, freetype, Wayland, X11/xcb, xkbcommon and Vulkan

On Debian and Ubuntu:

```sh
sudo apt install build-essential libclang-dev libasound2-dev \
  libfontconfig-dev libfreetype-dev libwayland-dev libx11-xcb-dev \
  libxkbcommon-x11-dev libxcb1-dev libvulkan-dev
```
{{< /tab >}}
{{< tab name="Windows" >}}
- [Rust](https://rustup.rs), installed with rustup
- Visual Studio Build Tools with the C++ workload
{{< /tab >}}
{{< /tabs >}}

Each repository pins its Rust version in `rust-toolchain.toml`. With rustup, run `rustup toolchain install` once in a checkout to fetch it.

## Get the code

Graphics, Lighting and Display build against crates in the Player's repository, so check the repositories out side by side, with the Player's folder named `player`:

```sh
mkdir airsplice && cd airsplice
git clone https://github.com/airsplice/player
git clone https://github.com/airsplice/graphics
git clone https://github.com/airsplice/lighting
git clone https://github.com/airsplice/display
```

You only need the ones you want to run, plus `player`.

## Run a tool

From a tool's folder:

```sh
cd lighting
cargo run --release
```

The first build takes a while. Later ones are quick.

Player takes files or folders to open:

```sh
cd player
cargo run --release -- ~/Movies/show
```

## A first show

{{% steps %}}

### Open Lighting and its demo show

Run Lighting. On an empty show it offers a demo show: six dimmers, four RGBW washes, two moving heads and three cues. Press Space for GO and watch the channels move.

### Let a cue play a clip

Run Player with a few files. In Player, open Settings > Remote and switch on Listen for OSC. The demo show's cues already send OSC to a player on the same computer: they play clips 1 and 2, then stop.

### Put the picture on a screen

In Player, choose an external output for a second display. Or run Display on another computer, switch on OMT sharing in Player, and pick the player as that monitor's source.

### Save the show

Save from any tool to an `.airsplice` file. Open the same file in the other tools and save there too: each keeps the others' sections, so one file carries the whole show.

{{% /steps %}}

## Next

- [Player]({{< relref "/docs/player" >}}), [Graphics]({{< relref "/docs/graphics" >}}), [Lighting]({{< relref "/docs/lighting" >}}) and [Display]({{< relref "/docs/display" >}}) each have their own section.
- [Working together]({{< relref "/docs/working-together" >}}) covers cues that drive the other tools, and using OBS.
