---
title: Setting levels
weight: 3
description: Select channels in the Live view and set their intensity, color, position and other controls by hand in the programmer.
---

The **Live** view (Cmd-1) shows every channel as a tile. You select channels there and set them in the **programmer** on the right. What you set by hand stays on stage, over whatever the cues are doing, until you record it into a cue or clear it.

## Channel tiles

Each tile shows the channel's intensity as a percentage, or **Full**. A fixture that makes color shows its color. A moving head also shows its pan and tilt, and an Airsplice Player fixture shows its clip number.

## Select channels

| To | Do this |
|---|---|
| Select one channel | Click its tile |
| Add a channel to the selection, or take it away | Shift-click its tile |
| Select every channel | Cmd-A |
| Deselect | Escape, or click the empty space around the tiles, or click the one selected tile again |

Channels are selected with the mouse. There is no command line yet.

## Type a value

Every value in the programmer can be clicked and typed.

| You type | Meaning |
|---|---|
| `75` or `75%` | 75 percent |
| `33.5` | A percentage with a decimal |
| `full` | 100 percent |
| `92` on a clip or control channel | A level, 0 to 255. Any control with named ranges is typed as a level too |

Enter applies what you typed. Escape leaves the value as it was. Tab applies it and moves to the next value, and Shift-Tab to the previous one. A value that does not fit is refused, and the status bar says what the field takes.

With channels selected and no field open, typing a number sets their intensity, as on a desk's keypad: `5` `0` Enter is 50%.

Typed fields add and delete at the end only. There is no cursor movement.

## Intensity

A slider, and buttons for **Out**, **50** and **Full**. The keys F and O set the selected channels to full and out.

## Color

Fixtures that make color get a color section with three ways to work, picked at its top:

| Mode | What you get |
|---|---|
| Swatches | White, Red, Amber, Yellow, Green, Cyan, Blue, Magenta and Lavender |
| HSV | A saturation and brightness square with a hue strip, plus typed hue (0 to 360), saturation and brightness (0 to 100), and a hex color such as `#FF8000` |
| RGB | A slider for each emitter |

An RGBW fixture makes the part of a color that red, green and blue share with its white emitter. A fixture with cyan, magenta and yellow filters has those set instead.

## Position

Moving heads get a pad for pan and tilt.

- Drag the handle to move it from where it is.
- Hold Shift while dragging for fine moves.
- Click elsewhere on the pad to jump there.
- Up is more tilt.
- **Center** points the head straight.

## Named ranges

A control whose type names its ranges, such as the Airsplice Player's Control or a gobo wheel, has a button for each range (Loop, Pause, Stop, and so on). A button sets the middle of its range.

## Everything else

Anything else a fixture has, such as zoom, focus or a strobe, has a slider.

## One control for many fixtures

Intensity, color, pan and tilt act on every selected fixture that has them, whatever its type calls them. One Intensity dims a dimmer's "Dimmer" and an LED's "Intensity" together, and color reaches every pixel of a bar. The same goes for the player's Clip, Control and Volume. Other controls are set by name, on the selected fixtures that have a control of that name.

## What the colors of values mean

| Color | Meaning |
|---|---|
| Red | Set by hand (in the programmer) |
| Blue | Raised by the active cue |
| Green | Lowered by the active cue |
| Purple | Carried on from an earlier cue |

## With nothing set

A fixture that nothing has set is dark, with its colors full, so raising its intensity gives white. Moving heads point straight. Any other control sits at the default its type gives it.

## Clear, Record and Update

The foot of the programmer says how many values are set by hand, and has three buttons.

| Button | Key | Does |
|---|---|---|
| Clear | Cmd-Backspace | Drops everything set by hand. The stage goes back to what the cues say |
| Update | Cmd-U | Adds what you set to an existing cue. The button names the cue |
| Record | Cmd-R | Stores what you set as a new cue |

Record and Update are described under [Cues and playback]({{< relref "/docs/lighting/cues" >}}).

{{< callout type="info" >}}
Clear is not the same as Release. Clear drops what you set by hand. Release, in the playback bar, fades the cue list out. Neither changes any cue.
{{< /callout >}}
