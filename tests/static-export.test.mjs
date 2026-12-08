import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";

const root = new URL("../", import.meta.url);
const out = new URL("out/", root);
const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim();
const basePath = configuredBasePath
  ? `/${configuredBasePath.replace(/^\/+|\/+$/g, "")}`
  : "";

function removeBasePath(pathname) {
  if (!basePath) return pathname;
  if (pathname === basePath) return "/";
  assert.ok(
    pathname.startsWith(`${basePath}/`),
    `Root-relative URL must include the configured base path: ${pathname}`,
  );
  return pathname.slice(basePath.length);
}

async function exported(relativePath) {
  return readFile(new URL(relativePath, out), "utf8");
}

test("static export contains every public route and discovery file", async () => {
  for (const path of [
    "index.html",
    "404.html",
    "robots.txt",
    "sitemap.xml",
    "work/food-systems-transformation-archetypes/index.html",
    "work/undesirable-resilience-bridging-concept/index.html",
    "Andre-Zuanazzi-Dornelles-CV-2026.pdf",
    "hero-theme2-v2.png",
    "og.png",
    "leipzig-workshop.jpg",
  ]) {
    await access(new URL(path, out));
  }
});

test("exported pages preserve Work, evidence boundaries, metadata and anonymous compatibility", async () => {
  const home = await exported("index.html");
  const work = await exported("work/food-systems-transformation-archetypes/index.html");
  const bridging = await exported(
    "work/undesirable-resilience-bridging-concept/index.html",
  );

  assert.match(home, /Featured work/);
  assert.match(home, /work\/food-systems-transformation-archetypes/);
  assert.match(home, /work\/undesirable-resilience-bridging-concept/);
  assert.match(home, /Andre-Zuanazzi-Dornelles-CV-2026\.pdf/);
  assert.match(work, /5 structure metrics/);
  assert.match(work, /not causal effects/);
  assert.match(work, /FoodSystemsTransformationArchetypes/);
  assert.match(work, /rel="canonical"/);
  assert.match(bridging, /Lock-in as a bridging concept/);
  assert.match(bridging, /1,697/);
  assert.match(bridging, /10\.1017\/sus\.2020\.15/);
  assert.match(bridging, /rel="canonical"/);
  assert.doesNotMatch(`${home}${work}${bridging}`, /signin-with-chatgpt|oai-authenticated-user/i);
});

test("all root-relative links in exported HTML resolve inside the export", async () => {
  const pages = [
    await exported("index.html"),
    await exported("work/food-systems-transformation-archetypes/index.html"),
    await exported("work/undesirable-resilience-bridging-concept/index.html"),
    await exported("404.html"),
  ];
  const links = new Set(
    pages.flatMap((html) =>
      [...html.matchAll(/(?:href|src)="(\/[^"]+)"/g)].map((match) => match[1]),
    ),
  );

  for (const link of links) {
    const pathname = removeBasePath(link.split(/[?#]/, 1)[0]);
    if (pathname.startsWith("/_next/")) {
      await access(new URL(pathname.slice(1), out));
      continue;
    }
    const relative = pathname.replace(/^\//, "");
    const candidates = [relative, `${relative}.html`, join(relative, "index.html")];
    let resolved = false;
    for (const candidate of candidates) {
      try {
        await access(new URL(candidate || "index.html", out));
        resolved = true;
        break;
      } catch {
        // Try the next valid static-export representation.
      }
    }
    assert.equal(resolved, true, `Unresolved internal asset or route: ${link}`);
  }
});

test("exported pages retain core accessibility safeguards", async () => {
  const home = await exported("index.html");
  const work = await exported("work/food-systems-transformation-archetypes/index.html");
  const bridging = await exported(
    "work/undesirable-resilience-bridging-concept/index.html",
  );
  const cssFiles = [...home.matchAll(/href="(\/[^"]*_next\/static\/[^"]+\.css)"/g)];
  const css = (
    await Promise.all(
      cssFiles.map((match) => exported(removeBasePath(match[1]).slice(1))),
    )
  ).join("\n");

  for (const [name, html] of [
    ["home", home],
    ["work", work],
    ["bridging", bridging],
  ]) {
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `${name}: one h1`);
    assert.match(html, /class="skip-link"/);
    assert.match(html, /<main\b/);
    assert.doesNotMatch(html, /<img(?![^>]*\balt=)[^>]*>/i);
    assert.doesNotMatch(html, /target="_blank"(?![^>]*rel="[^"]*noreferrer)/i);
  }

  assert.match(css, /:focus-visible/);
  assert.match(css, /outline:\s*3px solid var\(--aqua\)/);
  assert.match(css, /@media \(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /@media \(max-width:\s*719px\)/);
});

test("website palette meets WCAG AA contrast for recurring text", () => {
  function luminance(hex) {
    const channels = hex.match(/[a-f\d]{2}/gi).map((value) => {
      const channel = Number.parseInt(value, 16) / 255;
      return channel <= 0.04045
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function ratio(foreground, background) {
    const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
    return (values[0] + 0.05) / (values[1] + 0.05);
  }

  for (const foreground of ["F1F6F5", "A8B6B7", "238F8A", "74D7D0"]) {
    assert.ok(
      ratio(foreground, "020405") >= 4.5,
      `#${foreground} must meet 4.5:1 against #020405`,
    );
  }
});
