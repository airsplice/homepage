---
title: Settings and session
weight: 9
description: Every setting in Airsplice Player, what is restored on the next launch, and where the session file is kept.
---

The settings are one screen with three tabs. There is no settings file to edit: everything is saved with the session and comes back on the next launch.

## Open the settings

Press Cmd+, (Ctrl+, on Linux and Windows), use the settings button in the status bar, or pick Settings in the command palette. The same key closes them, as does Escape.

The tabs are picked on the left. Tab and Shift+Tab step through them. The keys that work inside the settings are listed under [Keyboard shortcuts]({{< relref "/docs/player/keyboard" >}}).

## Playback

| Setting | What it does | Default |
|---|---|---|
| Upscale video | Scales video smaller than the screen up on the GPU. The row names the upscaler in use. | Off |
| Show stills for | Seconds a still image shows before the playlist moves on, 0 to 3600. 0 keeps it until skipped. | 10 s |
| Dissolve between entries | Dissolves from one entry into the next instead of cutting, over the length set beside it (0.5 to 5 seconds). | Off, 1 s |

See [Outputs and displays]({{< relref "/docs/player/outputs" >}}) for upscaling, and [Playlists and playback]({{< relref "/docs/player/playback" >}}) for stills and dissolves.

## Outputs

| Setting | What it does | Default |
|---|---|---|
| Outputs | One row per connected display. The picture goes full screen on each display switched on. | None |
| Audio output | The device sound goes to: the system default, or one you choose. | System default |
| Sharing: Name | The playlist's name, which the sharing outputs are listed under. | None ("Airsplice Player") |
| Sharing: Size | The size the shared picture is composed at: 1280×720, 1920×1080 or 3840×2160. | 1920×1080 |
| Sharing: Syphon, Spout, OMT | Switches each sharing output on. Only the ones the platform has are listed. | Off |

See [Outputs and displays]({{< relref "/docs/player/outputs" >}}) and [Sharing]({{< relref "/docs/player/sharing" >}}).

## Remote

| Setting | What it does | Default |
|---|---|---|
| Listen for OSC, Port | Switches OSC on, on this UDP port. | Off, 8000 |
| Listen for DMX | Switches DMX on, over Art-Net or sACN. | Off, Art-Net |
| Universe | The universe the desk sends the player's channels on. | 0 |
| Start address | The player's first channel. | 1 |
| Clip select | 1 channel or 2 channels. | 1 channel |
| Control channel | Play mode, pause and stop. | On |
| Intensity channel | Picture level. | Off |
| Volume channel | Playback volume. | Off |
| Listen for MIDI Show Control | Switches MIDI Show Control on. | Off |
| Device ID | The device ID the player answers, 0 to 111. | 1 |
| Command format | Any, or Video only. | Any |

Each row's ? describes its values. See [Remote control]({{< relref "/docs/player/remote-control" >}}).

## Outside the settings

A few things are set in the main window:

| Control | Where |
|---|---|
| Autoplay | The playlist pane |
| Repeat off / all / one | R, or the repeat button |
| One entry's own dissolve | The button beside repeat |
| Volume and mute | Up / Down and M, or the volume slider |
| Outputs on / off | Cmd+Shift+F (Ctrl+Shift+F), or the display button in the status bar |
| Playlist and info panels | Cmd+B and Cmd+R (Ctrl+B and Ctrl+R) |

## Session restore

The player saves the session as it changes and brings it back, paused, on the next launch. That covers:

- the playlist, its followed folders and which are collapsed, and each entry's own dissolve length
- the playlist file last opened or saved, and the playlist's name
- the open tabs and the position in each
- volume, mute, the repeat mode and Autoplay
- the layout: the playlist and info panels, and the playlist's width
- every setting on this page, including the chosen displays and audio output, sharing, and remote control

Files that no longer exist are dropped from the playlist and tabs when the session is loaded.

Files given on the command line replace the saved playlist. So does an `.airsplice` file given there.

{{< callout type="info" >}}
Remote control and sharing come back as they were left. A player that was listening for OSC or sharing over OMT when it was closed does so again at the next launch.
{{< /callout >}}

## Where files are kept

The session is kept in `airsplice-player/session.json` in the platform's config directory:

| Platform | Session file |
|---|---|
| macOS | `~/Library/Application Support/airsplice-player/session.json` |
| Linux, Raspberry Pi | `~/.config/airsplice-player/session.json` |
| Windows | `%APPDATA%\airsplice-player\session.json` |

To start from a clean state, quit the player and delete this file. A session file that cannot be read is ignored, and the player starts fresh.

Playlists are saved wherever you choose, as [playlist files]({{< relref "/docs/player/playlist-files" >}}).
