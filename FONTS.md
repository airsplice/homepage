# Fonts and images

## Fonts

Both are served from `static/fonts/`, not from a font service. Each is under
the [SIL Open Font License 1.1](https://openfontlicense.org).

| File | Font | From |
|------|------|------|
| `archivo-latin-wdth-normal.woff2` | Archivo, variable in weight (100 to 900) and width (62% to 125%), Latin | the npm package `@fontsource-variable/archivo` 5.3.1 |
| `jetbrains-mono-latin-wght-normal.woff2` | JetBrains Mono, variable in weight, Latin | the npm package `@fontsource-variable/jetbrains-mono` 5.3.1 |

Copyright 2020 The Archivo Project Authors
(https://github.com/Omnibus-Type/Archivo) and Copyright 2020 The JetBrains
Mono Project Authors (https://github.com/JetBrains/JetBrainsMono).

## Images

| File | What | From |
|------|------|------|
| `static/images/airsplice.svg`, `favicon.svg` | the Airsplice mark | `branding/main.svg` |
| `static/images/apps/*.svg` | each app's icon | `branding/player.svg`, `graphics.svg`, `lights.svg` (as `lighting.svg`) and `display.svg` |
| `static/images/shots/*.png` | screenshots of the apps | taken from the apps themselves; see the README |
| `themes/hextra` | the documentation theme | [Hextra](https://github.com/imfing/hextra) v0.13.0, MIT, as a git submodule |

The site's colors are the icons' own: the near-black of their backgrounds,
their off-white, and one accent for each app.
