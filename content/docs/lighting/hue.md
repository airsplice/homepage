---
title: Philips Hue
weight: 6
description: Pair a Philips Hue bridge, patch its lights like any other fixture, and choose between the Standard connection and streaming to an entertainment area.
---

Philips Hue lights are patched and cued like any other fixture. The console reaches them through their bridge on the local network.

## Pair a bridge

{{% steps %}}

### Find the bridge's address

The Hue app shows the bridge's IP address in the bridge's settings. The console does not search for bridges.

### Pair

In Settings (Cmd-,), open the **Philips Hue** tab. Type the address under **Pair a bridge** and click **Pair**.

### Press the button

When the console says "Press the round button on the bridge", press it. There are 30 seconds to do so.

{{% /steps %}}

The bridge then appears under **Bridges** with its name, its address and how many lights it has. The bin button beside it forgets the bridge. Fixtures patched to its lights stay in the patch, for when it is paired again.

## Patch Hue lights

{{% steps %}}

### Choose the type

In the Patch tab, find **Philips Hue light** in the library. The lights of every paired bridge are listed. With no bridge paired, a **Pair a bridge** button takes you to Settings.

### Choose the lights

Click the lights you want. Lights already patched show their channel and cannot be chosen again: each light is patched once.

### Add

Set **From channel** and click **Add**. The lights get channels one after another, in the order they are listed.

{{% /steps %}}

Each fixture keeps its light's name, and gets the controls the light has:

| Kind of light | Mode | Controls |
|---|---|---|
| Color | Color | Intensity with Red, Green and Blue |
| White, warm to cool | White ambiance | Intensity with Color temperature (0% is warm, 100% cool) |
| One white | White | Intensity alone |

Once patched, the console sets the light. With nothing set it is off, as a dimmer would be. A white ambiance light that has not been given a color temperature is a warm white.

Only lights that can be dimmed are listed. Smart plugs are not supported.

### A show opened with other lights

A show knows its bridge and lights by their IDs. If you open a show where different lights are available, click a fixture's light in the patch table: it moves to the next light of its kind that is not patched. The table shows "Not found" for a light the bridge does not have, and "Bridge not paired" when this computer is not paired with the show's bridge.

## Standard or Entertainment

Each bridge is connected to in one of two ways, chosen under **Connection** beside the bridge in Settings.

| | Standard | Entertainment |
|---|---|---|
| How fast | The bridge passes on about ten changes a second, shared by all its lights | The lights of one entertainment area are streamed to together, 50 times a second |
| Slow fades | Smooth, however many lights there are: each light glides from one change to the next | Smooth |
| Snaps, quick fades, Blackout | Reach many lights one after another. 20 lights take about two seconds | Land at once |
| Which lights | Every light | The lights in one entertainment area |
| Set up | Nothing. This is how a bridge starts | Make the area in the Hue app first |

### Standard

Standard works with every light and needs no setup. Because the bridge passes on only about ten commands a second for all its lights together, the console sends one light at a time, always the one that has waited longest, and asks it to glide to its new state. The more lights change at once, the coarser a quick change looks.

### Entertainment

{{% steps %}}

### Make the area in the Hue app

In the Hue app, go to Settings, then Entertainment areas, and make an area with the lights you want streamed to. An area takes a limited number of lights. The Hue app says how many.

### Choose it in the console

In Settings, on the Philips Hue tab, the area appears beside the bridge as **Entertainment:** and its name. Click the refresh button if it is not there yet, then click the area. To go back, click **Standard**.

{{% /steps %}}

Things to know about streaming:

- A bridge streams to one area at a time.
- Only one app can stream to an area. If another app takes it, the console says so and tries again every few seconds.
- Lights outside the area are sent the Standard way. So are all the lights while the stream cannot be had.
- While a stream is up, the bridge's line in Settings says "streaming".
- Quitting the console leaves a streamed area as it was lit until the bridge gives the stream up, about ten seconds later.

{{< callout type="info" >}}
A bridge paired with an earlier version of the console gave no key for streaming. If the console says so, forget the bridge and pair it again.
{{< /callout >}}

## Where the keys are kept

Pairing gives the console a key for the bridge, and a second key for streaming. They are kept in `hue.json` in the configuration folder, along with how each bridge is connected to. The file is readable by you alone, and is never part of a show. The folder is given under [Show files]({{< relref "/docs/lighting/show-files" >}}).

Because the keys stay on the computer, a show with Hue lights plays on any computer that is paired with the same bridge. The connection, Standard or Entertainment, is also the computer's setting, not the show's.

If the bridge's address changes, pair it again at the new address. Shows know the bridge by its ID, so the patch still fits, and the bridge stays connected the way it was.

## When a bridge is not reached

The console shows the reason beside the bridge in Settings and in the status bar, and keeps trying every few seconds.

| Message | What to do |
|---|---|
| The button was not pressed in time | Click Pair again and press the bridge's button within 30 seconds |
| It no longer knows this console: pair it again | Pair the bridge again |
| Its certificate is not the one it was paired with | Pair it again if you reset or replaced the bridge. The console only sends its key to the bridge it paired with |
| It gave no key for streaming | Forget the bridge and pair it again |
| Its entertainment area was stopped, or taken by another app | Stop the other app's stream. The console tries again by itself |
| Its entertainment area is not there any more | Choose how to connect in Settings |
| A patched light's bridge is not paired with this computer | Pair the bridge on this computer |

## What is not supported

- Smart plugs.
- Gradient lights as more than one color: a gradient light is one color along its length.
- Searching for bridges: you type the address.

Philips Hue support has been tested against a stand-in bridge, not real hardware. See [Limitations and troubleshooting]({{< relref "/docs/lighting/limitations" >}}).
