---
title: Show files
weight: 20
description: Saving which monitor shows what, and the display section of an .airsplice file.
---

A show file records which source each monitor shows, the sound source, and whether the outputs are on.

## Saving and opening

- **File > Save** (Cmd-S, or Ctrl-S) writes the show to an `.airsplice` file.
- **Open** (Cmd-O) puts a show back.
- **Save As** picks a new file.

The show's name follows the app's in the title bar, with Edited after it while there are changes not yet saved.

## Moving a show to another computer

A monitor is saved as it is listed ("Main display", "Display 2") and by its id on the computer that saved it. When a show is opened, each monitor is found by its id, or else by how it is listed. So a show moves to another computer with its monitors in the same order.

Monitors in the show that are not connected are kept in the file, and the status bar says how many. The audio device belongs to the computer and is not in the show.

## The `display` section

Display's part of an [`.airsplice` file]({{< relref "/docs/airsplice-file" >}}) is the `display` section:

```yaml
version: 1
display:
  version: 1
  outputs_on: true
  sound: omt:STAGE-MAC (Airsplice Player)
  monitors:
  - display: Main display
    id: 1E2A3B4C-0000-1111-2222-333344445555
    source: omt:STAGE-MAC (Airsplice Player)
  - display: Display 2
    id: 37D8832A-2D66-02CA-B9F7-8F30A301B230
    source: syphon:Airsplice Graphics
    adjust:
      fit: fill
      rotate: 90
      mirror: true
      zoom: 0.95
      x: 0.01
      corners: [[0, 0], [-0.02, 0.01], [0, 0], [0, 0]]
```

| Key | Meaning |
|---|---|
| `version` | the section's version, 1 |
| `outputs_on` | whether the outputs are on; on when left out |
| `sound` | the source whose sound plays; none when left out |
| `monitors` | each monitor showing a source |

A monitor:

| Key | Meaning |
|---|---|
| `display` | how it is listed: `Main display`, `Display 2` and so on |
| `id` | its id on the computer that saved the show |
| `source` | what it shows |
| `adjust` | how the picture is placed on it; as it comes when left out |

An adjustment lists only what differs from a picture as it comes:

| Key | Meaning |
|---|---|
| `fit` | `fit` (all of the picture, the default), `fill` (cover the monitor, cut the edges) or `stretch` |
| `rotate` | clockwise, in degrees: 0, 90, 180 or 270 |
| `mirror`, `flip` | swapped left to right, top to bottom |
| `zoom`, `width`, `height` | size, where 1 is as fitted; 0.1 to 4 |
| `x`, `y` | moved right and down, as a fraction of the monitor |
| `corners` | how far each corner is pulled, as fractions of the monitor: top left, top right, bottom right, bottom left |

A source is its kind and name:

| Kind | Written as |
|---|---|
| OMT | `omt:` then the sender as listed, `HOSTNAME (Name)` |
| Syphon | `syphon:` then the server as listed |
| Spout | `spout:` then the sender's name |

A file without a `display` section is not opened. A section from a newer version is refused, not misread.
