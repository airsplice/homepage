---
title: Building and contributing
weight: 11
description: How to build Airsplice Graphics for development, the checks to run before a push, and where the code's layout is described.
---

Airsplice Graphics is open source under the Apache 2.0 licence. The code is at <https://github.com/airsplice/graphics>. This page is a short guide for people changing it. Running it for a show is covered in [Install and run]({{< relref "/docs/graphics/install" >}}).

## Building

Graphics needs the player repository checked out beside it, as `player`. The `.airsplice` file crate, the OMT, Syphon and Spout crates and a patched `xattr` live there.

```sh
git clone git@github.com:airsplice/player.git
git clone git@github.com:airsplice/graphics.git
cd graphics
cargo run --release
```

The Rust version is pinned in `rust-toolchain.toml`. Text uses the system's fonts.

## Icons and packages

The icon is `assets/icon.svg`. `cargo xtask icons` draws the two icons the build uses from it, committed beside it: `icon.png` (the Dock icon when run with `cargo run` on macOS) and `icon.ico` (embedded in the Windows exe with the title). Rerun it after changing the SVG.

`cargo xtask bundle` builds a release and packages it in `target/bundle`: `Airsplice Graphics.app` on macOS (signed for this Mac only), and on Linux a `bin` and `share` tree with the desktop entry and icons, to copy into `~/.local` or `/usr/local`.

## Before a push

Run each of these once, after the last edit, and push only when all pass:

```sh
cargo test
cargo clippy --all-targets -- -D warnings
```

Then the same on Linux, in the player repository's Docker image (`cargo xtask linux` there builds it), from the folder holding both repositories:

```sh
docker run --rm -v "$PWD/player:/work/player" \
  -v "$PWD/graphics:/work/graphics" \
  -v airsplice-graphics-linux-target:/target -e CARGO_TARGET_DIR=/target \
  -e CARGO_PROFILE_DEV_DEBUG=0 -w /work/graphics \
  airsplice-player-linux sh -c "cargo clippy --all-targets -- -D warnings && cargo test"
```

A change to the player's crates also needs that repository's checks.

## Looking at the samples

This draws each sample set in each theme as a contact sheet over a checkerboard. Give a set and a theme to draw only those.

```sh
cargo run --release --example samples -- <folder> [set] [theme]
```

The renderer's timings at 1920×1080:

```sh
cargo test --lib render::draw::tests::timings -- --ignored --nocapture
```

## Conventions

- Never run `cargo fmt`. Match the surrounding style by hand.
- UI copy is short and plain: a label and its value, no hint lines. No em dashes in anything a user reads.
- Never commit hosts, keys or passwords.
- Tests that use the network listen on ports of their own (46400 to 46499), never on 8100 (OSC), 8000, 6454 or 5568, where a running Airsplice tool may be listening.

## How the code is laid out

Graphics is one crate in layers, each depending only on the layers below it.

| Layer | Does |
|---|---|
| UI | the window, and full-screen windows on other displays |
| Output | the render thread, and the OMT, Syphon and Spout outputs, fill and key |
| Playout | what is on air, and the scene it makes at each moment; clocks |
| Render | drawing a scene off screen at the canvas size, with alpha |
| Data | data feeds: CSV, JSON and spreadsheet files, watched |
| Remote | OSC, MIDI and MIDI Show Control listeners turning messages into commands |
| Project | templates, layers, animations, the rundown, feeds, placeholders, the samples and themes, and the `.airsplice` file |

The full description, with the threads, the path from a take to the outputs, and the tests, is in the repository:

| File in the [repository](https://github.com/airsplice/graphics) | Covers |
|---|---|
| `docs/architecture.md` | the layers, the threads, the path from a take to the outputs, the UI's models, the tests |
| `docs/development.md` | building, icons and packages, the checks before a push, conventions |
| `docs/file-format.md` | the `graphics` section of the `.airsplice` file |
