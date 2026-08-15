import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`https://build.easytool.me${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished BuildCalc homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>BuildCalc — Free Construction &amp; Home Improvement Calculators<\/title>/i);
  assert.match(html, /Measure once/);
  assert.match(html, /20[^<]*job-ready calculators/);
  assert.match(html, /Concrete Calculator/);
  assert.match(html, /Checkable by design/);
  assert.match(html, /name="robots" content="index, follow/);
  assert.match(html, /Privacy/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("server-renders an indexable calculator page", async () => {
  const response = await render("/calculators/concrete-calculator");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Concrete Calculator — Yards, bags &amp; cost \| BuildCalc<\/title>/i);
  assert.match(html, /Enter project measurements/);
  assert.match(html, /Planning estimate/);
  assert.match(html, /Approximate weight/);
  assert.match(html, /60 lb bags/);
  assert.match(html, /Cubic yards/);
  assert.match(html, /Quantity estimate, not professional design/);
  assert.match(html, /Example: a 12 × 20 ft patio/);
  assert.match(html, /COMMON QUESTIONS/);
  assert.match(html, /Last materially reviewed August 16, 2026/);
  assert.match(html, /FAQPage/);
  assert.match(html, /application\/ld\+json/);
});

test("uses actual CMU face dimensions before adding the mortar joint", async () => {
  const response = await render("/calculators/concrete-block-calculator");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /value="15.625"/);
  assert.match(html, /value="7.625"/);
});

test("server-renders an indexable category guide", async () => {
  const response = await render("/categories/concrete-and-masonry");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Concrete &amp; masonry/);
  assert.match(html, /FAQPage/);
  assert.match(html, /BreadcrumbList/);
  assert.match(html, /Concrete Calculator/);
});

test("publishes robots and sitemap routes", async () => {
  const [robots, sitemap] = await Promise.all([render("/robots.txt"), render("/sitemap.xml")]);
  assert.equal(robots.status, 200);
  assert.equal(sitemap.status, 200);
  assert.match(await robots.text(), /Sitemap: https:\/\/build\.easytool\.me\/sitemap\.xml/);
  const xml = await sitemap.text();
  assert.match(xml, /\/calculators\/concrete-calculator/);
  assert.match(xml, /\/calculators\/roofing-calculator/);
  assert.match(xml, /\/categories\/concrete-and-masonry/);
  assert.match(xml, /<lastmod>2026-08-16<\/lastmod>/);
});
