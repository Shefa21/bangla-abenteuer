import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { test } from "node:test";

test("every page is saved for offline use", () => {
  const pages = globSync("src/app/**/page.tsx").map((file) => {
    const parts = file.replaceAll("\\", "/").split("/").slice(2, -1);
    return `/${parts.filter((part) => !part.startsWith("(")).join("/")}`;
  });
  const list = /const PAGES = (\[.*?\]);/s.exec(readFileSync("public/sw.js", "utf8"))?.[1] ?? "[]";
  assert.deepEqual((JSON.parse(list) as string[]).sort(), pages.sort());
});
