import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { blogArticles, newestArticles, formatPublicationDate } from "../lib/blog-articles.ts";

test("published catalog contains unique, complete cards and canonical internal routes", () => {
  assert.ok(blogArticles.length >= 8);
  const hrefs = new Set();
  for (const article of blogArticles) {
    assert.match(article.href, /^\/blog\/[a-z0-9-]+$/);
    assert.ok(!hrefs.has(article.href), article.href);
    hrefs.add(article.href);
    for (const field of ["title", "description", "category", "readTime", "image", "alt"]) assert.ok(article[field].trim(), article.href + ": " + field);
    assert.match(article.image, /^\/images\/[a-z0-9-]+\.(webp|png|jpg|jpeg)$/);
    assert.match(article.publishedDate, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(article.publishedDate + "T00:00:00Z").toISOString().slice(0, 10), article.publishedDate);
  }
});

test("every indexed article appears in the shared catalog, and vice versa", () => {
  const source = readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");
  const urls = [...source.matchAll(/\$\{baseUrl\}(\/blog\/[^\x60]+)\x60/g)].map((match) => match[1]);
  assert.deepEqual([...new Set(urls)].sort(), blogArticles.map((a) => a.href).sort());
});

test("latest eight are sorted by actual publication date and a new entry rises to top without changing the original list", () => {
  const before = blogArticles.map((a) => a.href);
  const newest = newestArticles();
  const recent = newest.slice(0, 8);
  assert.equal(recent.length, 8);
  assert.ok(recent.every((a, index) => index === 0 || recent[index - 1].publishedDate >= a.publishedDate));
  const future = { ...recent[0], href: "/blog/test-only", publishedDate: "2099-01-01" };
  assert.equal(newestArticles([...blogArticles, future])[0].href, future.href);
  assert.deepEqual(blogArticles.map((a) => a.href), before);
});

test("publication date formatting is stable across time zones", () => {
  assert.equal(formatPublicationDate("2026-12-25"), "Dec 25, 2026");
});
