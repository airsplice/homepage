---
title: Outputs and displays
weight: 3
description: Show the picture full screen on other displays, upscale small video on the GPU, and choose where the sound goes.
---

The window with the controls is for the operator. The audience sees an output: the picture, full screen, on a display you choose. This page covers outputs, upscaling and the audio output. To send the picture to other apps or over the network instead, see [Sharing]({{< relref "/docs/player/sharing" >}}).

## Full screen outputs

{{% steps %}}

### Open the Outputs tab

Open the settings with Cmd+, (Ctrl+, on Linux and Windows) and pick Outputs on the left.

### Choose the displays

Every connected display is listed with its size. Switch on each one the picture should go to. Any number can be on at once, and they all show the same picture.

### Check the picture

The picture goes full screen on each chosen display straight away.

{{% /steps %}}

The display the controls are on can be an output too. It is marked "covers this window", because the output will cover the controls.

### Switch all outputs on and off

Cmd+Shift+F (Ctrl+Shift+F), or the display button in the status bar, switches every output off and back on. Off keeps the chosen displays for next time.

### Displays that go away and come back

Outputs are remembered per display. When a chosen display is unplugged its output closes, and it comes back by itself when the display is reconnected, without anyone touching the controls. The status bar names the outputs that are live and says when a chosen display is not connected.

### Full screen in the main window

F, or a double-click on the video, makes the main window full screen. This is separate from the outputs.

## Upscaling

When a video is smaller than the screen (a 1080p file on a 4K display or projector), the player can scale it up on the GPU instead of leaving it to the display's bilinear stretch.

It is off by default. Switch it on in the settings, on the Playback tab ("Upscale video"). The settings name the upscaler in use, or say "No supported GPU".

| GPU | Upscaler |
|---|---|
| Macs that support MetalFX, including all Apple silicon | MetalFX spatial upscaling |
| Any other (Vulkan, Direct3D 12 or Metal), including the Pi | AMD FSR 1 (EASU, then RCAS sharpening) |
| None, or a software renderer | None |

Both rebuild each frame from its own pixels and sharpen edges without inventing detail. On an image halved and scaled back up, both score about 30 dB PSNR against the original, against 25.5 dB for bilinear.

### When it applies

- Frames grow at most 2x per side.
- A frame is upscaled only when that gains at least 10%.
- Frames grow up to the largest window showing the video, and no further.
- If upscaling takes over half a frame's time for 10 frames in a row, it turns off for that file, and the info panel says so.

The info panel (Cmd+R, or Ctrl+R) shows what upscaling is doing for the file on screen: off, not needed, the sizes it is scaling between, or that it stopped and why.

### What it costs

Time per frame on an Apple M5 Max, including copies to and from the GPU. It has not been measured on other machines.

| Size | MetalFX | FSR 1 (on Metal) |
|---|---|---|
| 720p to 1440p | 1.5 ms | 1.5 ms |
| 1080p to 2160p | 2.7 ms | 3.2 ms |

On macOS and Windows, upscaled frames make a round trip through the GPU: upload, upscale, read back, upload again. That is cheap with unified memory (Apple silicon) and costs bus bandwidth on discrete GPUs. On Linux, 4:2:0 video is upscaled where it is drawn.

## Audio output

Sound goes to one audio output: the system default, or a device you choose. Pick it in the settings, on the Outputs tab, under Audio output.

- On Linux, any PipeWire or PulseAudio output can be chosen, Bluetooth included.
- If the chosen output is not connected, the player uses the system default, and the settings say so.
- With no output connected at all, video plays silently.

Surround sound is played from AAC (up to 5.1) and Opus (up to 7.1). See [Formats and codecs]({{< relref "/docs/player/formats" >}}).
