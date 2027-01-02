// Makes every raster icon from src/app/icon.svg, on its dark tile.
// Run: node scripts/generate-icons.mjs
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import pngToIco from "png-to-ico";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const svg = await readFile(join(root, "src", "app", "icon.svg"), "utf8");

// Phones cut their own corners off icons, so these ones are square to the edge
// with a smaller mark that stays inside the safe area.
const maskable = svg
  .replace('rx="14"', 'rx="0"')
  .replace('<g fill', '<g transform="translate(32 31.4) scale(0.65) translate(-32 -31.75)" fill');

const png = (source, size) =>
  sharp(Buffer.from(source), { density: 1200 }).resize(size, size).png().toBuffer();

await mkdir(join(root, "public", "icons"), { recursive: true });
await writeFile(join(root, "public", "icons", "icon-192.png"), await png(maskable, 192));
await writeFile(join(root, "public", "icons", "icon-512.png"), await png(maskable, 512));
await writeFile(join(root, "src", "app", "apple-icon.png"), await png(maskable, 180));
await writeFile(
  join(root, "src", "app", "favicon.ico"),
  await pngToIco([await png(svg, 16), await png(svg, 32), await png(svg, 48)]),
);

console.log("Wrote icon-192, icon-512, apple-icon and favicon.ico");
