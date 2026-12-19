---
title: Playlist files
weight: 8
description: Save and open playlists as .airsplice files, and edit the player section by hand, including per-entry dissolve lengths.
---

A playlist is saved as an `.airsplice` file: a YAML document that lists the entries and can give each one its own dissolve length. The same file can hold the rest of the show for the other Airsplice tools.

## Save a playlist

Press Cmd+S (Ctrl+S on Linux and Windows), or use Save Playlist in the command palette. The extension `.airsplice` is added when you leave it off.

Saving again offers the file last opened or saved. An empty playlist is not saved.

## Open a playlist

| How | What happens |
|---|---|
| Cmd+O (Ctrl+O), or dropping the file on the window | Its entries are added to the playlist |
| On the command line | Its entries replace the saved playlist |

Entries whose files are missing are skipped, and the status bar says how many. Saving leaves them out.

## An example

```yaml
version: 1
player:
  version: 1
  playlist:
    name: Stage Left   # what the sharing outputs are listed as
    dissolve: 1        # seconds, for entries without their own
    entries:
    - intro.mp4
    - path: slides/title.png
      dissolve: 2.5    # into this entry
    - path: /media/talk.mp4
      dissolve: 0      # cuts
```

## The `player` section

| Key | Meaning |
|---|---|
| `version` | The section's version, 1 |
| `playlist` | The playlist |

### `player.playlist`

| Key | Meaning |
|---|---|
| `name` | What a player with the playlist open shares its outputs as. Optional. See [Sharing]({{< relref "/docs/player/sharing" >}}). |
| `dissolve` | Seconds each entry dissolves in over, unless it gives its own. Optional. |
| `entries` | The entries, in play order |

### Entries

An entry is a path on its own, or a mapping:

| Key | Meaning |
|---|---|
| `path` | The file. Required. |
| `dissolve` | Seconds this entry dissolves in over. 0 cuts to it. |

## Dissolve lengths

The length that applies to an entry is the first of these that is set:

1. The entry's own `dissolve`.
2. The playlist's `dissolve`.
3. The player's own dissolve setting.

A length from the file applies whether or not the dissolve setting is on. Seconds are numbers, 0 or more, and 0 is a cut.

You can also set an entry's length in the player, with the button beside repeat. See [Playlists and playback]({{< relref "/docs/player/playback" >}}).

## Paths

Paths are relative to the file's folder, or absolute. Relative paths use `/` on every system.

When the player saves, media inside the playlist file's folder (or a folder below it) is written with a relative path, and media anywhere else with its full path. Save the playlist file in the folder that holds the media, and the folder can move to another machine as a whole.

## What saving keeps

Saving rewrites the file without its comments, but keeps what other Airsplice tools wrote in it, and any key the player does not know.

Dissolve lengths are written per entry. A playlist-wide `dissolve` is given to each of its entries when the file is opened, so after a save each entry carries its own length and the playlist-wide key is gone.

If the file being saved over exists but cannot be read as a playlist, it is left alone and the status bar says so.

## One file for the whole show

Every Airsplice tool reads and writes `.airsplice` files. Each keeps its part under its own key:

| Section | Holds |
|---|---|
| `player` | This playlist |
| `graphics` | The graphics project |
| `lighting` | The lighting show |
| `display` | The monitors |

Each tool opens its own section and keeps the others when it saves, so one file carries the whole show and can be opened in every tool.

### Versions

The file and each section have a `version`, a whole number from 1.

- A file or section from a newer version than the player knows is refused rather than misread.
- A section without a `version` is version 1.
- A file without a playlist in it is not opened by the player. The status bar says so.

The whole format is described in [The Airsplice file]({{< relref "/docs/airsplice-file" >}}).
