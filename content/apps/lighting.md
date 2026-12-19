---
title: "Lighting"
weight: 3
app: "lighting"
accent: "#ffd45a"
accentInk: "#8a6500"
repo: "https://github.com/airsplice/lighting"
version: "0.3.0"
tagline: "A cue-based lighting console."
description: "Airsplice Lighting is a lighting console that works the way theatre consoles do: channels, a tracking cue list, GO and BACK. It sends DMX over Art-Net, sACN or USB, and drives Philips Hue lights."
lede: "Patch fixtures to channel numbers, set levels by hand, record cues, and press GO. Meant to be easy to start with, and to behave as a theatre desk does once you know one."
platforms: "macOS, Linux and Windows."
sends: ["Art-Net", "sACN", "USB DMX", "OSC", "MIDI Show Control", "Philips Hue"]
takes: []
features:
  - title: "A tracking cue list"
    text: "A cue stores only what it changes, and everything else carries on from the cues before. Recording never changes later cues, so editing one look cannot ruin the rest of the show."
  - title: "656 fixtures"
    text: "From 138 manufacturers, from the Open Fixture Library, shipped with the console. Import GDTF files, or make a type of your own."
  - title: "DMX three ways"
    text: "Art-Net or sACN, 40 times a second, to every device or to one node. Or one universe from a USB interface: an Enttec DMX USB Pro or an Open DMX cable."
  - title: "Philips Hue"
    text: "Pair with a bridge and patch its lights like any other fixture. Send them one at a time, or stream to an entertainment area as fast as DMX."
  - title: "Cues fire the rest"
    text: "A cue can send OSC and MIDI Show Control as it goes, so GO plays a clip in the Player or takes a graphic along with the lights."
  - title: "Picks up where you left it"
    text: "The show is kept between launches, and so is the stage: the cue you were in, levels set by hand, the grand master and Blackout."
homeShot: "lighting-patch.png"
shots:
  - src: "lighting-live.png"
    alt: "Airsplice Lighting with the demo show in its second cue: the cue list, channels at their levels and the programmer"
  - src: "lighting-patch.png"
    alt: "The Patch tab, with the fixture library and the patched fixtures"
start: |
  git clone https://github.com/airsplice/player
  git clone https://github.com/airsplice/lighting
  cd lighting
  cargo run --release
startNote: "Lighting builds against crates in the player's repository, checked out beside it. On an empty show the console offers the demo show: six dimmers, four RGBW washes, two moving heads and three cues."
---
