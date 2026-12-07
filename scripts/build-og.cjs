/**
 * Rasterize build/og-image.svg into site/og-image.png (1200x630 social card
 * used by og:image / twitter:image). Run via `npm run og` when the SVG changes.
 */
const fs = require("node:fs");
const path = require("node:path");
const { Resvg } = require("@resvg/resvg-js");

const ROOT = path.resolve(__dirname, "..");
const SVG_PATH = path.join(ROOT, "build", "og-image.svg");
const OUT_PATH = path.join(ROOT, "site", "og-image.png");

const svg = fs.readFileSync(SVG_PATH, "utf8");
const png = new Resvg(svg, {
  fitTo: { mode: "width", value: 1200 },
  font: { loadSystemFonts: true, defaultFontFamily: "Arial" },
  shapeRendering: 2,
  textRendering: 1,
})
  .render()
  .asPng();

fs.writeFileSync(OUT_PATH, png);
console.log(`[og] wrote ${path.relative(ROOT, OUT_PATH)} (${png.length} bytes)`);
