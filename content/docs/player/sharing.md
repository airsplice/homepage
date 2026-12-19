---
title: Sharing
weight: 5
description: Send what is on screen to other apps with Syphon or Spout, and to the network with OMT, with transparency kept.
---

Sharing sends what is on screen to other apps on the same computer, or to receivers on the network. Use it to feed a mixer, a media server, a streaming app, or another Airsplice tool (see [Working together]({{< relref "/docs/working-together" >}})).

## The sharing outputs

| Output | Reaches | Carries |
|---|---|---|
| Syphon (macOS) | Apps on this Mac | Picture |
| Spout (Windows) | Apps on this PC | Picture |
| OMT | Receivers on the network ([Open Media Transport](https://openmediatransport.org)) | Picture and sound |

Each platform lists only the outputs it has: Syphon on macOS, Spout on Windows, OMT everywhere.

## Switch sharing on

{{% steps %}}

### Open the sharing settings

Open the settings with Cmd+, (Ctrl+, on Linux and Windows), pick the Outputs tab and find the Sharing section.

### Name the playlist

Type a name in the Name row, for example "Stage Left". Receivers list the player under this name. Without one it is listed as "Airsplice Player".

### Choose the size

Pick the size the picture is composed at: 1280×720, 1920×1080 or 3840×2160. It starts at 1920×1080.

### Switch on the outputs

Switch on Syphon, Spout or OMT. All are off until you switch them on. If an output cannot start, the settings say why.

{{% /steps %}}

## What is sent

The picture is composed at the size you chose: the playlist entry fitted inside it, with black around a picture of another shape. Dissolves and a remote's intensity are included, so receivers get the picture as the audience sees it.

While a sharing output is on, video is decoded at that size at least.

OMT's sound is what the speakers play, after volume and mute, kept in step with the picture.

## Transparency

A picture with transparency (PNG, WebP, GIF) is sent with it, and around it too: the bars are clear rather than black, and a remote's intensity fades the picture out instead of fading it to black.

| Output | Carries transparency as |
|---|---|
| Syphon, Spout | BGRA |
| OMT | VMX's alpha plane |

Video is always opaque.

## Names

Each output is listed under the playlist's name. The name is typed in the Sharing section and saved in the [playlist file]({{< relref "/docs/player/playlist-files" >}}). A playlist without a name is shared as "Airsplice Player".

When several players on one computer share under the same name, the later ones are numbered ("Stage Left 2") so receivers can tell them apart. The Sharing section says which name this player uses ("Shared as").

On the network, OMT receivers list the player as `HOSTNAME (Airsplice Player)`: the computer's name, then the sharing name.

## Syphon

Syphon writes the picture's bottom row first, the convention Syphon clients follow.

## OMT

- OMT listens on the first free TCP port from 6400 and announces itself over DNS-SD, so receivers find it by themselves.
- Receivers can also connect directly to `omt://host:port`.
- Video is encoded with VMX, OMT's codec, at about 100 Mbit/s for 1080p at 30 frames a second and 200 Mbit/s at 60. It wants a wired network.
- A receiver on a slower link gets fewer pictures a second, not a smaller stream.
- OMT sends 8-bit video, and does not act on a receiver's tally or quality requests.

## Limitations

- Spout has been type-checked for Windows but not run.
- Syphon has been checked against the protocol and a framework-free client, not yet by eye in other apps.
- On the Pi 5, 1080p60 H.264 with an OMT receiver connected needs more than its four cores give: the screen showed about 52 frames a second when measured. At 30 frames a second nothing is lost.

The full list is under [Troubleshooting]({{< relref "/docs/player/troubleshooting" >}}).
