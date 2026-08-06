import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const homePath = new URL("app/page.tsx", root);
const casePath = new URL(
  "app/work/food-systems-transformation-archetypes/page.tsx",
  root,
);
const cssPath = new URL("app/globals.css", root);

test("homepage exposes Work as evidence rather than replacing publications", async () => {
  const home = await readFile(homePath, "utf8");

  assert.match(home, /Featured work/);
  assert.match(home, /From 161 National Food Systems to Three Transformation Archetypes/);
  assert.match(home, /href="\/work\/food-systems-transformation-archetypes"/);
  assert.match(home, /Selected publications/);
  assert.match(home, /36<\/strong><span>metrics acquired/);
});

test("case page preserves the claim boundaries and primary evidence links", async () => {
  const page = await readFile(casePath, "utf8");

  assert.match(page, /1995–2015/);
  assert.match(page, /36<\/dd>/);
  assert.match(page, /5 structure metrics/);
  assert.match(page, /Thirty-index validation/);
  assert.match(page, /published CRediT contribution statement/);
  assert.match(page, /not causal effects/);
  assert.match(page, /No measured policy adoption/);
  assert.match(page, /No inspected lockfile, automated tests, or one-command run/);
  assert.match(page, /https:\/\/doi\.org\/10\.1007\/s11625-022-01102-5/);
  assert.match(page, /github\.com\/adornelles\/FoodSystemsTransformationArchetypes/);
  assert.doesNotMatch(page, /generative AI|large language model|policy impact/i);
});

test("desktop and mobile layouts retain the full evidence chain", async () => {
  const css = await readFile(cssPath, "utf8");
  const page = await readFile(casePath, "utf8");

  assert.match(css, /@media \(max-width: 719px\)/);
  assert.match(css, /@media \(min-width: 1080px\)/);
  assert.match(css, /\.case-stats \{ grid-template-columns: repeat\(2, 1fr\); \}/);
  assert.match(css, /\.case-section \{ grid-template-columns: minmax\(10rem, \.25fr\) minmax\(0, 1fr\); \}/);

  for (const anchor of [
    "problem",
    "contribution",
    "workflow",
    "findings",
    "evidence",
    "limitations",
  ]) {
    assert.match(page, new RegExp(`id="${anchor}"`));
  }
});
