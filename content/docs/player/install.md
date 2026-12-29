---
title: Install and run
weight: 1
description: Build Airsplice Player from source on macOS, Linux, Windows or for a Raspberry Pi, and start it with files on the command line.
---

Player is built from source with Cargo, Rust's build tool. This page covers what each platform needs, how to get it onto a Raspberry Pi, and how to start it.

## Get the source and the Rust toolchain

Clone the repository:

```sh
git clone https://github.com/airsplice/player
cd player
```

The Rust version is pinned in `rust-toolchain.toml`. With rustup, run this once in the checkout:

```sh
rustup toolchain install
```

## What each platform needs

{{< tabs >}}
{{< tab name="macOS" >}}
Install the Xcode command line tools. The Metal Toolchain is not needed: shaders compile at launch.
{{< /tab >}}
{{< tab name="Linux" >}}
You need a C++ compiler, libclang, and development packages for ALSA, fontconfig, freetype, Wayland, X11/xcb, xkbcommon and Vulkan. On Debian and Ubuntu:

```sh
sudo apt install build-essential libclang-dev libasound2-dev \
  libfontconfig-dev libfreetype-dev libwayland-dev libx11-xcb-dev \
  libxkbcommon-x11-dev libxcb1-dev libvulkan-dev
```
{{< /tab >}}
{{< tab name="Windows" >}}
Install Visual Studio Build Tools with the C++ workload.

Player runs on Windows 11 and passes the project's system test there. The builds tested were made on Linux for Windows; building on Windows itself has not been tried yet.
{{< /tab >}}
{{< /tabs >}}

For a Raspberry Pi, see [Raspberry Pi](#raspberry-pi) below: the player is built on another machine and copied over.

## Build and run

```sh
cargo run --release -- [files or folders]
```

This builds the player and starts it. Anything after `--` is opened in the playlist.

## Command line arguments

The player takes a list of files and folders, and nothing else. There are no option flags.

| Argument | Effect |
|---|---|
| none | The last session comes back: playlist, tabs and positions, paused |
| media files or folders | They replace the saved playlist |
| an `.airsplice` file | Its entries replace the saved playlist |

Two environment variables change how it runs. Both are described under [Troubleshooting]({{< relref "/docs/player/troubleshooting" >}}).

| Variable | Effect |
|---|---|
| `AIRSPLICE_PLAYER_SOFTWARE_VIDEO=1` | Turns off hardware video decoding |
| `RUST_LOG=airsplice_player=debug` | Logs why hardware decoding was skipped, decode errors, and the frame rate shown |

## Make an app to install

`cargo xtask bundle` builds a release and packages it in `target/bundle`:

| Platform | Result |
|---|---|
| macOS | `Airsplice Player.app`, signed for this Mac only |
| Linux | A `bin` and `share` tree with the desktop entry and icons, to copy into `~/.local` or `/usr/local` |

## Raspberry Pi

The player runs on 64-bit Raspberry Pi OS with the desktop. Only the Pi 5 has been tested. The Pi 4 has the same hardware HEVC decoder and may work.

Building on the Pi takes close to an hour, so `cargo xtask pi` builds it in Docker on another machine (natively on an ARM Mac). It does not connect to the Pi. Copy the result over yourself.

{{% steps %}}

### Build on another machine

```sh
cargo xtask pi
```

The app is written to `target/pi/airsplice-player`, and a package with the desktop entry and icons to `target/pi/package`.

### Copy it to the Pi

To copy only the app:

```sh
scp target/pi/airsplice-player pi@raspberrypi:
```

To have it in the desktop's menu with its icon, copy the package instead, which installs into `~/.local`:

```sh
scp -r target/pi/package/* pi@raspberrypi:.local/
```

{{% /steps %}}

Hardware HEVC on the Pi uses its V4L2 stateless decoder (`rpi-hevc-dec`). See [Formats and codecs]({{< relref "/docs/player/formats" >}}) for what the Pi decodes in hardware and how fast.
