---
title: Building and contributing
weight: 11
description: How to test, package and contribute to Airsplice Player, the libraries it is built on, and where the developer documentation lives.
---

Player is open source under the Apache 2.0 licence, at <https://github.com/airsplice/player>. This page is a short guide for people who want to build, test or change it. The full developer documentation is in the repository.

## Where the developer docs are

| Document | Covers |
|---|---|
| [docs/development.md](https://github.com/airsplice/player/blob/main/docs/development.md) | Commands, the gates before a push, what the tests cover, the release process, conventions, and the upstream issues worked around in `vendor/` |
| [docs/architecture.md](https://github.com/airsplice/player/blob/main/docs/architecture.md) | The layers, the threads, how frames, sound and remote commands flow, and the module map |
| [crates/file/README.md](https://github.com/airsplice/player/blob/main/crates/file/README.md) | The `.airsplice` file format |

To build and run the player, see [Install and run]({{< relref "/docs/player/install" >}}).

## Commands

```sh
cargo test                  # tests on this machine
cargo clippy --all-targets  # lints
cargo xtask linux           # clippy and tests on Linux, in Docker
cargo xtask pi              # the Raspberry Pi app, built in Docker
cargo xtask pi-tests        # test bundle for a Raspberry Pi
cargo xtask remote          # send OSC, DMX or MSC to a running player
cargo xtask bundle          # a release packaged for this OS
cargo xtask icons           # redraw the icons from assets/icon.svg
```

## Before a push

All of these pass on the tree being pushed, run after the last edit:

```sh
cargo test
cargo clippy --all-targets -- -D warnings
cargo xtask linux           # in Docker; takes several minutes
```

Spout is Windows-only. Type-check it with:

```sh
rustup target add x86_64-pc-windows-msvc   # once
cargo check -p airsplice-spout --target x86_64-pc-windows-msvc
```

## Tests

The tests decode fixtures with known content through every backend the machine has, check timestamps and display order, run the playback engine against real audio devices, and drive the interface through its key bindings. Tests that need an audio device or hardware decoder skip, with a message, when there is none.

### Tests on a Raspberry Pi

`cargo xtask pi-tests` packs the test suite and its fixtures into `target/pi/airsplice-player-tests.tar.gz`, and prints how to unpack and run it on the Pi. The tests find their fixtures by absolute path, so the bundle must be unpacked at `/home/pi/airsplice-player`, or the path given with `--dir`.

## Benchmarks and tools

These are in `examples/`. Run one with `cargo run --release --example <name>`.

| Example | Does |
|---|---|
| `bench_decode`, `bench_playback` | Decode throughput and real-time delivery for any file |
| `bench_seek` | How quickly playback resumes after a click or drag on the seek bar |
| `bench_upscale` | Time per frame for each upscaler the machine has |
| `bench_output` | What an OMT output costs per frame of video |
| `bench_vmx` (in `crates/omt`) | The VMX encoder alone: time, frame size and quality on raw frames |
| `cmp_decoders` | Software against hardware output, frame by frame |
| `dump_frames` | Raw decoded frames to a file, for comparing across machines |

## Conventions

- Never run `cargo fmt` or rustfmt. Formatting is not enforced. Match the surrounding style by hand.
- Interface text is terse and plain, for example "Upscales using MetalFX".
- No em dashes in anything a user reads: interface, docs, commit messages.
- No ellipses in the interface.
- Never commit hosts, keys or passwords.
- Tests use their own ports, never 6454 (Art-Net), 5568 (sACN) or 8000 (OSC), where a running app may be listening.

## Releases

A release is three steps on `main`: the feature commit or commits, a commit titled `Version X.Y.Z` that bumps the version in `Cargo.toml` and `Cargo.lock` and nothing else, and an annotated tag named `X.Y.Z` (no `v`) on that commit with the message `airsplice-player X.Y.Z`.

## How the code is laid out

The player is one Rust crate (the app and its library) and a few standalone crates in one Cargo workspace.

| Part | Path | What it is |
|---|---|---|
| media | `src/media/` | The playback engine: demuxing, decoding, audio output and the clock, stills, upscaling |
| remote | `src/remote/` | The OSC, Art-Net, sACN and MIDI Show Control listeners |
| output | `src/output/` | Sharing: the mixer, and the Syphon, Spout and OMT outputs |
| ui | `src/ui/` | The window, key bindings, the session file, output windows |
| file | `crates/file/` | `.airsplice` files |
| omt, syphon, spout | `crates/omt/`, `crates/syphon/`, `crates/spout/` | The sharing protocols, sending and receiving |
| vp8 | `crates/vp8/` | A VP8 decoder in Rust |
| vendor | `vendor/` | Patched copies of upstream crates, each with a `PATCHED.md` |
| xtask | `xtask/` | `cargo xtask`: the Docker builds, packaging, and the remote control tool |

The standalone crates depend on nothing else in the repository, so other Airsplice tools use them too. The details are in the repository's architecture document.

## Why not FFmpeg

FFmpeg plays nearly everything and is the usual base for a player. This one uses Rust libraries instead, for three reasons:

- Demuxers and decoders parse untrusted input, the code where C media libraries have had most of their memory-safety bugs. Here containers, audio, AV1 and HEVC headers are parsed in Rust.
- Every dependency is a Cargo crate, so there is no system FFmpeg to match, and a Pi build is one `cargo build` in a container.
- The player drives the hardware decoders itself (VideoToolbox, the V4L2 request API), so frame timing, reordering and colour conversion are under its control.

Two parts are not Rust: software H.264 uses Cisco's [OpenH264](https://github.com/cisco/openh264) (C++, built from bundled source), and hardware decoding runs in the operating system's drivers.

The cost is coverage: FFmpeg decodes far more formats, and some of these crates are young.

## What it is built on

| Role | Library |
|---|---|
| Interface | [gpui](https://crates.io/crates/gpui) |
| Containers, most audio codecs | [symphonia](https://github.com/pdeljanov/Symphonia) |
| Opus | [ropus](https://github.com/0x4D44/ropus), a Rust port of libopus |
| AV1 | [rav1d](https://github.com/memorysafety/rav1d), a Rust port of dav1d |
| Software H.264 | [OpenH264](https://github.com/cisco/openh264) |
| Audio output, resampling | [cpal](https://github.com/RustAudio/cpal), [rubato](https://github.com/HEnquist/rubato) |
| macOS hardware video | VideoToolbox through [objc2](https://github.com/madsmtm/objc2) |
| Pi hardware video | Own V4L2 request-API backend, with [v4l2r](https://github.com/Gnurou/v4l2r) and the [cros-codecs](https://github.com/chromeos/cros-codecs) HEVC parser |
| Images | [image](https://github.com/image-rs/image), [gif](https://github.com/image-rs/image-gif) |
| Media keys, Now Playing | [souvlaki](https://github.com/Sinono3/souvlaki) |
| Upscaling | MetalFX through objc2; [wgpu](https://github.com/gfx-rs/wgpu) running a WGSL port of FSR 1 |
| Syphon | Own server on CoreFoundation and IOSurface, following the [Syphon framework](https://github.com/Syphon/Syphon-Framework) (BSD) |
| Spout | Own sender on Direct3D 11 through [windows](https://github.com/microsoft/windows-rs), following the [Spout SDK](https://github.com/leadedge/Spout2) by Lynn Jarvis (BSD 2-Clause) |
| OMT | Own sender and VMX encoder, ported from [libomtnet and libvmx](https://github.com/openmediatransport) (MIT, Copyright (c) 2025 Open Media Transport Contributors); DNS-SD through [mdns-sd](https://github.com/keepsimple1/mdns-sd) |
