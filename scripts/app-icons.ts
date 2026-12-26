/** Draws the app icon, the letter ব on a green level tile. Run by hand after changing it: npm run icons */
import { writeFileSync } from "node:fs";
import { crc32, deflateSync } from "node:zlib";

const SIZE = 32;
const colors = { green: "#2f7d4f", light: "#4c9d69", dark: "#215c3a", dot: "#38895a", ink: "#2b211e", gold: "#f2b134", shine: "#ffd784" };
type Name = keyof typeof colors;

/** How far a pixel is from a line. */
function distance(x: number, y: number, [x1, y1, x2, y2]: readonly [number, number, number, number]): number {
  const length = (x2 - x1) ** 2 + (y2 - y1) ** 2;
  const along = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / length));
  return Math.hypot(x - x1 - along * (x2 - x1), y - y1 - along * (y2 - y1));
}

/** Everything stays inside the middle circle, because phones cut icons into different shapes. */
function isLetter(x: number, y: number): boolean {
  const headline = y >= 8 && y <= 10 && x >= 6 && x <= 25;
  const stem = x >= 20 && x <= 22 && y >= 8 && y <= 25;
  const belly = distance(x, y, [20, 11, 8, 17]) < 1.3 || distance(x, y, [8, 17, 20, 24]) < 1.3;
  return headline || stem || belly;
}

function pixel(x: number, y: number): Name {
  if (isLetter(x, y)) return isLetter(x, y - 1) ? "gold" : "shine";
  for (let dy = -2; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (isLetter(x + dx, y + dy)) return "ink";
  if (y < 2 || x < 2) return "light";
  if (y >= SIZE - 2 || x >= SIZE - 2) return "dark";
  return (x * 7 + y * 13) % 29 === 0 ? "dot" : "green";
}

const picture = Array.from({ length: SIZE }, (_, y) => Array.from({ length: SIZE }, (_, x) => pixel(x, y)));

function chunk(type: string, data: Buffer): Buffer {
  const body = Buffer.concat([Buffer.from(type), data]);
  const length = Buffer.alloc(4);
  const sum = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  sum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, sum]);
}

function png(scale: number): Buffer {
  const size = SIZE * scale;
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header.set([8, 2, 0, 0, 0], 8);
  const rows = Array.from({ length: size }, (_, y) => {
    const row = picture[Math.floor(y / scale)]!;
    return Buffer.concat([Buffer.from([0]), ...row.flatMap((name) => Array<Buffer>(scale).fill(Buffer.from(colors[name].slice(1), "hex")))]);
  });
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  return Buffer.concat([signature, chunk("IHDR", header), chunk("IDAT", deflateSync(Buffer.concat(rows), { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

function svg(): string {
  const paths = Object.entries(colors).map(([name, color]) => {
    const runs = picture.flatMap((row, y) =>
      row.flatMap((_, x) => {
        if (row[x] !== name || row[x - 1] === name) return [];
        let end = x;
        while (row[end] === name) end++;
        return [`M${x} ${y}h${end - x}v1H${x}z`];
      }),
    );
    return `<path fill="${color}" d="${runs.join("")}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" shape-rendering="crispEdges">${paths.join("")}</svg>\n`;
}

writeFileSync("public/icon-192.png", png(6));
writeFileSync("public/icon-512.png", png(16));
writeFileSync("src/app/apple-icon.png", png(6));
writeFileSync("src/app/icon.svg", svg());
console.log("App icons drawn.");
