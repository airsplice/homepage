# Airsplice homepage

The site for the Airsplice tools ([Player](https://github.com/airsplice/player),
[Graphics](https://github.com/airsplice/graphics),
[Lighting](https://github.com/airsplice/lighting) and
[Display](https://github.com/airsplice/display)), built with
[Hugo](https://gohugo.io/) and [Tailwind CSS](https://tailwindcss.com).

## Setup

```bash
git submodule update --init   # the documentation's theme
mise install
```

[mise](https://mise.jdx.dev) installs the pinned Hugo and the Tailwind CLI
(a single binary: no Node, no `node_modules`).

## Tasks

| Task | Description |
|------|-------------|
| `mise run dev` | Start the development server, with drafts |
| `mise run css:watch` | Rebuild the CSS as templates change (in a second terminal) |
| `mise run build` | Build the CSS, then the site into `docs/` |
| `mise run serve` | Serve without drafts, as production |
| `mise run clean` | Remove `docs/` |
| `mise run rebuild` | Clean and build |

Tailwind writes `static/css/tailwind.css` from the classes it finds in
`layouts/` and `content/`, so run `css:build` (or `build`) after changing
them. The file is committed.

## Where things are

| Path | What |
|------|------|
| `content/_index.md` | the home page's title and description; its sections are in `layouts/index.html` |
| `content/apps/*.md` | one page for each app: everything on it is front matter |
| `layouts/_default/baseof.html` | the page shell: head, fonts, nav, footer |
| `layouts/apps/single.html` | an app's page |
| `tailwind.config.js` | the colors (the icons' own) and fonts |
| `assets/css/input.css` | the few styles that are not Tailwind utilities |

| `layouts/partials/site/` | the site's own nav, footer and diagram |
| `content/docs/` | the documentation, in Markdown |
| `themes/hextra/` | the documentation's theme, a git submodule |

### Documentation

`content/docs/` is drawn by [Hextra](https://imfing.github.io/hextra/)
(MIT), pinned as a git submodule at a release tag. The rest of the site
keeps its own layouts; only pages under `docs` use the theme.

- A page is a Markdown file with `title`, `weight` (its place in the
  sidebar) and `description`. A folder with an `_index.md` is a section.
- Link between pages with `{{< relref "/docs/player/sharing" >}}`: the
  build fails on a link to a page that is not there.
- Hextra's shortcodes are available: `callout`, `steps`, `tabs`, `cards`.
- The theme's colors and fonts are set in `assets/css/custom.css` and
  `layouts/partials/custom/`; its top bar and search are configured in
  `hugo.toml`.
- `layouts/docs/baseof.html` is a copy of the theme's base template (the
  site's own would otherwise win). Check it against
  `themes/hextra/layouts/baseof.html` when moving the theme to a new tag:
  `git -C themes/hextra checkout <tag>`.

### An app's page

Each `content/apps/<app>.md` sets `tagline`, `lede`, `features`, what it
`sends` and `takes`, `platforms`, the commands under `start`, and its
`accent` color. `version` is copied from the app's `Cargo.toml`: change it
here when the app is released.

### Screenshots

An app's `shots` lists files in `static/images/shots/`. A shot whose file
is not there is left out, so a page never shows a broken image. Add the
PNG under the name the page asks for and rebuild.

## Deployment

GitHub Pages serves `docs/` on `main`.

| Trigger | Workflow | What it does |
|---------|----------|--------------|
| PR opened or pushed | `build.yml` | Builds the site and checks the output. Gates the merge. |
| `deploy` label added | `deploy.yml` | Rebuilds and commits `docs/` to the PR's branch. |
| Merged to main | GitHub Pages | The site goes live. |

There is no custom domain yet: `baseURL` in `hugo.toml` is where GitHub
Pages serves the repository. With a domain, set `baseURL` to it and put the
domain in `static/CNAME`. Every link in the layouts is relative to
`baseURL`, so nothing else changes.

## Fonts and images

See [FONTS.md](FONTS.md). There is no analytics and no third-party script
on the site.
