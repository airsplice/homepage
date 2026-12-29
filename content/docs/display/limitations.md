---
title: Limitations and development
weight: 30
description: What Display does not do yet, and how to build and test it.
---

## Known limitations

- No NDI yet.
- On Windows, OMT sources full screen are tested on Windows 11 by the project's system test. Building on Windows itself has not been tried: the builds tested were made on Linux.
- A source with transparency, such as Graphics' output, is uploaded to the GPU as a full picture every frame, on every system, so it costs more processor time than opaque video. On Linux and Windows, opaque video is converted to RGB on the GPU.
- Spout has been type-checked for Windows but not run.
- Syphon and OMT have been tested against the Player's own senders and the protocol, not yet with other apps by eye.
- Sound is resampled simply (linear), which is fine for monitoring.

## Working on Display

The Player's repository must be checked out beside Display's, as `player`. The protocol crates are used from it by path.

```sh
cargo test                  # tests on this machine
cargo clippy --all-targets  # lints
```

`cargo xtask bundle` builds a release and packages it in `target/bundle`: `Airsplice Display.app` on macOS (signed for that Mac only), and on Linux a `bin` and `share` tree with the desktop entry and icons, to copy into `~/.local` or `/usr/local`.

How the code is laid out, the Linux checks in Docker and the checks to run before a push are in the repository's [development](https://github.com/airsplice/display/blob/main/docs/development.md) and [architecture](https://github.com/airsplice/display/blob/main/docs/architecture.md) notes.
