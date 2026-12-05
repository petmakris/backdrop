# @petmakris/backdrop

A soft pool of light at the top of a ground, with a fine grain blended over it. One stylesheet, ten named looks, five strengths, and the same values for JavaScript and React Native.

```html
<body class="bd bd-mist bd-themed">     <!-- a look, and it follows the dark scheme -->
<div class="bd-card">…</div>            <!-- a white card on it -->
```

| Class | What it does |
|---|---|
| `bd` | the default look, slate |
| `bd-slate` `bd-slate-night` `bd-dusk` `bd-storm` `bd-mist` `bd-haze` `bd-frost` `bd-snow` `bd-abyss` `bd-graphite` | a look |
| `bd-plain` `bd-whisper` `bd-soft` `bd-medium` `bd-strong` | the grain's weight |
| `bd-themed` | the look's dark partner when the page is dark |
| `bd-scroll` | scrolls with the content instead of staying fixed |
| `bd-card`, `bd-on`, `bd-on-faint` | a card, and text set straight on the ground |

An app that is always running installs it (`npm i @petmakris/backdrop`) and imports `@petmakris/backdrop/backdrop.css`.

A file written once (a report, a trace, a deck) pins the version when it is made: it inlines `dist/backdrop.min.css` of that version, or links `https://cdn.jsdelivr.net/npm/@petmakris/backdrop@<version>/dist/backdrop.min.css`.

Code reads the same values: `background("slate")`, `nativeGround("mist")` for React Native, `cdn()`, and `dist/presets.json` for anything that is not JavaScript.

Change a look in `src/presets.mjs`, then `npm test`; `gallery.html` shows them all.
