import assert from "node:assert/strict";
import { test } from "node:test";
import { detectBrowser, type Browser } from "../src/lib/browser.ts";

const webkit = "AppleWebKit/537.36 (KHTML, like Gecko)";
const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)";
const mac = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15";
const agents: [Browser, string, number][] = [
  ["ios", `${iphone} Version/18.5 Mobile/15E148 Safari/604.1`, 5],
  ["ios", `${iphone} CriOS/140.0.0.0 Mobile/15E148 Safari/604.1`, 5],
  ["ios", mac, 5],
  ["inApp", `${iphone} Mobile/15E148 Instagram 390.0.0.28.85`, 5],
  ["inApp", `Mozilla/5.0 (Linux; Android 15; Pixel 8; wv) ${webkit} Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/520.0;]`, 5],
  ["android", `Mozilla/5.0 (Linux; Android 10; K) ${webkit} Chrome/140.0.0.0 Mobile Safari/537.36`, 5],
  ["samsung", `Mozilla/5.0 (Linux; Android 10; K) ${webkit} SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36`, 5],
  ["firefoxAndroid", "Mozilla/5.0 (Android 15; Mobile; rv:143.0) Gecko/143.0 Firefox/143.0", 5],
  ["chrome", `Mozilla/5.0 (Windows NT 10.0; Win64; x64) ${webkit} Chrome/140.0.0.0 Safari/537.36`, 0],
  ["edge", `Mozilla/5.0 (Windows NT 10.0; Win64; x64) ${webkit} Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0`, 0],
  ["macSafari", mac, 0],
  ["none", "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:143.0) Gecko/20100101 Firefox/143.0", 0],
];

test("every browser gets its own guide for installing the app", () => {
  for (const [browser, agent, touchPoints] of agents) assert.equal(detectBrowser(agent, touchPoints), browser, agent);
});
