---
title: Player
weight: 20
description: Airsplice Player is a video and music player for running shows on macOS, Linux, the Raspberry Pi 5 and Windows.
---

Airsplice Player is a video and music player for macOS, Linux, the Raspberry Pi 5 and Windows. It plays a playlist of video, sound and images to any number of displays, takes cues from show software and lighting desks, and shares its picture with other apps and over the network.

Decoding is done by Rust libraries and the operating system's hardware decoders, with no FFmpeg, GStreamer or libVLC underneath.

{{< callout type="info" >}}
Player is early software. It is tested on macOS, Linux, the Raspberry Pi 5 and Windows. Windows is the newest of these: see its [known limitations]({{< relref "/docs/player/troubleshooting" >}}#known-limitations).
{{< /callout >}}

## What it does

- **Playlist.** Drop files or folders anywhere in the window. Folders show as a collapsible tree and stay in sync with the disk.
- **Tabs.** Open up to 8 files in background tabs, each paused on its first frame, and cut between them instantly.
- **External outputs.** Show the picture full screen on any number of displays. Outputs come back by themselves when their display is reconnected.
- **Exact, instant playback.** Seeks land on the exact time asked for. The next entry is cued in the background, so moving on is instant, as a cut or as a dissolve.
- **Hardware decoding** on macOS and the Pi, and optional GPU upscaling for video smaller than the screen.
- **Audio output** to the system default or a chosen device, with surround AAC and Opus.
- **Images.** Stills show for a set time, then the playlist moves on. Animated GIF and WebP play and scrub like video.
- **Keyboard first**, with a command palette and a fuzzy file finder. Media keys and the system Now Playing view work.
- **Session restore.** The playlist, tabs, positions, volume, repeat mode and layout come back, paused, on the next launch.
- **Playlist files.** `.airsplice` files save a playlist and can give each entry its own dissolve length.
- **Remote control** over OSC, DMX (Art-Net or sACN) and MIDI Show Control.
- **Sharing** the picture over Syphon (macOS) or Spout (Windows), and the picture and sound over the network with OMT.

## A first session

{{% steps %}}

### Start the player

Build and start it as described in [Install and run]({{< relref "/docs/player/install" >}}). An empty window lists the main shortcuts.

### Add your media

Drop audio, video or image files, or whole folders, anywhere in the window, or press Cmd+O (Ctrl+O on Linux and Windows). They appear in the playlist on the left.

### Play

Click an entry to play it. Space plays and pauses, Left and Right seek 5 seconds, N and P move to the next and previous entry. See [Playlists and playback]({{< relref "/docs/player/playback" >}}).

### Send the picture to a display

Open the settings with Cmd+, (Ctrl+,), pick the Outputs tab and choose the displays the audience sees. The picture goes full screen on each of them. See [Outputs and displays]({{< relref "/docs/player/outputs" >}}).

### Save the playlist

Press Cmd+S (Ctrl+S) to save the playlist as an `.airsplice` file. The player also remembers the whole session by itself, so the next launch comes back where you left off, paused.

{{% /steps %}}

## In this section

| Page | Covers |
|---|---|
| [Install and run]({{< relref "/docs/player/install" >}}) | Building for each platform, the Raspberry Pi, command line arguments |
| [Playlists and playback]({{< relref "/docs/player/playback" >}}) | The playlist, tabs, seeking, dissolves, autoplay, repeat, stills and animations |
| [Outputs and displays]({{< relref "/docs/player/outputs" >}}) | Full screen outputs, upscaling, the audio output |
| [Formats and codecs]({{< relref "/docs/player/formats" >}}) | What plays on each platform, and how fast |
| [Sharing]({{< relref "/docs/player/sharing" >}}) | Syphon, Spout and OMT |
| [Remote control]({{< relref "/docs/player/remote-control" >}}) | OSC addresses, the DMX channels, MIDI Show Control commands |
| [Keyboard shortcuts]({{< relref "/docs/player/keyboard" >}}) | Every key, the command palette and the file finder |
| [Playlist files]({{< relref "/docs/player/playlist-files" >}}) | The `.airsplice` file and its `player` section |
| [Settings and session]({{< relref "/docs/player/settings" >}}) | Every setting, what is restored at launch, where files are kept |
| [Troubleshooting]({{< relref "/docs/player/troubleshooting" >}}) | Common problems, diagnostics and known limitations |
| [Building and contributing]({{< relref "/docs/player/contributing" >}}) | Tests, packaging, conventions and the libraries used |

Player is one of the Airsplice tools. They share one show file and can pass pictures to each other: see [Working together]({{< relref "/docs/working-together" >}}) and [The Airsplice file]({{< relref "/docs/airsplice-file" >}}).

The source is at <https://github.com/airsplice/player>, under the Apache 2.0 licence.
