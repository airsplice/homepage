---
title: "Graphics"
weight: 2
app: "graphics"
accent: "#f179d1"
accentInk: "#b0268f"
repo: "https://github.com/airsplice/graphics"
version: "0.2.0"
tagline: "Broadcast graphics, played from a rundown."
description: "Airsplice Graphics makes lower thirds, titles, tickers, clocks and scoreboards as templates, and plays them from a rundown with their transparency over OMT, Syphon and Spout."
lede: "Design a template once, fill it in for each item of the rundown, and take it to air. Preview shows what program will be before you take it."
platforms: "macOS, Linux and Windows."
sends: ["OMT", "Syphon", "Spout", "Fill and key"]
takes: ["OSC", "MIDI Show Control", "MIDI notes"]
features:
  - title: "Design"
    text: "Templates are layers of text, shapes, images, tickers and clocks, drawn on a canvas that works as design apps do. Start from a lower third, a title, a ticker, a clock or a scoreboard."
  - title: "Playout"
    text: "The rundown lists items, each a template filled in. Take puts the cued item on air and cues the next. Items sit on layers, so a new lower third replaces the last while the clock stays."
  - title: "Preview and program"
    text: "Preview shows what program will be once you take: everything on air stays, except what is going out. Update Live changes a graphic on air without playing it in again."
  - title: "Data feeds"
    text: "A graphic can read a cell of a CSV, XLSX or ODS file, or a value in a JSON file. The file is watched: when it changes, every graphic reading it changes too."
  - title: "Outputs with alpha"
    text: "Over OMT, Syphon and Spout with transparency, or as a fill and key pair for switchers that key from two sources, or full screen on another display."
  - title: "Remote control"
    text: "Take, cue, out and set a field over OSC. MIDI Show Control and plain MIDI notes work too, so a controller's pads can take graphics."
shots:
  - src: "graphics-main.png"
    alt: "Airsplice Graphics in Playout: the rundown, preview and program, and the item's fields"
  - src: "graphics-design.png"
    alt: "The Design tab: templates, layers and a full-screen headline on the canvas"
start: |
  git clone https://github.com/airsplice/player
  git clone https://github.com/airsplice/graphics
  cd graphics
  cargo run --release
startNote: "Graphics builds against crates in the player's repository, checked out beside it."
---
