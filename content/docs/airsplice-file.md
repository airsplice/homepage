---
title: The .airsplice file
weight: 70
description: The YAML file every Airsplice tool reads and writes, and how one file holds the whole show.
---

Every Airsplice tool saves to an `.airsplice` file. It is YAML, and one file can hold a whole show: each tool's part sits under its own key, and the same file can be opened in every tool.

## One file for the whole show

| Section | Tool | Holds |
|---|---|---|
| `player` | Player | the playlist |
| `graphics` | Graphics | the graphics project |
| `lighting` | Lighting | the lighting show |
| `display` | Display | which monitor shows what |

Each tool opens its own section and keeps the others when it saves. To build a file for a whole show, save from one tool, then open that file in the next tool and save there.

A tool opening a file without its own section says so and does not open it.

## An example

```yaml
version: 1
player:
  version: 1
  playlist:
    name: Stage Left
    dissolve: 1
    entries:
    - intro.mp4
    - path: slides/title.png
      dissolve: 2.5
    - path: /media/talk.mp4
      dissolve: 0
graphics:
  version: 1
  width: 1920
  height: 1080
lighting:
  version: 1
  output:
    protocol: artnet
  cues:
  - number: 1
    label: Preset
    fade: 3
display:
  version: 1
  outputs_on: true
  monitors:
  - display: Display 2
    id: 37D8832A-2D66-02CA-B9F7-8F30A301B230
    source: syphon:Airsplice Graphics
```

## Versions

The file has a `version`, a whole number from 1. Each section has its own `version` too.

- A version changes only when an existing key changes meaning or shape. Adding an optional key does not change it.
- A tool refuses a file or a section with a newer version than it knows, and says so before reading anything else in it.
- A tool writes the newest version it knows.
- A section without a `version` is version 1.

## Keys a tool does not know

A tool that rewrites a file keeps every key it does not know, at the top level and inside sections and entries. So tools can add their own data without breaking each other, and you can keep notes of your own in the file under a key of your own.

## The `player` section

| Key | Meaning |
|---|---|
| `version` | the section's version, 1 |
| `playlist` | the playlist |

The playlist:

| Key | Meaning |
|---|---|
| `name` | what a Player with the playlist open shares its outputs as; optional |
| `entries` | the entries, in play order |
| `dissolve` | seconds each entry dissolves in over, unless it gives its own |

An entry is a path, or a mapping:

| Key | Meaning |
|---|---|
| `path` | the file; required |
| `dissolve` | seconds this entry dissolves in over; 0 cuts to it |

Without a `dissolve` on the entry or the playlist, the Player's own setting applies. Paths are relative to the file's folder, or absolute. Relative paths use `/` on every system.

## The other sections

Each tool's section is described with that tool:

- `graphics`: see [Graphics]({{< relref "/docs/graphics" >}})
- `lighting`: see [Lighting]({{< relref "/docs/lighting" >}})
- `display`: see [Show files]({{< relref "/docs/display/show-files" >}})

## Working with the file

Because the file is plain text, it can be read, compared between versions and kept in version control. Media is not inside it: a playlist names files by path, so keep the media beside the file, or in the same place on every computer.

## Saving from several tools

Each tool saves only its own section, so the tools can all have one show open and save in any order. A tool that saves writes a small file beside the show, named after it with `.lock` on the end (`spring.airsplice.lock`). It is how the tools take turns when two save at the same moment, so that neither loses the other's changes. It holds nothing, it is safe to delete while no tool is saving, and it need not be kept in version control or copied with the show.
