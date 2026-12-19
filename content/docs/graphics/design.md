---
title: Designing templates
weight: 3
description: Build templates in the Design tab from text, shapes, images, tickers and clocks, with fields to fill in and animations in and out.
---

A template is a graphic to fill in and play. It is made of layers drawn bottom first: text, shapes, images, tickers and clocks. The Design tab (Cmd-1) has the templates and layers lists on the left, the canvas with its toolbar in the middle, and the inspector on the right. Cmd is Ctrl on Linux and Windows.

## Templates

Make a template from the + beside Templates.

| Choice | Makes |
|---|---|
| Lower third, Title, Ticker, Clock, Scoreboard | a ready-made template laid out for the project's canvas |
| Blank | an empty template |
| From samples | opens the [samples]({{< relref "/docs/graphics/samples" >}}) |

Double-click a template to rename it. Right-click it to rename, duplicate or delete it. With no layer selected, the inspector shows the template's name, the canvas size and the template's fields with their defaults.

## The canvas

The canvas works as design apps do.

| Do | To |
|---|---|
| Pick a tool above the canvas, then drag | draw a new layer |
| Click, Shift-click, or drag across empty canvas | select layers |
| Drag a layer, or one of its eight handles (Shift keeps the shape) | move or resize it; edges and centres snap to the canvas and other layers |
| Drag either end of a line (Shift: in steps of 45 degrees) | move that end; a line is picked along its length |
| Arrow keys (Shift: ten pixels) | nudge |
| Double-click text, or press Enter | edit it where it is |
| Cmd-L, Cmd-E, Cmd-R, the toolbar, or the Format menu | align the selected text left, centre or right in its box; the box stays |
| Delete, Cmd-D, Cmd-C, Cmd-V | delete, duplicate, copy, paste layers |
| Cmd-] and Cmd-[ (with Shift: all the way) | bring forward, send back |
| Right-click | the same, from a menu |
| Escape | go back to the Select tool, or select nothing |

### Tools

| Key | Tool |
|---|---|
| V | Select |
| T | Text |
| R | Rectangle |
| O | Ellipse |
| L | Line |
| I | Image |
| K | Ticker |
| C | Clock |

Polygon, Star and Parallelogram are in the arrow beside the shape tool. They have no keys. The + beside Layers adds a layer of any kind without drawing it.

### Zoom

Zoom from the toolbar's Zoom menu, from the View menu, or with Cmd-= (in), Cmd-- (out) and Cmd-0 (fit).

### Panels

The panels' edges drag to make them wider or narrower, and the line under the templates list drags to give it more or less room. Double-click an edge for its usual size. The sizes are kept.

### Undo

Cmd-Z undoes the last change to the project (a field set, a layer moved, an item added), up to 200 of them. Cmd-Shift-Z redoes. What is on air is not undone.

## Layers

The layers list shows each layer's kind, with an eye to hide it and a lock to keep it from being picked. Drag to restack, double-click to rename. A hidden layer is not drawn, on the canvas or on air.

The inspector sets the rest. Every layer has these:

| Row | Sets |
|---|---|
| Name | the layer's name |
| Position (X, Y) and Size (W, H) | where it is and how big, in canvas pixels from the top left. Drag a label such as X across to change the number. |
| Align | one layer: moves it to the canvas's edges or centre. Several layers: lines them up with each other. Three or more can also be spaced evenly across or down. |
| Opacity | 0 to 100 percent |
| Animation | how it comes in and goes out (below) |

The buttons at the top of the inspector bring the selection to the front, send it to the back, duplicate it and delete it.

## Text

Text works as in design apps.

- Clicked out with the text tool, the box is as wide as what is typed.
- Drawn out, it wraps to the width drawn and is as high as its lines.

The inspector's Box row switches between the three ways a box follows its text:

| Box | Behaviour |
|---|---|
| Auto width | on its lines as typed, as wide and high as the text |
| Auto height | wrapped to the box's width, as high as the text |
| Fixed size | the box as drawn: text wraps to its width and is cut at its edges |

A box sized to its text stays pinned by the text's alignment (left, centre or right; top, middle or bottom), so a longer value grows the way the text is aligned, on the canvas and on air. Selecting, snapping, lining up and the inspector's position and size all use the text's own box. Dragging a side handle of auto-width text wraps it to that width. Dragging its top or bottom fixes the box.

### Type

| Row | Sets |
|---|---|
| Font | a font from those on the computer, shown in its own face. System is the system's sans serif. |
| Style | the weight (Thin to Black, 100 to 900) and the size in pixels (1 to 2000) |
| Bold, Italic | toggles |
| Left, Centre, Right | the text's alignment in its box |
| Top, Middle, Bottom | its vertical alignment |
| Color | one color from the picker (Solid), or a Gradient with From, To and Angle |
| Shadow | off or on, with a Color, an Offset (X and Y, -500 to 500 pixels) and a Blur (0 to 500 pixels; 0 is a hard shadow) |

A gradient's angle is in degrees: 0 runs left to right, 90 top to bottom.

### Editing text

Editing text on the canvas and typing in the panels work as text does anywhere on the computer: click, drag, Shift-click, double-click and triple-click to select; Option (Ctrl on Windows and Linux) for words and Cmd for lines; cut, copy, paste; accents and the emoji picker.

| Where | Keys |
|---|---|
| On the canvas | Enter starts a new line. Escape or Cmd-Enter finishes. |
| In the panels | The canvas shows a value as it is typed. Enter (Cmd-Enter where a field takes several lines) or leaving the field sets it. Escape puts back what it held. |

A number typed outside the range a field takes is refused.

## Fields

Text with `{Name}` in it shows the value an item gives Name. A template's fields are the names its text uses, and each has a default. The defaults are set in the inspector, under Fields.

| Placeholder | Shows |
|---|---|
| `{Name}` | the item's value for the field Name |
| `{Feed:ref}` | a value from a [data feed]({{< relref "/docs/graphics/data" >}}), such as `{Scores:B2}` |
| `{{` and `}}` | a brace |

Placeholders work in text, in ticker items and in item fields alike, so a field's value can itself read a feed. A field the item has no value for shows nothing. A feed value that cannot be found is left as written, so the mistake shows.

On the canvas, values that come from fields are marked and named when the pointer is over them. The field button above the canvas turns the marks off. While text is edited, each `{Name}` is a token: the caret and Backspace take it whole. Insert field, above the canvas, puts an existing field in, or makes a new one.

## Shapes

A shape is a rectangle, ellipse, line, polygon, star or parallelogram. Each fills its frame. The inspector's Shape row changes one into another.

| Shape | Its own settings |
|---|---|
| Rectangle | Corners: the corner radius in pixels |
| Ellipse | none |
| Line | drawn with its outline, from one corner of its frame to the opposite one |
| Polygon | Sides (3 to 100), pointing up |
| Star | Points (3 to 100) and Inner (5 to 100 percent: how far out the inner corners are) |
| Parallelogram | Slant: pixels its top edge sits right of its bottom, left when negative |

Fill and Outline are each one color or a gradient, set the same way as text color. Outline is switched on or off and has a Width. The outline is drawn inside the shape's edge.

## Images

An image layer shows a PNG, JPEG, WebP, GIF or SVG file. SVG is drawn sharp at any size. A GIF shows its first frame. Choose the file in the inspector and set Fit:

| Fit | Does |
|---|---|
| Contain | all of it, as large as fits, keeping its shape |
| Cover | the whole frame, keeping its shape, cut at the edges |
| Stretch | the whole frame, stretched |

## Tickers

A ticker scrolls its items right to left through its frame, one after another, repeating.

| Row | Sets |
|---|---|
| Items | Typed (one item a line, with placeholders) or From a feed |
| Feed and Column | for a ticker from a feed: the feed, and a column letter or heading. See [Data feeds]({{< relref "/docs/graphics/data" >}}). |
| Speed | pixels a second, 1 to 5000. A new ticker has 120. |
| Between | what is drawn between items. A new ticker has a bullet with spaces around it. |
| Type and Shadow | as for text, without left, centre and right |

From a feed is available once the project has a feed.

## Clocks

| Shows | Does |
|---|---|
| Time of day | the computer's local time |
| Countdown | counts down from a number of seconds (From, 0 to 359999) to 0 and holds there. It starts when the item is taken. |
| Count up | counts up from 0, from when the item is taken |

The Format row says how the time is written. The arrow beside it offers common formats.

| Token | Is |
|---|---|
| `HH`, `H` | hours, 00 to 23 (a timer's whole hours), two digits or as few as needed |
| `hh`, `h` | hours on a 12-hour clock, 1 to 12 |
| `mm`, `m` | minutes |
| `ss`, `s` | seconds |
| `f` | tenths of a second |
| `a` | AM or PM |

Anything else is written as it is. A timer's biggest unit holds the rest: a 70 minute countdown in `mm:ss` reads 70:00. A countdown shows a second until it has fully passed, so 10 seconds reads 10 for its first second.

| Format | Example |
|---|---|
| `HH:mm` | 13:05 |
| `HH:mm:ss` | 13:05:09 |
| `h:mm a` | 1:05 PM |
| `m:ss` | 4:59 |
| `mm:ss` | 04:59 |
| `H:mm:ss` | 0:04:59 |

A clock has the same Type, Box and Shadow rows as text.

## Animation in and out

Each layer has a motion for coming in and one for going out.

| Motion | Does |
|---|---|
| Cut | appears at once |
| Fade | fades in or out |
| Slide from left, right, top, bottom | moves in from (or out to) that edge of the screen |
| Wipe right, left, down, up | is revealed (or hidden) across its box |
| Scale | grows from (or shrinks to) its centre |

Each motion other than Cut has:

| Row | Sets |
|---|---|
| Duration | its length in seconds (up to 60) |
| Delay | seconds after the take before it starts, to stagger layers (up to 60) |
| Easing | Linear, Ease out, Ease in, or Ease in and out |

A wipe on text sized to itself crosses the text, not the frame it was drawn in.

Play the template's animation on the canvas from the toolbar, from the inspector's Animation heading, or with View > Play the Animation. It plays in, stays a second, and plays out.
