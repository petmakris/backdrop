import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { tile, light, background, nativeGround, cdn, LOOKS } from "../dist/index.js";

const css = readFileSync(new URL("../dist/backdrop.css", import.meta.url), "utf8");

// The tiles the apps drew before the package, copied from team-skills backdrop.css and lomem grain.css.
const WP = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const WP_DARK = WP.replace("0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0", "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .35 0");

test("the slate grain is the wp tile, byte for byte", () => {
  assert.equal(tile("medium", "dark"), WP);
  assert.equal(tile("medium", "light"), WP_DARK);
});

test("bd alone is mist with its soft grain, even: the look's own colour flat under the grain", () => {
  assert.match(css, /\.bd, \.bd-mist \{\n  --bd-top: rgb\(250 251 252\);\n  --bd-mid: rgb\(229 232 235\);\n  --bd-foot: rgb\(212 216 222\);/);
  assert.match(css, /\.bd, \.bd-mist \{[^}]*--bd-grain-default: var\(--bd-grain-soft\);/);
  assert.match(css, /background-image: var\(--bd-grain, var\(--bd-grain-default\)\), linear-gradient\(var\(--bd-base\), var\(--bd-base\)\);/);
});

test("bd-above is the wp light, set on the element after the base rule", () => {
  assert.match(css, /\.bd-above \{ background-image: var\(--bd-grain, var\(--bd-grain-default\)\), radial-gradient\(120% 80% at 50% -10%, var\(--bd-top\) 0%, var\(--bd-mid\) 55%, var\(--bd-foot\) 100%\); \}/);
  assert.ok(css.indexOf(".bd-above {") > css.indexOf("background-blend-mode"));
});

test("a strength set on the element wins over the look and its dark partner", () => {
  assert.ok(css.indexOf(".bd-strong {") > css.indexOf(".bd-graphite {"));
  assert.match(css, /background-image: var\(--bd-grain, var\(--bd-grain-default\)\)/);
});

test("every light look with a dark partner switches under bd-themed", () => {
  for (const [n, l] of Object.entries(LOOKS)) if (l.dark) assert.ok(css.includes(`:root[data-theme="dark"] .bd-themed.bd-${n}`), n);
});

test("the phone gets the flat colour, and the Mealy app's light with above", () => {
  assert.deepEqual(nativeGround("mist"), { backgroundColor: "rgb(229, 232, 235)" });
  assert.deepEqual(nativeGround("mist", true), { backgroundColor: "rgb(229, 232, 235)",
    experimental_backgroundImage: "radial-gradient(120% 80% at 50% -10%, rgb(250, 251, 252) 0%, rgb(229, 232, 235) 55%, rgb(212, 216, 222) 100%)" });
});

test("the CDN address is pinned to a version", () => {
  assert.equal(cdn("0.2.0"), "https://cdn.jsdelivr.net/npm/@petmakris/backdrop@0.2.0/dist/backdrop.min.css");
  assert.ok(background("slate").startsWith(tile("medium", "dark")));
});

test("light and background are flat by default, and lit from above on request", () => {
  assert.equal(light("slate"), "linear-gradient(#BCC4CF, #BCC4CF)");
  assert.ok(background("haze").endsWith("linear-gradient(rgb(233 236 240), rgb(233 236 240))"));
  assert.ok(light("slate", true).startsWith("radial-gradient(120% 80% at 50% -10%, #DCE1E8"));
});

test("a named look wins over plain .bd on the same element", () => {
  // class="bd bd-dusk": both selectors weigh one class, so the named look's block must come later
  const def = css.indexOf(".bd, .bd-mist {");
  assert.ok(def > 0, "the default block exists");
  for (const n of Object.keys(LOOKS).filter((n) => n !== "mist")) {
    const at = css.indexOf(`\n.bd-${n} {`);
    assert.ok(at > def, `.bd-${n} comes after the default block`);
  }
});

test("each look's block carries only its own text colours", () => {
  for (const [n, l] of Object.entries(LOOKS)) {
    const start = css.indexOf(n === "mist" ? ".bd, .bd-mist {" : `\n.bd-${n} {`);
    const block = css.slice(start, css.indexOf("}", start));
    assert.equal(block.split("--bd-on:").length - 1, 1, `${n} sets --bd-on once`);
    assert.ok(block.includes(`--bd-on: ${l.on}`), `${n} uses its own --bd-on`);
  }
});

test("ten presets, each a light and a dark half, with the first as the default", async () => {
  const { PRESETS, DEFAULT_PRESET, presetClass, presetSwatch } = await import("../dist/index.js");
  assert.equal(PRESETS.length, 10);
  assert.equal(DEFAULT_PRESET, PRESETS[0].id);
  for (const p of PRESETS) {
    assert.equal(LOOKS[p.light.look].ink, "dark", `${p.id}: the light half needs a light ground`);
    assert.equal(LOOKS[p.dark.look].ink, "light", `${p.id}: the dark half needs a dark ground`);
    assert.ok(css.includes(`.bd-preset-${p.id} {`), p.id);
    assert.ok(css.includes(`:root[data-theme="dark"] .bd-preset-${p.id} {`), p.id);
  }
  assert.equal(presetClass("night"), "bd bd-preset-night");
  assert.equal(presetClass("nonsense"), "bd bd-preset-mist");
  assert.equal(presetSwatch("night", true), "#0D0E13");
});

test("a preset sets its grain and its light in full, and comes after the looks so it wins", () => {
  assert.match(css, /\.bd-preset-plain \{[^}]*--bd-grain: none;/);
  assert.match(css, /\.bd-preset-mist-lit \{[^}]*radial-gradient/);
  assert.match(css, /\.bd-preset-mist \{[^}]*linear-gradient\(var\(--bd-base\), var\(--bd-base\)\)/);
  assert.ok(css.indexOf(".bd-preset-mist {") > css.indexOf(".bd-above {"));
});
