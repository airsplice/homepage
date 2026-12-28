---
title: "Player"
weight: 1
app: "player"
accent: "#c9ff45"
accentInk: "#4b7300"
repo: "https://github.com/airsplice/player"
# From the app's Cargo.toml: change it here when the app is released again.
version: "0.7.0"
tagline: "Video and music playback for shows."
description: "Airsplice Player plays video, music and stills from a playlist, full screen on any number of displays, and takes cues over OSC, DMX and MIDI Show Control."
lede: "A playlist, tabs to cut between, and the picture full screen on as many displays as you plug in. Seeks land on the exact time asked for, and the next entry is cued in the background, so moving on is instant."
platforms: "macOS, Linux (including the Raspberry Pi 5) and Windows."
sends: ["Syphon", "Spout", "OMT"]
takes: ["OSC", "Art-Net", "sACN", "MIDI Show Control"]
features:
  - title: "Playlist and tabs"
    text: "Drop files or folders anywhere in the window. Folders stay in sync with the disk. Open up to 8 entries in background tabs, each paused on its first frame, and cut between them."
  - title: "External outputs"
    text: "The picture full screen on any number of displays, including the one the controls are on. An output comes back by itself when its display is reconnected."
  - title: "Dissolves"
    text: "Entries can dissolve instead of cutting: both keep playing while the new one fades in and the sound crossfades. A playlist file can give each entry its own length."
  - title: "Remote control"
    text: "Show software plays clips over OSC. A lighting desk patches the player like a media server over Art-Net or sACN, or sends MIDI Show Control."
  - title: "Sharing"
    text: "What is on screen goes to other apps over Syphon on macOS and Spout on Windows, and across the network, with sound, over OMT."
  - title: "Picks up where you left it"
    text: "The playlist, tabs, positions, volume and layout come back, paused, on the next launch. Stills show for a set time, and animated GIF and WebP play and scrub like video."
shots:
  - src: "player-main.png"
    alt: "Airsplice Player with a playlist on the left, three tabs open and a title card playing"
start: |
  git clone https://github.com/airsplice/player
  cd player
  cargo run --release
---
