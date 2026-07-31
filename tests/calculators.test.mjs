import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = await readFile(new URL("../lib/calculators.ts", import.meta.url), "utf8");
const slugs = [...source.matchAll(/slug:\s*"([^"]+-calculator)"/g)].map((match) => match[1]);

test("ships twenty unique calculator landing pages", () => {
  assert.equal(slugs.length, 20);
  assert.equal(new Set(slugs).size, 20);
});

test("every calculator documents a formula, limitations and search summary", () => {
  const entries = source.split(/\n  \{\n    slug:/).slice(1);
  assert.equal(entries.length, 20);
  for (const entry of entries) {
    assert.match(entry, /summary:/);
    assert.match(entry, /description:/);
    assert.match(entry, /formula:/);
    assert.match(entry, /tips:\s*\[/);
  }
});
