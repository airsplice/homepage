---
title: Project files
weight: 9
description: How Airsplice Graphics saves projects in .airsplice files, with every key of the graphics section and an example.
---

A project is the templates, the rundown, the data feeds and the canvas size. Save writes it into an `.airsplice` file, a YAML document that every Airsplice tool shares, under the key `graphics`.

## New, open and save

| Command | Key | Does |
|---|---|---|
| New Project | Cmd-N | an empty project with a 1920×1080 canvas |
| Open | Cmd-O | opens an `.airsplice` file |
| Samples | | opens the [samples]({{< relref "/docs/graphics/samples" >}}) |
| Save | Cmd-S | writes the project to its file, or asks where the first time |
| Save As | Cmd-Shift-S | writes it to a new file; `.airsplice` is added to a name without it |

Replacing a project that has unsaved changes asks first. Opening a project starts with nothing on air. The title bar shows Edited while there are changes that are not in the file.

### What is kept without saving

The project being worked on is kept between launches in the configuration folder (`~/Library/Application Support/airsplice-graphics` on macOS), along with this computer's settings. Quitting loses nothing, even for a project that has never been saved to a file.

| Kept in | What |
|---|---|
| the `.airsplice` file | the canvas size, templates, rundown and feeds |
| this computer's settings | which outputs are on and their name, full-screen displays, the monitors' arrangement, Advance after take, Over program, remote control, panel sizes |

Settings do not travel with the file. On another computer, switch the outputs and remote control on again.

## One file for the whole show

Every Airsplice tool reads and writes `.airsplice` files.

| Key | Holds |
|---|---|
| `player` | the player's playlist |
| `graphics` | this project |
| `lighting` | the lighting show |
| `display` | the monitors |

Each tool opens its own section and keeps the others, and any key it does not know, when it saves. So one file carries the whole show and can be opened in every tool. See [The .airsplice file]({{< relref "/docs/airsplice-file" >}}) and [Working together]({{< relref "/docs/working-together" >}}).

### Versions

The file and each section have a `version`. A section from a newer version is refused, not misread, and that is reported before anything else in it is read. The `graphics` section's version is 1. It changes only when one of its keys changes meaning or shape; adding an optional key does not change it.

A file without `graphics` in it is not opened. Saving over a file that cannot be read as an `.airsplice` file leaves it alone, so nothing in it is lost.

## Example

```yaml
version: 1
graphics:
  version: 1
  width: 1920
  height: 1080
  templates:
  - id: t1
    name: Lower third
    layers:
    - name: Bar
      shape:
        fill:
          solid: '#141A26E6'
        radius: 6
      frame: {x: 120, y: 820, w: 900, h: 150}
      in: {kind: wipe_right, duration: 0.5, easing: ease_out}
      out: {kind: fade, duration: 0.3, easing: linear}
    - name: Name
      text:
        text: '{Name}'
        style: {size: 54, weight: 700, color: '#FFFFFFFF', align: left, valign: middle}
      frame: {x: 160, y: 832, w: 840, h: 70}
    fields:
    - name: Name
      default: Name
  rundown:
  - id: 1
    name: Ada Lovelace
    template: t1
    fields:
      Name: Ada Lovelace
    layer: 1
    hold: 8
  feeds:
  - name: Scores
    path: scores.csv
```

## The `graphics` section

| Key | Meaning |
|---|---|
| `version` | the section's version, 1 |
| `width`, `height` | the canvas, in pixels |
| `templates` | the graphics to fill in |
| `rundown` | the items to play, in order |
| `feeds` | data files fields can read |

## Templates

| Key | Meaning |
|---|---|
| `id` | unique in the project; items refer to it |
| `name` | its name |
| `layers` | drawn bottom first |
| `fields` | the names its text uses (`{Name}`), each with a `name` and a `default` |

### Layers

| Key | Meaning |
|---|---|
| `name` | the layer's name |
| `frame` | `x`, `y`, `w`, `h` in canvas pixels from the top left |
| `opacity` | optional, 0 to 1; 1 when absent |
| `hidden` | optional; true when the layer is not drawn |
| `locked` | optional; true when the layer is not picked on the canvas |
| `in`, `out` | optional animations; a cut when absent |
| one of `text`, `shape`, `image`, `ticker`, `clock` | what the layer is |

| Kind | Holds |
|---|---|
| `text` | `text` (with placeholders) and a `style` |
| `shape` | `fill` (a paint), and optionally `form`, `radius` (a rectangle's corners) and `stroke: {paint, width}` |
| `image` | `path` (a PNG, JPEG, WebP, GIF or SVG file) and `fit` (`contain`, `cover` or `stretch`) |
| `ticker` | `items` (`lines: text`, one item a line, or `feed: Feed:ref`), a `style`, `speed` (pixels a second) and a `separator` |
| `clock` | `clock` (`time_of_day: {format}`, `countdown: {seconds, format}` or `count_up: {format}`) and a `style` |

### Paints and colors

A paint is `solid: color`, or `gradient: {from, to, angle}`. The angle is in degrees: 0 runs left to right, 90 top to bottom.

Colors are written `#RRGGBBAA`. `#RRGGBB` is read as opaque.

A shape's `stroke` is drawn inside the edge. Files from before gradient outlines have `color` in place of `paint`, read as solid.

### Shape forms

| `form` | Is |
|---|---|
| absent | `rectangle` |
| `ellipse` | an ellipse |
| `line` | a line from the frame's top left to its bottom right, or with `{flip: true}` from its bottom left to its top right; drawn with its `stroke` |
| `polygon: {sides}` | a regular polygon, pointing up |
| `star: {points, inner}` | a star; `inner` is 0 to 1, how far out the inner corners are |
| `parallelogram: {slant}` | `slant` is the pixels its top edge sits right of its bottom, left when negative |

Each fills its frame.

### Styles

| Key | Meaning |
|---|---|
| `size` | pixels |
| `weight` | 100 to 900; 400 (regular) when absent |
| `color` | a color, or `gradient: {from, to, angle}` across the text's box |
| `align` | `left`, `center` or `right` |
| `valign` | `top`, `middle` or `bottom` |
| `font` | optional: a family; absent for the system's sans serif |
| `italic` | optional |
| `shadow` | optional: `{color, dx, dy, blur}` |
| `sizing` | optional, for text and clocks (below) |

| `sizing` | The box |
|---|---|
| absent | a fixed box, the frame: text wraps to its width and is cut at its edges |
| `auto_width` | on its lines as typed, as wide and high as the text, pinned in the frame by `align` and `valign` |
| `auto_height` | wrapped to the frame's width, as high as the text, pinned by `valign` |

### Clock formats

A clock's format uses `HH` or `H` (hours), `hh` or `h` (12-hour), `mm` or `m`, `ss` or `s`, `f` (tenths) and `a` (AM or PM). Anything else is written as it is.

### Animations

| Key | Meaning |
|---|---|
| `kind` | one of the kinds below |
| `duration` | seconds |
| `delay` | optional, seconds |
| `easing` | `linear`, `ease_out`, `ease_in` or `ease_in_out` |

| `kind` | In the inspector |
|---|---|
| `cut` | Cut |
| `fade` | Fade |
| `slide_left`, `slide_right`, `slide_up`, `slide_down` | Slide from left, from right, from top, from bottom |
| `wipe_right`, `wipe_left`, `wipe_down`, `wipe_up` | Wipe right, left, down, up |
| `scale` | Scale |

## Rundown

| Key | Meaning |
|---|---|
| `id` | unique in the project |
| `name` | its name |
| `template` | the `id` of the template it fills in |
| `fields` | each field's value, with placeholders |
| `layer` | the playout layer it goes on, from 1 |
| `hold` | optional: seconds after it is in that it goes out by itself |
| `on_take` | `clear` to take everything else out when it is taken; left out, it replaces what is on its layer |

## Feeds

| Key | Meaning |
|---|---|
| `name` | what placeholders call it: `{Scores:B2}` |
| `path` | a CSV, JSON, XLSX or ODS file; relative paths are from the project file's folder |
| `sheet` | a spreadsheet's sheet; absent for the first |

Saving a project to a new place reads the feeds again, since relative paths follow the file.
