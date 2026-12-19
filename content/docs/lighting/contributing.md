---
title: Building and contributing
weight: 12
description: How to build Airsplice Lighting for development, the checks to run before a push, packaging, and where the code is described.
---

Airsplice Lighting is open source under the Apache 2.0 licence, at <https://github.com/airsplice/lighting>. This page is a short guide for people who want to change it. The repository's own documents go further and are linked at the end.

## Build

Lighting needs the Airsplice Player repository checked out beside it, as `player`. The `.airsplice` file format's crate lives there, at `../player/crates/file`.

```sh
git clone https://github.com/airsplice/player
git clone https://github.com/airsplice/lighting
cd lighting
cargo run --release
```

The Rust version is pinned in `rust-toolchain.toml`. Platform notes are under [Install and run]({{< relref "/docs/lighting/install" >}}).

## Before a push

Run each of these once, after the last edit, and push only when both pass:

```sh
cargo test --locked
cargo clippy --locked --all-targets -- -D warnings
```

A change to Airsplice Player's `crates/file` also needs that repository's checks.

## Conventions

- Do not run `cargo fmt`. Match the surrounding style by hand.
- Text a user reads is short and plain, with no em dashes and no ellipses. Text that does not fit is cut off at its edge.
- Never commit hosts, keys or passwords.
- Tests that use the network listen on ports of their own, never on 6454 (Art-Net), 5568 (sACN) or 8000 (OSC), where a running Airsplice Player may be listening.
- New state that needs no window goes in a model with unit tests. Drawing goes in the views.

## Icons and packages

| Command | Does |
|---|---|
| `cargo xtask icons` | Draws the icons the build uses from `assets/icon.svg`. Rerun it after changing the SVG |
| `cargo xtask bundle` | Builds a release and packages it in `target/bundle`: `Airsplice Lighting.app` on macOS, and a `bin` and `share` tree on Linux |

## Updating the Open Fixture Library

The fixture types the console ships with are converted from the Open Fixture Library ahead of time, not read live, because the library's own format can change without notice.

```sh
cargo run -p airsplice-fixture --example ofl
cargo run -p airsplice-fixture --example ofl -- --from download.ofl
```

The first downloads and converts the library. The second converts a bundle you have already downloaded. Both report any mode that could not be converted. The same download always gives the same file.

## Releases

A release is the commit that makes it, tagged with an annotated tag named for the version with no `v`, such as `0.1.0`, with the message `airsplice-lighting 0.1.0`. When a release follows other work, the version is bumped in a commit of its own titled `Version X.Y.Z`.

## How the code is laid out

The console is one crate in layers, each depending only on the ones below it:

| Layer | Does |
|---|---|
| UI | The window: state, what the user does, drawing |
| Output | Sends DMX, fixtures' OSC and MIDI, Philips Hue lights' states, and cues' OSC and MIDI Show Control |
| Playback | Tracking, fades, GO and BACK, recording |
| Show | The show itself, its fixture library, and its file |
| Fixture types | Fixture types and their controls, the bundled Open Fixture Library, GDTF import |

The full description is in the repository:

- [Architecture](https://github.com/airsplice/lighting/blob/main/docs/architecture.md): the layers, the threads, and how a key press reaches the stage
- [Development](https://github.com/airsplice/lighting/blob/main/docs/development.md): building, checks, packaging, releases and notes on the window tests
- [File format](https://github.com/airsplice/lighting/blob/main/docs/file-format.md): the `lighting` section of an `.airsplice` file, also covered under [Show files]({{< relref "/docs/lighting/show-files" >}})
