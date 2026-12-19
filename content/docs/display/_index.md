---
title: Display
weight: 50
description: Shows video sources full screen on the monitors you choose.
---

Display puts a video source full screen on each monitor you choose. Sources are OMT senders on the network, and Syphon (macOS) or Spout (Windows) apps on the same computer, such as Player's and Graphics' sharing outputs. Each monitor shows its own source, and one source's sound can play on an audio device.

It runs on macOS, Linux (including the Raspberry Pi 5) and Windows.

## Run it

Display builds against crates in the Player's repository, checked out beside it. See [Getting started]({{< relref "/docs/getting-started" >}}) for what a build needs.

```sh
git clone https://github.com/airsplice/player
git clone https://github.com/airsplice/display
cd display
cargo run --release
```

## A first session

{{% steps %}}

### Start a sender

In Player, switch on sharing in Settings > Outputs > Sharing. On another computer use OMT. On the same Mac, Syphon works too.

### Find it in Display

The sender appears in the list on the left. Its dot lights while a picture is being received.

### Give it to a monitor

On a monitor's card, pick the source from the menu under the preview. The picture goes full screen on that monitor.

{{% /steps %}}

## In this section

- [Sources and monitors]({{< relref "/docs/display/using" >}}): what is found, how monitors are assigned, and sound.
- [Show files]({{< relref "/docs/display/show-files" >}}): saving which monitor shows what, and the `display` section of an `.airsplice` file.
- [Limitations and development]({{< relref "/docs/display/limitations" >}}): what it does not do yet, and how to work on it.
