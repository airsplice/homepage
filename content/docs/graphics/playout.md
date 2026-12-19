---
title: The rundown and playout
weight: 4
description: Fill templates in as rundown items, preview them, take them to air and out, and update a graphic while it is live.
---

The Playout tab (Cmd-2) is where a show is run. The rundown on the left lists items, each a template filled in. Preview and Program are in the middle, with the Take, Out, Skip and All out buttons. The cued item's settings and fields are on the right. Cmd is Ctrl on Linux and Windows.

## Rundown items

Add an item from the + beside Rundown and pick its template. The new item goes after the selected one, on the same playout layer, with the template's default values.

| Do | To |
|---|---|
| Click an item | cue it |
| Double-click an item | take it |
| Drag an item | move it in the rundown |
| Right-click an item | Take, Take out, Rename, Duplicate, Delete |

Deleting an item that is on air removes it from air at once.

Each row has a light:

| Light | Means |
|---|---|
| Green | cued: the selected item, the next to take |
| Red | on air |
| Amber | going out |

A row marked Changed is on air with values other than the ones the item has now. A row marked Template missing refers to a template that is no longer in the project.

## The cued item

The selected item is cued. Its panel has:

| Row | Sets |
|---|---|
| Name | the item's name in the rundown |
| Layer | the playout layer it goes on, 1 to 99, 1 at the bottom |
| Out after | seconds after it is in that it goes out by itself, up to 86400. Empty or 0, it stays on. |
| On take | Replace layer n: it takes the place of what is on its layer. Clear all: it takes everything else out. |
| Fields | a value for each of the template's fields |

A field's value can hold placeholders, so an item can read a [data feed]({{< relref "/docs/graphics/data" >}}): `{Scores:B2}`.

## Preview and Program

Preview shows the cued item's fields as they are typed. Take puts on air what Preview shows, typed values included.

Preview shows what Program will be once Take puts the item on air: everything on air stays, except what is going out, and the item takes the place of whatever is on its layer. With Over program off, Preview shows the cued item alone.

Program, beside it, shows what is on air, over a checkerboard where it is transparent.

Settings (Cmd-,), under Monitors, puts the two side by side or top and bottom. Automatic picks whichever shows them larger.

## Take and out

| Key | Does |
|---|---|
| Enter, Space, or Take | takes the cued item to air, and cues the next one |
| Down, or Skip | cues the next item without taking it |
| Up | cues the item before |
| Cmd-U, or Update Live (under the item's fields) | puts the cued item's changed fields into its graphic on air |
| Shift-Enter, or Out | takes out what was taken last |
| Out beside a layer, or Take out from an item's menu | takes out that layer, or that item |
| Cmd-Backspace, or All out | takes everything out |
| Double-click | takes an item |

Taking out plays each layer's out animation, then the graphic is gone.

{{< callout type="info" >}}
Enter, Space, Shift-Enter, the arrows and Cmd-Backspace work only while nothing is being typed. Cmd-U works while a field is being typed in too.
{{< /callout >}}

### Advance after take

With Advance after take on (at the foot of the rundown), a take cues the next item. After the last item nothing is cued, so nothing goes to air twice by mistake. With it off, the item taken stays cued.

## Playout layers

Each item goes on a playout layer (1 at the bottom). Taking an item replaces what is on its layer: the one there goes out as the new one comes in, and other layers stay. So a new lower third takes over from the last one while a clock and a ticker on other layers stay.

An item set to Clear all on take takes everything else out instead, as a full-screen does.

An item with Out after set goes out by itself that many seconds after it is in.

Each layer with something on it has its own Out button.

## Changing a graphic on air

A graphic on air keeps the values it was taken with. Editing a live item's fields shows in Preview and marks its row Changed. Update Live (Cmd-U) puts the new values on air in place, without playing the graphic in again.

Values from a data feed change on air as the feed does, without an update.

## What is not kept

Opening another project, a new project or a sample set as a new project starts with nothing on air. Undo does not undo what is on air.

## Playing from elsewhere

Every command here can also come from show software, a lighting desk or a MIDI controller. See [Remote control]({{< relref "/docs/graphics/remote-control" >}}).
