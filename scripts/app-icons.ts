/** Makes the icon files from the logo in src/components/pixel-art/logo.ts. Run by hand after changing it: npm run icons */
import { mkdirSync, writeFileSync } from "node:fs";
import { crc32, deflateSync } from "node:zlib";
import { logo, smallLogo, squareLogo } from "../src/components/pixel-art/logo.ts";
import type { Sprite } from "../src/components/pixel-art/PixelSprite.tsx";

function chunk(type: string, data: Buffer): Buffer {
  const body = Buffer.concat([Buffer.from(type), data]);
  const length = Buffer.alloc(4);
  const sum = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  sum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, sum]);
}

/** RGBA, so the corners around the badge are transparent. */
function png({ rows, palette }: Sprite, size: number): Buffer {
  const at = (i: number) => Math.floor((i * rows.length) / size);
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header.set([8, 6, 0, 0, 0], 8);
  const tones = new Map(Object.entries(palette).map(([key, hex]) => [key, Buffer.from(`${hex.slice(1)}ff`, "hex")]));
  const clear = Buffer.alloc(4);
  const lines = Array.from({ length: size }, (_, y) => {
    const row = rows[at(y)]!;
    return Buffer.concat([Buffer.from([0]), ...Array.from({ length: size }, (_, x) => tones.get(row[at(x)]!) ?? clear)]);
  });
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  return Buffer.concat([signature, chunk("IHDR", header), chunk("IDAT", deflateSync(Buffer.concat(lines), { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

function paths({ rows, palette }: Sprite): string {
  return Object.entries(palette)
    .map(([key, color]) => {
      const runs = rows.flatMap((row, y) => [...row.matchAll(new RegExp(`${key}+`, "g"))].map((run) => `M${run.index} ${y}h${run[0].length}v1H${run.index}z`));
      return runs.length ? `<path fill="${color}" d="${runs.join("")}"/>` : "";
    })
    .join("");
}

/** For browser tabs. Where the icon is tiny, the picture changes to the one made for 16 x 16. */
function svg(): string {
  const style = "<style>.s{display:none}@media(max-width:24px){.s{display:inline}.l{display:none}}</style>";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">${style}<g class="l">${paths(logo)}</g><g class="s" transform="scale(2)">${paths(smallLogo)}</g></svg>\n`;
}

mkdirSync("public/icons", { recursive: true });
writeFileSync("public/icons/icon-192.png", png(logo, 192));
writeFileSync("public/icons/icon-512.png", png(logo, 512));
// Android cuts out a circle or another shape, the iPhone rounds the corners.
writeFileSync("public/icons/icon-maskable-512.png", png(squareLogo(8), 512));
writeFileSync("src/app/apple-icon.png", png(squareLogo(2), 180));
writeFileSync("src/app/icon.svg", svg());
console.log("App icons made.");
