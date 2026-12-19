---
title: Playlists and playback
weight: 2
description: Build a playlist, cue files in tabs, and control how entries play, end and dissolve into each other.
---

The playlist is the list of everything in the show, in play order. This page covers filling it, playing from it, cueing files in tabs, and how the player moves from one entry to the next.

## Build the playlist

Add media in any of these ways:

- Drop files or folders anywhere in the window.
- Press Cmd+O (Ctrl+O on Linux and Windows), or use the + button at the top of the playlist pane.
- Give files or folders on the command line. These replace the saved playlist.
- Open an `.airsplice` playlist file. See [Playlist files]({{< relref "/docs/player/playlist-files" >}}).

Entries show their tag titles and durations. Hover an entry for two buttons: + opens it in a new tab, and the cross removes it from the playlist.

Clear Playlist, in the command palette, empties the playlist and closes every tab.

The playlist pane is shown and hidden with Cmd+B (Ctrl+B). Drag its right edge to resize it, and double-click the edge to reset it.

### Folders

A folder shows as a collapsible tree and stays in sync with the disk: new files join the playlist, and deleted ones leave it.

- A file that is still being copied or downloaded is left out until it has stopped changing.
- A file you remove from the playlist stays out, even though it is still in the folder. Adding the folder again brings it back.
- If a folder cannot be read (an unplugged drive, for example), its entries are left in the playlist.

### Find an entry

Cmd+P (Ctrl+P) opens the file finder. Type part of a title or file name, move through the matches with Up and Down, and press Enter to play the entry or Cmd+Enter (Ctrl+Enter) to open it in a new tab. Escape closes the finder.

## Play

| To | Do this |
|---|---|
| Play an entry | Click it in the playlist |
| Play or pause | Space or K, or click the video |
| Seek 5 seconds back or forward | Left / Right, or J / L |
| Seek anywhere | Click or drag the seek bar |
| Next or previous entry | N / P, or Cmd+Left / Right (Ctrl+Left / Right) |
| Change the volume | Up / Down, or the volume slider |
| Mute | M |
| Stop | Cmd+. (Ctrl+.). This closes the tab and leaves black |

Seeks land on the exact time asked for.

Previous restarts the current entry when it is more than 3 seconds in. Press it again to go to the entry before. Next from the last entry goes to the first, and previous from the first goes to the last.

Media keys and the system Now Playing view work: macOS Control Center, the Windows media overlay, and MPRIS on Linux.

The full list of keys is on [Keyboard shortcuts]({{< relref "/docs/player/keyboard" >}}).

## Tabs

A tab is a file held open and ready. Tabs let you cue several files, each paused on its first frame, and cut between them instantly. Up to 8 can be open.

- Playing an entry uses the current tab.
- Opening an entry in a new tab loads it in the background, paused. Use Cmd+click (Ctrl+click) on the entry, its + button, or Cmd+Enter (Ctrl+Enter) in the file finder.
- Switching tabs while playing keeps playing in the new tab, and pauses the old one where it was.
- Switching tabs is always a cut, even when dissolves are on.

| To | Do this |
|---|---|
| Go to the next or previous tab | Ctrl+Tab / Ctrl+Shift+Tab, or Cmd+Shift+] / [ (Ctrl+Shift+] / [) |
| Go to tab 1 to 8 | Cmd+1 to 8 (Ctrl+1 to 8) |
| Go to the last tab | Cmd+9 (Ctrl+9) |
| Close the tab | Cmd+W (Ctrl+W) |

## What happens when an entry ends

Two controls decide this: Autoplay, in the playlist pane, and the repeat mode, cycled with R.

| Setting | At the end of an entry |
|---|---|
| Autoplay on | The player moves on to the next entry |
| Autoplay off | Playback stops at the end of the entry |
| Repeat off | The playlist plays through once |
| Repeat all | The playlist loops |
| Repeat one | The entry loops |

The next entry is cued in the background while the current one plays, so moving on is instant.

{{< callout type="info" >}}
Switching on a remote (OSC, DMX or MIDI Show Control) turns Autoplay off, so each entry stops at its end and waits for the remote. A remote can also set its own play mode (hold, loop or black), which comes before these controls. See [Remote control]({{< relref "/docs/player/remote-control" >}}).
{{< /callout >}}

## Dissolves

Moving between entries can dissolve instead of cutting. It is off by default.

During a dissolve both entries keep playing while the new one fades in and the sound crossfades. Autoplay starts the next entry one dissolve before the current entry ends, so the two overlap.

Switch it on in the settings, on the Playback tab, under Transitions ("Dissolve between entries"). Its length runs from 0.5 to 5 seconds in half-second steps, and starts at 1 second.

### One entry's own dissolve

An entry can have its own dissolve length. It applies whether or not the dissolve setting is on. Entries without one follow the setting.

Set it for the clip on screen with the button beside repeat:

| Choice | Effect |
|---|---|
| Cut | The player always cuts to this entry |
| Dissolve | The player dissolves into this entry, over the length you set there |
| Use setting | The entry follows the dissolve setting |

An entry with its own length shows it in the playlist. These lengths are saved in [playlist files]({{< relref "/docs/player/playlist-files" >}}), where you can also set them by hand.

## Stills

A still image shows for a set time, then the playlist moves on. The time is 10 seconds by default. Change it in the settings, on the Playback tab ("Show stills for"), from 0 to 3600 seconds. 0 keeps the still up until you skip it.

Stills are decoded at the size they are shown, not their file size.

## Animated GIF and WebP

Animations play and scrub like video.

- An animation plays once, or loops with repeat one.
- Each frame shows for its own delay. A delay of 10 ms or less is treated as 100 ms, as browsers do.
- Every frame is kept in memory for scrubbing, so animations over 1 GB decoded are refused.

## Sound without a picture, and pictures without sound

Music files play with their cover art, title, artist and album on screen. With no audio output connected, video plays silently. When a file's video codec is not supported, its audio still plays and the player says why.

## The info panel and the status bar

Cmd+R (Ctrl+R) opens the info panel. For the file on screen it shows:

| Section | Shows |
|---|---|
| Media | Title, artist, album, duration |
| Video | Codec, size, the decoder in use, and what upscaling is doing |
| Audio | Codec, sample rate, channels, the output's rate |
| Levels | Level meters |
| File | The file |

The status bar along the bottom shows whether the player is playing, paused, ended or stopped, the codecs in use, the repeat mode, the outputs, and anything a remote has set. It also carries warnings: if playback drops frames, freezes, or the audio drops out, a warning appears there. Hover it for the numbers. See [Troubleshooting]({{< relref "/docs/player/troubleshooting" >}}).
