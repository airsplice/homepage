---
title: Limitations and troubleshooting
weight: 10
description: The known limitations of Airsplice Graphics, and what to check when keys, outputs, feeds or remote control do not behave as expected.
---

This page lists what Graphics does not do yet, and the usual causes when something does not work. The status bar at the foot of the window is the first place to look: it reports problems with outputs, data feeds and remote control, and the last notice.

## Known limitations

- Data feeds are files. URLs are not read yet.
- On Windows, OMT out and OSC in are tested on Windows 11 by the project's system test. Building on Windows itself has not been tried: the builds tested were made on Linux.
- MIDI input on Windows has been type-checked, not run.
- On Linux the ALSA sequencer path has not received real MIDI.
- Spout has been type-checked for Windows but not run.
- Two copies running on one computer share under the same output name.
- Syphon is macOS only and Spout is Windows only. On Linux the outputs are OMT and full-screen displays.
- A GIF image shows its first frame.
- MIDI notes reach rundown entries 1 to 127. Use OSC or MIDI Show Control for entries past that.
- MIDI Show Control cannot take out one entry: STOP and GO OFF with a cue number do nothing.
- Undo covers the project (up to 200 changes), not what is on air.
- `cargo xtask bundle` packages for macOS and Linux.

## Building

| Symptom | Check |
|---|---|
| Cargo cannot find `../player/crates/file` or another path | The player repository must be checked out beside this one, in a folder called `player`. See [Install and run]({{< relref "/docs/graphics/install" >}}). |

## Keys do nothing

Single keys (Enter, Space, the arrows, Delete, the tool letters) work only while the window itself has the focus. They do not work while a field, a dropdown or a menu has it, or while text is being edited on the canvas. Finish what is being typed first.

Cmd-U (Update Live) is the exception: it works while a field is being typed in.

## Playout

| Symptom | Cause |
|---|---|
| Take does nothing | No item is cued. After the last item is taken with Advance after take on, nothing is cued, so nothing goes to air twice by mistake. Click an item. |
| A new graphic removed another | Both items are on the same playout layer. Give one a different Layer. |
| Everything went out when an item was taken | The item's On take is Clear all. |
| A graphic went out by itself | The item has Out after set. Empty or 0, it stays on. |
| A changed field does not show on air | A graphic on air keeps the values it was taken with. Press Cmd-U or Update Live. |
| A row says Template missing | The item's template was deleted. |
| Text is cut off | The text's box is Fixed size. Set Box to Auto width or Auto height in Design. |
| A placeholder shows as written, such as `{Scores:B9}` | The feed or the reference was not found. See [Data feeds]({{< relref "/docs/graphics/data" >}}). |
| A field shows nothing | The item has no value for that field. |
| An image does not show | The image's file is not at the path it was chosen from. The path is kept as chosen, and the file is read again when it changes. |
| The font is different on another computer | Text uses the system's fonts. Install the font there. |

## Outputs

| Symptom | Check |
|---|---|
| The status bar says "No outputs" | No output is switched on. Outputs are off until switched on in Settings, and the setting belongs to the computer, not the project file. |
| The status bar names an output with a reason | That output is switched on but could not start. |
| A receiver cannot find the source | Look for the project's name, the name set in Listed as, or "Airsplice Graphics" for a project not saved to a file. With Fill and key there are two, ending in "Fill" and "Key". |
| The source's name changed | Outputs are listed under the project file's name. Set a name in Listed as to keep it fixed. |
| A display has no full-screen window | No window opens on the display the app's own window is on. Move the window to another display. |
| The switcher shows no transparency | Use With alpha if the receiver takes alpha, or Fill and key if it keys from a pair. |

## Data feeds

A feed with a problem has a red border in the Data tab with the reason under it, and the status bar shows the first one. The feed keeps its last good contents meanwhile.

| Message | Meaning |
|---|---|
| "can't be found" | the file is not at its path. A relative path is taken from the project file's folder. |
| "is empty" | the file is empty, often because it is being written |
| "Not valid CSV", "Not valid JSON" | the file does not parse. A CSV file must be UTF-8. |
| "Not a readable spreadsheet", "Can't read the spreadsheet" | the spreadsheet is damaged or not a spreadsheet |
| "No sheet called" | the sheet picked is not in the file. The message lists the sheets there are. |
| "is not a CSV, JSON, XLSX, XLS or ODS file" | the extension is not one that is read |
| "A feed needs a name" | the feed's name is empty |
| "More than one feed is called" | two feeds share a name; only the first is read |

## Remote control

| Symptom | Check |
|---|---|
| Nothing happens | Remote control is off until switched on in Settings. The status bar shows "OSC 8100" or "MIDI" when listening, and "receiving" while messages arrive. |
| "Port 8100 is in use" | Another app is listening on that port. Only one app can hear OSC on a port. Change the port in Settings. |
| "Port 80 is not allowed" (or another port) | The system does not let the app use that port. Choose another. |
| A button fires the wrong thing on `/out` | `/out` with a number takes out that layer, so a button sending 1 takes out layer 1. Send no argument for All out. |
| A set field does not show on air | Send `/update/<n>` after `/set`. |
| The wrong entry is taken | Entries are numbered by their place in the rundown, from 1. Moving items changes their numbers. |
| MSC is ignored | Check the Device ID (1 unless set). With Any format off, only video formats and All-types are answered. |
| A MIDI note does nothing | Velocity must be above 0. Note 0 takes everything out; notes 1 to 127 take entries. |

See [Remote control]({{< relref "/docs/graphics/remote-control" >}}) for every address.

## Project files

| Message or symptom | Meaning |
|---|---|
| "Not opened" with "has no graphics in it" | The `.airsplice` file has no `graphics` section. It may hold only another tool's part of the show. |
| "Not opened" for a newer version | The file or its `graphics` section was written by a newer version, and is refused, not misread. |
| "Not saved" with "so it was left alone" | The file chosen exists but is not readable as an `.airsplice` file. It is left as it is. Save under another name. |
| Settings are missing on another computer | Outputs, displays and remote control are this computer's settings, not part of the file. |

See [Project files]({{< relref "/docs/graphics/project-files" >}}).
