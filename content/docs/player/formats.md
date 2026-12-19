---
title: Formats and codecs
weight: 4
description: The containers, audio, video and image formats Airsplice Player plays on each platform, and how fast it decodes them.
---

What plays depends on the file's container, its codecs, and for video, the machine. Check your media against these tables before a show.

## Containers, audio and images

| | |
|---|---|
| Containers | MP4/MOV, Matroska/WebM, Ogg, WAV, AIFF, CAF, MP3, FLAC |
| Audio | AAC-LC (up to 5.1), MP3, FLAC, Opus (up to 7.1), Vorbis, ALAC, PCM, ADPCM. Not HE-AAC. |
| Images | PNG, JPEG, WebP; animated GIF and WebP |

The open dialog and followed folders accept files with these extensions:

| Kind | Extensions |
|---|---|
| Sound | `mp3`, `m4a`, `m4b`, `aac`, `flac`, `ogg`, `oga`, `opus`, `wav`, `wave`, `aif`, `aiff`, `caf`, `mka` |
| Video | `mp4`, `m4v`, `mov`, `mkv`, `webm` |
| Images | `png`, `jpg`, `jpeg`, `gif`, `webp` |

## Video

| Video | macOS | Raspberry Pi 5 | Other Linux, Windows |
|---|---|---|---|
| H.264 | hardware | software | software |
| HEVC 8/10-bit | hardware | hardware | not supported |
| AV1 8/10-bit | hardware on M3 and later, otherwise software | software | software |
| VP9 | hardware (4:2:0 only) | not supported | not supported |
| VP8 | software | software | software |

When the video codec is not supported, the audio still plays and the player says why. The info panel (Cmd+R, or Ctrl+R on Linux and Windows) shows the decoder in use.

{{< callout type="warning" >}}
HEVC and VP9 files play audio only on Windows and on Linux PCs. For a show that must run on every platform, use H.264, AV1 or VP8.
{{< /callout >}}

## Images

Stills are decoded at the size they are shown, not their file size. Animated GIF and WebP keep every frame in memory for scrubbing, so animations over 1 GB decoded are refused. How long stills show and how animations play is described in [Playlists and playback]({{< relref "/docs/player/playback" >}}).

Pictures with transparency (PNG, WebP, GIF) keep it when [shared]({{< relref "/docs/player/sharing" >}}) with other apps.

## Performance

Apple M5 Max, decode and colour conversion, in multiples of real time:

| Stream | Hardware | Software |
|---|---|---|
| 4K30 H.264 | 5.9x | 1.1x |
| 4K30 HEVC 10-bit | 7.1x | |
| 1080p60 H.264 | 7.7x | 2.3x |
| 1080p30 AV1 | | 15.6x |
| 1080p30 VP8 | | 13.7x |

Raspberry Pi 5, frames per second shown on screen, in a window on a 1080p display:

| Codec | 1080p30 | 1080p60 | 4K30 |
|---|---|---|---|
| HEVC 8/10-bit (hardware) | 30 | 60 | 30 |
| VP8 | 30 | 60 | about 20 |
| AV1 | 30 | about 57 | about 13 |
| H.264 | 30 | about 60 | about 13 |

In these measurements only hardware HEVC holds 4K30 on the Pi 5. Full screen on a 4K display it is slower: about 18 frames a second when last measured.

## How the player keeps up

- Video is decoded no larger than the biggest window or output showing it. While a [sharing]({{< relref "/docs/player/sharing" >}}) output is on, it is decoded at the sharing size at least.
- On Linux the GPU converts 4:2:0 video to RGB as it draws it, and reads the Pi's HEVC pictures from the decoder's own buffers.
- Elsewhere, software-decoded video is converted on the CPU, at half or quarter size when every window showing it is that much smaller. 4K in a 1080p window costs a quarter of the conversion work.
- Software H.264 decodes two sections of the stream at once where there are cores to spare, holding the frames decoded early in memory. A section runs from one IDR picture to the next.
- When the CPU cannot keep up, the player skips frames nothing else depends on, then jumps to the next keyframe. Audio never waits for video.

If a file does not keep up, the status bar shows a warning. See [Troubleshooting]({{< relref "/docs/player/troubleshooting" >}}).
