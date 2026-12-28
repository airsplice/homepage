---
title: Troubleshooting
weight: 10
description: What to check when a file will not play, playback stutters, an output or remote does not work, and the known limitations of Airsplice Player.
---

Start with what the player tells you itself: the status bar, the info panel and the settings all say what is going on. This page lists common problems, the diagnostic switches, and the known limitations.

## Where the player reports problems

| Place | Shows |
|---|---|
| Status bar | Playback warnings, files that could not be opened, missing playlist entries, what a remote has set |
| Info panel (Cmd+R, or Ctrl+R) | The codec, the decoder in use, and what upscaling is doing |
| Settings, Remote tab | Whether each remote is waiting or receiving, why a port could not be opened, DMX levels, MIDI inputs and the last message |
| Settings, Outputs tab | Displays and audio outputs that are not connected, why a sharing output could not start |

## Playback

### A file plays sound but no picture

The video codec is not supported on this machine. The audio still plays and the player says why. HEVC and VP9 play audio only on Windows and on Linux PCs. See the table in [Formats and codecs]({{< relref "/docs/player/formats" >}}).

### "Dropping frames" or "Audio dropouts" in the status bar

The warning appears when playback drops frames, freezes, or the audio drops out. Hover it for the numbers: frames missed, how far the video is behind, how often the audio ran dry, how often the screen is redrawn, and the decoder in use. It goes away once playback has been free of trouble for a while.

Things to try:

- Check the decoder in the info panel. A software decoder on a large file is the usual cause. See the performance tables in [Formats and codecs]({{< relref "/docs/player/formats" >}}).
- Re-encode to a codec the machine decodes in hardware (HEVC on a Pi 5, for example).
- Switch upscaling off, or check the info panel to see whether it already stopped itself as too slow.

When the CPU cannot keep up, the player skips frames nothing else depends on, then jumps to the next keyframe. Audio never waits for video.

### There is no sound

- Check mute (M) and the volume.
- Check the audio output in the settings, on the Outputs tab. A chosen output that is not connected falls back to the system default.
- With no output connected at all, video plays silently.
- HE-AAC audio is not supported.

### Sound starts late on Linux

Through PulseAudio's ALSA plugin, used only when the app cannot reach the sound server directly, sound can start about 2 seconds late. Video waits, so sync is kept.

### An animation is refused

Animated GIF and WebP keep every frame in memory for scrubbing. Animations over 1 GB decoded are refused.

### A still never moves on

"Show stills for" is set to 0, which keeps a still until skipped, or Autoplay is off. Switching on a remote turns Autoplay off.

### The playlist stops after every entry

Autoplay is off. A remote turns it off when switched on, and again with each command. See [Remote control]({{< relref "/docs/player/remote-control" >}}).

## Playlist

### Entries are missing after opening a playlist file

Entries whose files are missing are skipped. The status bar says how many. Check that relative paths still lead from the playlist file's folder to the media.

### A playlist file will not open

A file or section written by a newer version is refused rather than misread, and a file without a playlist in it is not opened. See [Playlist files]({{< relref "/docs/player/playlist-files" >}}).

### A new file in a folder has not appeared

A file that is still being written (a copy or download in progress) is left out until it has stopped changing. A file you removed from the playlist stays out until you add the folder again.

### A ninth tab will not open

Up to 8 tabs can be open. Close one to open another.

## Outputs

### Nothing appears on the output display

- Check that the display is switched on in the settings, on the Outputs tab.
- Check that outputs are on: Cmd+Shift+F (Ctrl+Shift+F), or the display button in the status bar. The status bar says "Outputs off" when they are off.
- If the display was unplugged, its output comes back by itself when it is reconnected.

### Upscaling does nothing

Upscaling applies only when the video is smaller than the window or output showing it, and only when it gains at least 10%. The settings say "No supported GPU" when there is no upscaler. The info panel says what upscaling is doing for the file on screen.

## Remote control

### The player does not respond

- Check that the remote is switched on in the settings, on the Remote tab, and what its status line says.
- OSC: check the port (8000 unless changed) and that addresses start with `/airsplice/`.
- DMX: check the protocol, the universe and the start address. Art-Net universes count from 0 and sACN from 1. Many desks count Art-Net universes from 1, so their universe 1 is Art-Net 0.
- MIDI Show Control: check the device ID, and set Command format to Any if the desk only sends lighting MSC. Only whole cue numbers fire.

### A port could not be opened

The Remote tab says why, beside the remote that could not start.

### A DMX fade plays several clips

Set the clip channel to snap in the desk's profile. A new level plays its clip at once, so a fade through levels plays each clip it passes.

### Sending the same clip again does nothing

That is how the clip channel works. To restart a clip, go through Stop or clip 0.

### Two desks fight over the player

DMX from two sources is not merged. Two Art-Net desks, or two sACN sources at the same priority, take turns, the latest packet winning. Give sACN sources different priorities: the highest is followed.

## Sharing

### A receiver cannot find the player

- Check that the output is switched on in the settings, under Sharing on the Outputs tab, and the name it is "Shared as".
- OMT announces itself over DNS-SD. If discovery does not work on the network, connect the receiver to `omt://host:port`. OMT listens on the first free TCP port from 6400.

### OMT stutters at the receiver

OMT sends about 100 Mbit/s for 1080p at 30 frames a second and 200 Mbit/s at 60, so it wants a wired network. A receiver on a slower link gets fewer pictures a second.

## Diagnostic switches

Set these in the environment when starting the player:

| Variable | Effect |
|---|---|
| `AIRSPLICE_PLAYER_SOFTWARE_VIDEO=1` | Turns off hardware video decoding |
| `AIRSPLICE_PLAYER_NO_AUDIO_OUTPUT=1` | Makes the player act as if no audio output is connected |
| `RUST_LOG=airsplice_player=debug` | Logs why hardware decoding was skipped, decode errors, and the frame rate shown |
| `RUST_LOG=airsplice_player::remote=info` | Logs what arrives from remotes |

```sh
RUST_LOG=airsplice_player=debug cargo run --release -- show.airsplice
```

## Start from a clean state

Quit the player and delete the session file. Its place on each platform is listed under [Settings and session]({{< relref "/docs/player/settings" >}}).

## Known limitations

Platforms and decoding:

- On Windows, Player is tested with Lighting, Graphics and Display by the project's system test, on Windows 11. Building on Windows itself has not been tried: the builds tested were made on Linux.
- On Windows every video frame is uploaded to the GPU as a new picture, so Player uses more processor time there than on macOS or Linux.
- No hardware video decoding on Windows (Media Foundation), on Linux PCs (VA-API), or for H.264 on the Pi 4. HEVC and VP9 files play audio only there.
- VP9 is decoded on macOS only, and only 4:2:0.
- HE-AAC audio is not supported.
- Only the Pi 5 has been tested. The Pi 4 has the same HEVC decoder and may work.

Raspberry Pi 5 performance:

- 4K HEVC full screen on a 4K display ran at about 18 fps when last measured.
- 1080p60 H.264 uses about 800 MB of memory, most of it frames decoded ahead, and still skips a few frames in its heaviest passages and in the first seconds of a file.
- 1080p60 H.264 with an OMT receiver connected needs more than its four cores give: the screen showed about 52 frames a second when measured. At 30 frames a second nothing is lost.

Upscaling and sound:

- On macOS and Windows, upscaled frames make a round trip through the GPU: upload, upscale, read back, upload again. That is cheap with unified memory (Apple silicon) and costs bus bandwidth on discrete GPUs. On Linux 4:2:0 video is upscaled where it is drawn.
- Through PulseAudio's ALSA plugin, used only when the app cannot reach the sound server directly, sound can start about 2 seconds late (video waits, so sync is kept).

Remote control:

- DMX from two sources at once is not merged: two Art-Net desks, or two sACN sources at the same priority, take turns, the latest packet winning.
- MIDI Show Control on Windows (WinMM) has not been built or run.
- MIDI Show Control cue lists and paths are not used, and only whole cue numbers fire.

Sharing:

- Spout has been type-checked for Windows but not run: sharing a texture between processes needs Windows and a GPU.
- Syphon has been checked against the protocol and a framework-free client, not yet by eye in other apps.
- OMT sends 8-bit video, and does not act on a receiver's tally or quality requests.

If you find a problem that is not listed here, report it at <https://github.com/airsplice/player>.
