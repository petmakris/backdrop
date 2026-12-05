// The one source of every backdrop: a soft pool of light at the top of a ground, and a fine grain blended
// soft-light over it. build.mjs writes dist/ from this file; nothing in dist/ is edited by hand.

// The grain is an SVG noise tile. An SVG in a url() cannot read a CSS variable, so every strength and ink
// is its own tile. Dark ink shows on a light ground, light ink on a dark one.
export const TILE = 220;
export const STRENGTHS = {
  //            dark ink  light ink
  whisper: { dark: 0.2,  light: 0.15 },
  soft:    { dark: 0.28, light: 0.22 },
  medium:  { dark: 0.55, light: 0.35 },
  strong:  { dark: 0.7,  light: 0.7 },
};

// What a white card on the ground looks like, for looks that do not say otherwise.
const LIGHT_CARD = {
  card: "#FFFFFF", cardPaper: "#F1F3F6", cardLine: "#D5DBE3", edge: "#9DA8B6",
  shadow: "0 1px 2px rgba(15, 29, 48, .10), 0 8px 18px rgba(15, 29, 48, .12)",
  on: "#263040", onFaint: "#3A4555",
};

// Each look: the light's three stops (top of the pool, middle, foot), the colour behind it, the grain's ink
// and default strength, the card on it, and the look it turns into when the page is dark (with bd-themed).
// The values are the ones the apps used before the package, unchanged.
export const LOOKS = {
  slate: {
    about: "Cool grey. wp dashboard, traces, Capture reports.",
    top: "#DCE1E8", mid: "#BCC4CF", foot: "#AEB7C3", ink: "dark", strength: "medium",
    ...LIGHT_CARD, dark: "dusk",
  },
  "slate-night": {
    about: "slate in deep dark.",
    top: "#232736", mid: "#0D0E13", foot: "#07080B", ink: "light", strength: "medium",
    card: "#171A22", cardPaper: "#1D2029", cardLine: "#2A2E3A", edge: "#2E3342",
    shadow: "0 1px 2px rgba(0, 0, 0, .5), 0 8px 18px rgba(0, 0, 0, .45)", on: "#B4B9C6", onFaint: "#9CA2B1",
  },
  dusk: {
    about: "slate in the dark, as light as graphite. slate's dark partner.",
    top: "#4A5263", mid: "#2F3542", foot: "#232833", ink: "light", strength: "medium",
    card: "#3A4150", cardPaper: "#333948", cardLine: "#4E5668", edge: "#4E5668",
    shadow: "0 1px 2px rgba(0, 0, 0, .35), 0 8px 18px rgba(0, 0, 0, .3)", on: "#D3D8E0", onFaint: "#B6BCC7",
  },
  storm: {
    about: "A lighter dusk.",
    top: "#6A7385", mid: "#4A5262", foot: "#3C4352", ink: "light", strength: "medium",
    card: "#565F70", cardPaper: "#4F5868", cardLine: "#6C7588", edge: "#6C7588",
    shadow: "0 1px 2px rgba(0, 0, 0, .3), 0 8px 18px rgba(0, 0, 0, .25)", on: "#E6EAF0", onFaint: "#CDD3DC",
  },
  mist: {
    about: "Pale grey. Mealy app.",
    top: "rgb(250 251 252)", mid: "rgb(229 232 235)", foot: "rgb(212 216 222)", ink: "dark", strength: "soft",
    ...LIGHT_CARD, dark: "graphite",
  },
  haze: {
    about: "Paler grey. Mealy site.",
    top: "rgb(248 249 251)", mid: "rgb(236 239 243)", foot: "rgb(226 230 235)", base: "rgb(233 236 240)",
    ink: "dark", strength: "whisper", ...LIGHT_CARD, dark: "graphite",
  },
  frost: {
    about: "Near white with a blue cast. Tunatutor app.",
    top: "hsl(220 18% 99%)", mid: "hsl(215 22% 94%)", foot: "hsl(214 21% 90%)", ink: "dark", strength: "strong",
    ...LIGHT_CARD, dark: "abyss",
  },
  snow: {
    about: "White. Tunatutor site.",
    top: "hsl(0 0% 100%)", mid: "hsl(216 24% 97.5%)", foot: "hsl(216 24% 96%)", ink: "dark", strength: "strong",
    ...LIGHT_CARD, dark: "abyss",
  },
  abyss: {
    about: "Deep sea. Tunatutor at night.",
    top: "hsl(196 52% 6.6%)", mid: "hsl(196 52% 4.8%)", foot: "hsl(196 52% 3.6%)", ink: "light", strength: "strong",
    card: "hsl(196 40% 9%)", cardPaper: "hsl(196 40% 11%)", cardLine: "hsl(196 30% 16%)", edge: "hsl(196 30% 18%)",
    shadow: "0 1px 2px rgba(0, 0, 0, .5), 0 8px 18px rgba(0, 0, 0, .45)", on: "hsl(196 15% 78%)", onFaint: "hsl(196 12% 66%)",
  },
  graphite: {
    about: "Warm dark grey. claude-annotate canvas.",
    top: "#44443f", mid: "#2c2c2a", foot: "#1d1d1b", ink: "light", strength: "soft",
    card: "#474745", cardPaper: "#3b3b39", cardLine: "#636361", edge: "#636361",
    shadow: "0 1px 2px rgba(0,0,0,.4), 0 8px 18px rgba(0,0,0,.45)", on: "#d6d6d2", onFaint: "#bbbbb9",
  },
};

export const DEFAULT_LOOK = "slate";
