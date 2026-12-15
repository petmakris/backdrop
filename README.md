> **This repository is archived.** The tool is maintained in another repository since 15 December 2026, and its releases come from there.

Install it from npm: `npm install @petmakris/backdrop`. The page is at https://petmakris.github.io/backdrop/.

---

<p align="center">
  <a href="https://petmakris.github.io/backdrop/"><img src="https://raw.githubusercontent.com/petmakris/backdrop/main/media/hero.jpg" alt="backdrop: light from above and a fine grain" width="100%"></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@petmakris/backdrop"><img src="https://img.shields.io/npm/v/@petmakris/backdrop?color=4A5263&label=npm" alt="npm version"></a>
  <a href="https://www.jsdelivr.com/package/npm/@petmakris/backdrop"><img src="https://img.shields.io/jsdelivr/npm/hm/@petmakris/backdrop?color=4A5263" alt="jsDelivr"></a>
  <img src="https://img.shields.io/bundlejs/size/@petmakris/backdrop?color=4A5263&label=js" alt="size">
  <img src="https://img.shields.io/npm/l/@petmakris/backdrop?color=4A5263" alt="MIT">
</p>

<p align="center"><b><a href="https://petmakris.github.io/backdrop/">Try every look live →</a></b></p>

A fine grain blended over an even ground, with a soft pool of light at the top on request. One class gives a page a surface instead of a flat fill. Ten looks, five grain strengths, a dark partner for each light look, and the same values for JavaScript and React Native.

```html
<body class="bd">                          <!-- mist with soft grain, the default -->
<body class="bd bd-themed">                 <!-- mist, dark partner on dark pages -->
<body class="bd bd-dusk bd-strong">        <!-- dusk, heavier grain -->
<body class="bd bd-above">                 <!-- mist, lit from above -->
```

## Ten presets for a settings list

An app that lets people choose a background needs one setting. Each preset is a pair: a ground for the light theme and its partner for the dark theme. That makes ten for light and ten for dark, and a dark ground never ends up under dark text.

```html
<body class="bd bd-preset-mist">            <!-- follows data-theme by itself -->
```

| Preset | Light theme | Dark theme |
|---|---|---|
| `mist` | mist, soft grain (the default) | graphite, soft grain |
| `mist-lit` | mist, soft, light from above | graphite, soft, light from above |
| `haze` | haze, faint grain | graphite, faint grain |
| `frost` | frost, strong grain | abyss, strong grain |
| `snow` | snow, strong, light from above | abyss, strong, light from above |
| `slate` | slate, medium grain | dusk, medium grain |
| `slate-lit` | slate, medium, light from above | dusk, medium, light from above |
| `storm` | slate, soft grain | storm, soft grain |
| `night` | frost, soft grain | slate-night, medium grain |
| `plain` | mist, no grain | graphite, no grain |

In code, `PRESETS` lists them with a name and a sentence each, `presetClass(id)` gives the classes for `<body>`, and `presetSwatch(id, dark)` gives a flat colour for the swatch in the list. `presets.json` holds the same list for code that cannot import a module.

## Ten looks

<a href="https://petmakris.github.io/backdrop/"><img src="https://raw.githubusercontent.com/petmakris/backdrop/main/media/looks.jpg" alt="The ten looks: slate, slate-night, dusk, storm, mist, haze, frost, snow, abyss, graphite" width="100%"></a>

## Install

**In an app.** Install it and import the stylesheet once.

```sh
npm i @petmakris/backdrop
```

```js
import "@petmakris/backdrop/backdrop.css";
```

**In a single HTML file.** Pin the version when the file is made, so it never changes under it. Link it, or paste the contents of `dist/backdrop.min.css` into a `<style>` so the file works offline.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@petmakris/backdrop@0.2.0/dist/backdrop.min.css">
```

## Every class

| Class | What it does |
|---|---|
| `bd` | The default look, mist, with its soft grain. |
| `bd-slate` `bd-slate-night` `bd-dusk` `bd-storm` `bd-mist` `bd-haze` `bd-frost` `bd-snow` `bd-abyss` `bd-graphite` | A look by name. |
| `bd-plain` `bd-whisper` `bd-soft` `bd-medium` `bd-strong` | The grain's weight, over any look. |
| `bd-above` | Light from above: a soft pool of light at the top. Without it the ground is even, the look's own colour under the grain. |
| `bd-themed` | Turns into the look's dark partner when the page is dark: `data-theme="dark"` on `<html>`, or the system's dark scheme. |
| `bd-scroll` | Scrolls with the content. By default the backdrop stays fixed to the window. |
| `bd-card` | A card on the backdrop, with a hairline and a soft shadow in the look's colours. |
| `bd-on` `bd-on-faint` | Text set straight on the backdrop. |

Make a look of your own by setting `--bd-base` on an element with `bd`, and `--bd-top`, `--bd-mid` and `--bd-foot` for `bd-above`.

## In code and on phones

```js
import { background, nativeGround, tile, cdn, LOOKS } from "@petmakris/backdrop";

background("storm");      // the whole CSS background value: grain and light
nativeGround("mist");     // a React Native style: the light, without the grain
tile("strong", "light");  // a grain tile as a CSS url()
cdn();                    // the pinned CDN address of this version
```

`@petmakris/backdrop/presets.json` holds the same values for anything that is not JavaScript.

## Change a look

Every value lives in `src/presets.mjs`. `npm test` builds `dist/` and checks it.

MIT
