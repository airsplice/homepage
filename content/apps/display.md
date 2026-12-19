---
title: "Display"
weight: 4
app: "display"
accent: "#62d6ff"
accentInk: "#0a76a6"
repo: "https://github.com/airsplice/display"
version: "0.2.0"
tagline: "Any source, full screen, on any monitor."
description: "Airsplice Display shows video sources full screen on the monitors you choose: OMT senders on the network, and Syphon or Spout apps on the same computer."
lede: "Each monitor gets a card. Pick its source from the menu, and the picture is full screen on it. That is the whole app."
platforms: "macOS, Linux (including the Raspberry Pi 5) and Windows."
sends: []
takes: ["OMT", "Syphon", "Spout"]
features:
  - title: "Sources find themselves"
    text: "OMT senders on the network, Syphon apps on a Mac and Spout apps on a PC are listed as they appear, with a dot that lights while one is being received."
  - title: "A source for each monitor"
    text: "Every connected monitor shows its own source, black around a picture of another shape. One switch turns all outputs off and on."
  - title: "Comes back by itself"
    text: "Choices are kept by each monitor's id. Unplug a monitor and plug it back in, or quit a sender and start it again, and the picture returns."
  - title: "Sound from one source"
    text: "OMT carries sound. Play one source's on the system output or a chosen device, about 60 ms behind arrival to ride out the network."
shots:
  - src: "display-main.png"
    alt: "Airsplice Display: the player found as an OMT source and shown on the main display"
start: |
  git clone https://github.com/airsplice/player
  git clone https://github.com/airsplice/display
  cd display
  cargo run --release
startNote: "Display builds against crates in the player's repository, checked out beside it."
---
