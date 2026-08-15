import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = await readFile(new URL("../lib/calculators.ts", import.meta.url), "utf8");
const categorySource = await readFile(new URL("../lib/categories.ts", import.meta.url), "utf8");
const guideSource = await readFile(new URL("../lib/calculator-guides.ts", import.meta.url), "utf8");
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

test("ships five unique topic hubs with planning content and FAQs", () => {
  const categorySlugs = [...categorySource.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
  assert.equal(categorySlugs.length, 5);
  assert.equal(new Set(categorySlugs).size, 5);
  assert.equal((categorySource.match(/introduction:\s*"/g) ?? []).length, 5);
  assert.equal((categorySource.match(/planningSteps:\s*\[/g) ?? []).length, 5);
  assert.equal((categorySource.match(/commonMistakes:\s*\[/g) ?? []).length, 5);
  assert.equal((categorySource.match(/faqs:\s*\[/g) ?? []).length, 5);
});

test("every calculator has unique long-form search guidance", () => {
  for (const slug of slugs) assert.match(guideSource, new RegExp(`"${slug}":\\s*\\{`));
  assert.equal((guideSource.match(/metaDescription:\s*"/g) ?? []).length, 20);
  assert.equal((guideSource.match(/overview:\s*"/g) ?? []).length, 20);
  assert.equal((guideSource.match(/\n    example:\s*\{/g) ?? []).length, 20);
  assert.equal((guideSource.match(/bestFor:\s*\[/g) ?? []).length, 20);
  assert.equal((guideSource.match(/faqs:\s*\[/g) ?? []).length, 20);
});
