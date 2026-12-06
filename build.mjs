// Writes dist/ from src/presets.mjs: the stylesheet (and a minified copy), the presets as JSON, and the ESM
// module with the same values for code that cannot read CSS (React Native, a Python build reading the JSON).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { TILE, STRENGTHS, LOOKS, DEFAULT_LOOK, PRESETS, DEFAULT_PRESET } from "./src/presets.mjs";

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const NAME = `${pkg.name}@${pkg.version}`;
mkdirSync(new URL("./dist/", import.meta.url), { recursive: true });

export function tile(alpha, ink) {
  const c = ink === "light" ? "1" : "0";
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${TILE}' height='${TILE}'><filter id='n'>`
    + `<feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/>`
    + `<feColorMatrix values='0 0 0 0 ${c} 0 0 0 0 ${c} 0 0 0 0 ${c} 0 0 0 ${String(alpha).replace(/^0\./, ".")} 0'/></filter>`
    + `<rect width='100%' height='100%' filter='url(#n)'/></svg>`;
  const enc = svg.replace(/</g, "%3C").replace(/>/g, "%3E").replace(/#/g, "%23").replace(/%(?![0-9A-F]{2})/g, "%25");
  return `url("data:image/svg+xml,${enc}")`;
}

const S = Object.keys(STRENGTHS);
const lookVars = (l) => [
  `--bd-top: ${l.top}`, `--bd-mid: ${l.mid}`, `--bd-foot: ${l.foot}`, `--bd-base: ${l.base || l.mid}`,
  ...S.map((s) => `--bd-grain-${s}: var(--bd-tile-${s}-${l.ink})`),
  `--bd-grain-default: var(--bd-grain-${l.strength})`,
  `--bd-card: ${l.card}`, `--bd-card-paper: ${l.cardPaper}`, `--bd-card-line: ${l.cardLine}`, `--bd-edge: ${l.edge}`,
  `--bd-shadow: ${l.shadow}`, `--bd-on: ${l.on}`, `--bd-on-faint: ${l.onFaint}`,
  `color-scheme: ${l.ink === "light" ? "dark" : "light"}`,
].join(";\n  ") + ";";

// One half of a preset: its look's values, its grain (none for "plain") and its light, set in full so the light half
// and the dark half can differ in each.
const presetVars = (h) => lookVars(LOOKS[h.look]).replace(/;$/, "") + ";\n  "
  + `--bd-grain: ${h.strength === "plain" ? "none" : `var(--bd-grain-${h.strength})`};\n  `
  + `background-image: var(--bd-grain, var(--bd-grain-default)), ${h.above
    ? "radial-gradient(120% 80% at 50% -10%, var(--bd-top) 0%, var(--bd-mid) 55%, var(--bd-foot) 100%)"
    : "linear-gradient(var(--bd-base), var(--bd-base))"};`;
for (const p of PRESETS) for (const h of [p.light, p.dark]) {
  if (!LOOKS[h.look]) throw new Error(`preset ${p.id}: no look ${h.look}`);
  if (h.strength !== "plain" && !STRENGTHS[h.strength]) throw new Error(`preset ${p.id}: no strength ${h.strength}`);
}

// The default look comes first: its block also answers to plain .bd, and a look named on the same
// element (class="bd bd-dusk") must come later in the file to win over it at the same specificity.
const names = [DEFAULT_LOOK, ...Object.keys(LOOKS).filter((n) => n !== DEFAULT_LOOK)];
const sel = (n) => (n === DEFAULT_LOOK ? `.bd, .bd-${n}` : `.bd-${n}`);
const themed = (n, scope) => (n === DEFAULT_LOOK ? [`.bd-themed.bd`, `.bd-themed.bd-${n}`] : [`.bd-themed.bd-${n}`])
  .map((s) => `${scope} ${s}`).join(", ");

let css = `/* ${NAME}: a fine grain blended soft-light over an even ground, with a soft pool of light at the top on request (bd-above).
   Generated from src/presets.mjs by build.mjs. Use: class="bd" (the ${DEFAULT_LOOK} look), or a look by name
   ("bd-mist"), with a strength ("bd-strong"), "bd-above" for light from above and "bd-themed" to follow the dark scheme. A card on it: "bd-card". */

:root {
  ${S.flatMap((s) => ["dark", "light"].map((ink) => `--bd-tile-${s}-${ink}: ${tile(STRENGTHS[s][ink], ink)}`)).join(";\n  ")};
}

${names.map((n) => `.bd-${n}`).concat(".bd").join(", ")} {
  background-color: var(--bd-base);
  background-image: var(--bd-grain, var(--bd-grain-default)), linear-gradient(var(--bd-base), var(--bd-base));
  background-size: ${TILE}px ${TILE}px, auto;
  background-blend-mode: soft-light, normal;
  background-attachment: var(--bd-attach, fixed);
}

${names.map((n) => `${sel(n)} {\n  ${lookVars(LOOKS[n])}\n}`).join("\n")}

/* Strength: the grain's weight, over any look. bd-plain draws the light alone. */
${S.map((s) => `.bd-${s} { --bd-grain: var(--bd-grain-${s}); }`).join("\n")}
.bd-plain { --bd-grain: none; }
/* Light: even by default, the look's own colour flat under the grain. bd-above adds a soft pool of light at the
   top. It sets the image on the element itself, so a look nested inside keeps its own light. */
.bd-above { background-image: var(--bd-grain, var(--bd-grain-default)), radial-gradient(120% 80% at 50% -10%, var(--bd-top) 0%, var(--bd-mid) 55%, var(--bd-foot) 100%); }
/* Scrolls with the content instead of staying fixed to the window. */
.bd-scroll { --bd-attach: scroll; }

/* bd-themed: the look's dark partner when the page is dark (data-theme="dark", or the system's dark scheme
   while data-theme is unset). */
${names.filter((n) => LOOKS[n].dark).map((n) => `${themed(n, ':root[data-theme="dark"]')} {\n  ${lookVars(LOOKS[LOOKS[n].dark])}\n}`).join("\n")}
@media (prefers-color-scheme: dark) {
${names.filter((n) => LOOKS[n].dark).map((n) => `${themed(n, ':root:not([data-theme="light"])')} {\n  ${lookVars(LOOKS[LOOKS[n].dark])}\n}`).join("\n")}
}

/* Presets: class="bd bd-preset-<id>", one choice that follows the theme by itself (src/presets.mjs). */
${PRESETS.map((p) => `.bd-preset-${p.id} {\n  ${presetVars(p.light)}\n}`).join("\n")}
${PRESETS.map((p) => `:root[data-theme="dark"] .bd-preset-${p.id} {\n  ${presetVars(p.dark)}\n}`).join("\n")}
@media (prefers-color-scheme: dark) {
${PRESETS.map((p) => `:root:not([data-theme="light"]) .bd-preset-${p.id} {\n  ${presetVars(p.dark)}\n}`).join("\n")}
}

/* A card on the ground: its own light paper, a hairline and a soft shadow, from the look it sits on. */
.bd-card {
  --bd-paper: var(--bd-card-paper, #F1F3F6);
  background: var(--bd-card, #FFFFFF);
  border: 1px solid var(--bd-edge, #9DA8B6);
  border-radius: 12px;
  box-shadow: var(--bd-shadow, 0 1px 2px rgba(15, 29, 48, .10), 0 8px 18px rgba(15, 29, 48, .12));
}
/* Text set straight on the ground. */
.bd-on { color: var(--bd-on); }
.bd-on-faint { color: var(--bd-on-faint); }
`;

const min = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};,])\s*/g, "$1").replace(/;}/g, "}").trim();
writeFileSync(new URL("./dist/backdrop.css", import.meta.url), css);
writeFileSync(new URL("./dist/backdrop.min.css", import.meta.url), `/* ${NAME} */${min}\n`);

const tiles = Object.fromEntries(S.map((s) => [s, { dark: tile(STRENGTHS[s].dark, "dark"), light: tile(STRENGTHS[s].light, "light") }]));
const data = { name: pkg.name, version: pkg.version, tile: TILE, defaultLook: DEFAULT_LOOK, strengths: STRENGTHS, tiles, looks: LOOKS,
  defaultPreset: DEFAULT_PRESET, presets: PRESETS };
writeFileSync(new URL("./dist/presets.json", import.meta.url), JSON.stringify(data, null, 2) + "\n");

writeFileSync(new URL("./dist/index.js", import.meta.url), `// ${NAME}. Generated by build.mjs.
const data = ${JSON.stringify(data)};
export const VERSION = data.version;
export const LOOKS = data.looks;
export const STRENGTHS = data.strengths;
export const DEFAULT_LOOK = data.defaultLook;
/** The ten presets, each a pair: { id, name, about, light: { look, strength, above? }, dark: {...} }. The first is the default. */
export const PRESETS = data.presets;
export const DEFAULT_PRESET = data.defaultPreset;
/** The classes for a preset on <body>: "bd bd-preset-<id>". It follows data-theme by itself. */
export const presetClass = (id = data.defaultPreset) => \`bd bd-preset-\${data.presets.some((p) => p.id === id) ? id : data.defaultPreset}\`;
/** The flat colour of a preset's half, for a swatch in a settings list. */
export const presetSwatch = (id = data.defaultPreset, dark = false) => { const p = data.presets.find((x) => x.id === id) || data.presets[0];
  const l = data.looks[(dark ? p.dark : p.light).look]; return l.base || l.mid; };
/** The grain tile for a strength and ink, as a CSS url(). */
export const tile = (strength = "medium", ink = "dark") => data.tiles[strength][ink];
/** The light of a look: its own colour, flat. above: a soft pool of light at the top, as a radial-gradient. */
export const light = (look = DEFAULT_LOOK, above = false) => { const l = data.looks[look];
  if (!above) return \`linear-gradient(\${l.base || l.mid}, \${l.base || l.mid})\`;
  return \`radial-gradient(120% 80% at 50% -10%, \${l.top} 0%, \${l.mid} 55%, \${l.foot} 100%)\`; };
/** The whole background of a look as one CSS value (grain and light). */
export const background = (look = DEFAULT_LOOK, strength, above = false) => { const l = data.looks[look];
  return \`\${tile(strength || l.strength, l.ink)} 0 0 / ${TILE}px ${TILE}px, \${light(look, above)}\`; };
/** A React Native style: the ground without the grain, which a phone cannot blend. above: with the pool of light. */
export const nativeGround = (look = DEFAULT_LOOK, above = false) => { const l = data.looks[look];
  const commas = (v) => v.replace(/(rgb|hsl)\\(([^)]+)\\)/g, (m, f, a) => \`\${f}(\${a.trim().split(/\\s+/).join(", ")})\`);
  if (!above) return { backgroundColor: commas(l.base || l.mid) };
  return { backgroundColor: commas(l.base || l.mid), experimental_backgroundImage: commas(light(look, true)) }; };
/** The pinned CDN address of the stylesheet for this version (or another). */
export const cdn = (version = data.version, file = "backdrop.min.css") => \`https://cdn.jsdelivr.net/npm/\${data.name}@\${version}/dist/\${file}\`;
`);

writeFileSync(new URL("./dist/index.d.ts", import.meta.url), `export type Strength = ${S.map((s) => `"${s}"`).join(" | ")};
export type LookName = ${names.map((n) => `"${n}"`).join(" | ")};
export interface Look { about: string; top: string; mid: string; foot: string; base?: string; ink: "dark" | "light";
  strength: Strength; card: string; cardPaper: string; cardLine: string; edge: string; shadow: string; on: string; onFaint: string; dark?: LookName; }
export declare const VERSION: string;
export declare const LOOKS: Record<LookName, Look>;
export declare const STRENGTHS: Record<Strength, { dark: number; light: number }>;
export declare const DEFAULT_LOOK: LookName;
export type PresetId = ${PRESETS.map((p) => `"${p.id}"`).join(" | ")};
export interface PresetHalf { look: LookName; strength: Strength | "plain"; above?: boolean; }
export interface Preset { id: PresetId; name: string; about: string; light: PresetHalf; dark: PresetHalf; }
export declare const PRESETS: Preset[];
export declare const DEFAULT_PRESET: PresetId;
export declare function presetClass(id?: PresetId): string;
export declare function presetSwatch(id?: PresetId, dark?: boolean): string;
export declare function tile(strength?: Strength, ink?: "dark" | "light"): string;
export declare function light(look?: LookName, above?: boolean): string;
export declare function background(look?: LookName, strength?: Strength, above?: boolean): string;
export declare function nativeGround(look?: LookName, above?: boolean): { backgroundColor: string; experimental_backgroundImage?: string };
export declare function cdn(version?: string, file?: string): string;
`);
console.log(`built ${NAME}`);
