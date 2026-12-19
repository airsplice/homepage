---
title: Cues and playback
weight: 4
description: Record and update cues, understand tracking, edit a cue blind, and play the show with GO, BACK, follow times, the Master and Blackout.
---

A cue is a stored look. The cue list on the left holds them in order, and GO plays them one after another. This page covers making cues, changing them, and running them.

## Record a cue

Set some levels in the programmer, then click **Record** or press Cmd-R. What you set by hand is stored as a new cue. Where the new cue goes:

| Situation | The new cue goes |
|---|---|
| A cue is open in the cue editor on the left | After that cue |
| No cue is open, and a cue is active | After the active cue |
| Neither | At the end of the list |

The programmer says which of these applies under its buttons.

Record never changes the stage. If the new cue comes straight after the active cue, what you set becomes the cue's, the new cue is active, and the programmer clears. Stored anywhere else, what you set stays on stage until you Clear, and the status bar says so.

A new cue has a fade of 3 seconds.

## Cue numbers

Record numbers a new cue with the next whole number when there is room. Between two cues that are next to each other, it gets a number halfway: 2.5 between 2 and 3, as point cues are numbered on desks. The cues already in your script keep their numbers. A cue number can have up to three decimals.

**Renumber**, above the cue list (Cmd-Shift-R), makes the cues 1, 2, 3 and on, after asking. Point cues become whole numbers, so cue numbers written in a script, or sent by other cues' MSC, will no longer match.

## Update a cue

**Update** (Cmd-U) adds what you set by hand to an existing cue: the one open in the cue editor, or else the active cue. The button names the cue it will update.

Like Record, it does not change the stage. Updating the active cue clears the programmer, because the values are the cue's now. Updating any other cue leaves what you set on stage until you Clear.

## Tracking

The cue list tracks. A cue holds only what it changes, and everything else carries on from the cues before it. If cue 1 brings channel 5 to 70% and cue 2 does not mention channel 5, it is still at 70% in cue 2.

Recording, updating and deleting never change later cues. Where a later cue relied on a value carrying through, it is given that value itself. Desks call this recording "cue only". Editing one look cannot spoil the rest of the show.

## Edit a cue

Click a cue to open it in the cue editor under the list.

| Field | Does |
|---|---|
| Number | The cue's number. The list stays in number order. A number another cue has is refused |
| Label | A name for the cue. Optional |
| Fade | Seconds to fade into the cue, 0 to 3600 |
| Follow | Seconds after the cue starts that the next one goes by itself. Empty is off |
| OSC | Messages sent when the cue goes, such as `/airsplice/clip/2`. Several are separated by `;` |
| MSC | A MIDI Show Control command sent when the cue goes, such as `GO 2` |

OSC and MSC are described under [Show control]({{< relref "/docs/lighting/show-control" >}}).

The cue editor also has these buttons:

| Button | Does |
|---|---|
| Edit blind | Edits the cue without playing it. See below |
| Go to | Plays this cue now, from whatever is on stage |
| Delete | Deletes the cue |
| Close | Closes the editor |

Deleting a cue does not change the looks of later cues: the next cue takes on the values the deleted one held. If you delete the active cue, the stage holds its look until the next GO, BACK or Release, and GO then plays the cue that came after it.

## Edit a cue blind

To change a cue without playing it, open it and click **Edit blind** (Cmd-B). The Live view then shows that cue's look, with each value colored by where it comes from in that cue. Whatever you set goes straight into the cue, cue only, so later cues keep their looks.

The stage is not touched, unless the cue you are editing is the one on stage. Opening another cue while blind edits that one. **Done**, or Cmd-B again, goes back to the stage.

Record and Update do nothing while editing blind, because your changes are already in the cue.

## Playback

The playback bar along the bottom has GO, Back, the active and next cues with a progress bar, Release, the Master and Blackout.

| Control | Key | Does |
|---|---|---|
| GO | Space | Fades from whatever is on stage, even mid-fade, to the next cue, in that cue's fade time |
| Back | Shift-Space | Returns to the cue before in one second. Sends no OSC or MSC |
| Release | | Fades the cue list out in one second, back to nothing set |
| Master | | Scales every intensity |
| Blackout | | Takes every intensity to zero until you switch it off |

You can also play any cue directly: double-click it in the list, or open it and click **Go to**. The cue fades in over its own fade time, and its OSC and MSC are sent.

In the cue list, the active cue and the cue GO will play next are marked, and the active cue shows its fade as it runs. At the end of the list, GO does nothing and the status bar says so.

### Follow

A cue with a follow time starts the next cue by itself that many seconds after it starts. The followed cue fades in and sends its OSC and MSC as if you had pressed GO. BACK and Release cancel a follow that is waiting.

### What fades and what snaps

Intensity, color, position and other continuous controls fade. Clip and Control, color and gobo wheels, macros and effects snap to their new values at the start of a fade, as desks do.

### The Master and Blackout

The Master and Blackout act on intensity only. Position and color hold, so lights come back where they were. A fixture dimmed by scaling its colors, such as an RGB LED with no dimmer, has its colors scaled.

## The stage between launches

By default the console brings the stage back as you left it when it opens: the cue you were in, levels set by hand, the Master and Blackout. See Startup under [Settings]({{< relref "/docs/lighting/settings" >}}).
